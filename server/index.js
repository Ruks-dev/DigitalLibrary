import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dns from "node:dns";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { MongoClient, ObjectId } from "mongodb";
import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const app = express();
const mongoUri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DATABASE || "maison_de_livres";
const port = Number(process.env.PORT || 5000);
const sessionDurationMs = 30 * 24 * 60 * 60 * 1000;

if (!mongoUri) {
  throw new Error("MONGODB_URI must be set before starting the API.");
}

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json({ limit: "1mb" }));

const client = new MongoClient(mongoUri);
let users;
let sessions;
let books;
let posts;
let journal;

function asyncRoute(handler) {
  return (req, res, next) =>
    Promise.resolve(handler(req, res, next)).catch(next);
}

function fail(status, message) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

function requiredText(value, field, maxLength) {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.trim().length > maxLength
  ) {
    fail(
      400,
      `${field} is required and must be at most ${maxLength} characters.`,
    );
  }
  return value.trim();
}

function optionalText(value, field, maxLength) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string" || value.length > maxLength) {
    fail(400, `${field} must be at most ${maxLength} characters.`);
  }
  return value.trim();
}

function optionalUrl(value, field, required = false) {
  const text = optionalText(value, field, 2048);
  if (!text && required) fail(400, `${field} is required.`);
  if (!text) return "";
  try {
    const url = new URL(text);
    if (url.protocol !== "http:" && url.protocol !== "https:")
      throw new Error();
  } catch {
    fail(400, `${field} must be a valid HTTP or HTTPS URL.`);
  }
  return text;
}

function userResponse(user) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

function bookResponse(book) {
  const { _id, userId, ...fields } = book;
  return { ...fields, id: _id.toString() };
}

function postResponse(post, currentUserId) {
  const { _id, userId, likedBy = [], createdAt, ...fields } = post;
  const minutesAgo = Math.max(
    0,
    Math.floor((Date.now() - createdAt.getTime()) / 60000),
  );
  const time =
    minutesAgo < 1
      ? "Just now"
      : minutesAgo < 60
        ? `${minutesAgo} ${minutesAgo === 1 ? "minute" : "minutes"} ago`
        : minutesAgo < 1440
          ? `${Math.floor(minutesAgo / 60)} ${Math.floor(minutesAgo / 60) === 1 ? "hour" : "hours"} ago`
          : minutesAgo < 2880
            ? "Yesterday"
            : `${Math.floor(minutesAgo / 1440)} days ago`;
  return {
    ...fields,
    id: _id.toString(),
    time,
    likes: likedBy.length,
    liked: likedBy.some((id) => id.equals(currentUserId)),
  };
}

function journalResponse(entry) {
  const { _id, userId, createdAt, ...fields } = entry;
  const isToday = createdAt.toDateString() === new Date().toDateString();
  return {
    ...fields,
    id: _id.toString(),
    date: isToday
      ? "Today"
      : createdAt.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
  };
}

async function createSession(user, res, status = 200) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + sessionDurationMs);
  await sessions.insertOne({
    userId: user._id,
    tokenHash: createHash("sha256").update(token).digest("hex"),
    createdAt: new Date(),
    expiresAt,
  });
  res.status(status).json({ token, user: userResponse(user) });
}

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many sign-in attempts. Please try again later." },
});

const requireAuth = asyncRoute(async (req, res, next) => {
  const authorization = req.get("authorization") || "";
  const [scheme, token] = authorization.split(" ");
  if (scheme !== "Bearer" || !token) fail(401, "Please sign in to continue.");

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const session = await sessions.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  });
  if (!session) fail(401, "Your session has expired. Please sign in again.");

  const user = await users.findOne({ _id: session.userId });
  if (!user)
    fail(401, "Your session is no longer valid. Please sign in again.");
  req.user = user;
  next();
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post(
  "/api/auth/signup",
  authRateLimit,
  asyncRoute(async (req, res) => {
    const name = requiredText(req.body?.name, "Name", 80);
    const email = requiredText(req.body?.email, "Email", 254).toLowerCase();
    const password = req.body?.password;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      fail(400, "Enter a valid email address.");
    if (
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 128
    ) {
      fail(400, "Password must be between 8 and 128 characters.");
    }

    const salt = randomBytes(16);
    const passwordHash = await scrypt(password, salt, 64);
    const user = {
      name,
      email,
      passwordHash: passwordHash.toString("hex"),
      salt: salt.toString("hex"),
      createdAt: new Date(),
    };
    try {
      const result = await users.insertOne(user);
      user._id = result.insertedId;
    } catch (error) {
      if (error.code === 11000)
        fail(409, "An account with this email already exists.");
      throw error;
    }
    await createSession(user, res, 201);
  }),
);

app.post(
  "/api/auth/login",
  authRateLimit,
  asyncRoute(async (req, res) => {
    const email = requiredText(req.body?.email, "Email", 254).toLowerCase();
    const password = req.body?.password;
    if (typeof password !== "string" || !password)
      fail(400, "Password is required.");

    const user = await users.findOne({ email });
    if (!user) fail(401, "The email or password is incorrect.");
    const suppliedHash = await scrypt(
      password,
      Buffer.from(user.salt, "hex"),
      64,
    );
    const savedHash = Buffer.from(user.passwordHash, "hex");
    if (
      savedHash.length !== suppliedHash.length ||
      !timingSafeEqual(savedHash, suppliedHash)
    ) {
      fail(401, "The email or password is incorrect.");
    }
    await createSession(user, res);
  }),
);

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ user: userResponse(req.user) });
});

app.post(
  "/api/auth/logout",
  requireAuth,
  asyncRoute(async (req, res) => {
    const token = req.get("authorization").slice("Bearer ".length);
    await sessions.deleteOne({
      tokenHash: createHash("sha256").update(token).digest("hex"),
    });
    res.status(204).end();
  }),
);

app.get(
  "/api/books",
  requireAuth,
  asyncRoute(async (req, res) => {
    const results = await books
      .find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .toArray();
    res.json({ books: results.map(bookResponse) });
  }),
);

app.post(
  "/api/books",
  requireAuth,
  asyncRoute(async (req, res) => {
    const body = req.body || {};
    const status = body.status || "Want to Read";
    if (!["Want to Read", "Reading", "Completed"].includes(status)) {
      fail(400, "Choose a valid reading status.");
    }
    const progress = body.progress === undefined ? 0 : Number(body.progress);
    if (!Number.isFinite(progress) || progress < 0 || progress > 100) {
      fail(400, "Progress must be between 0 and 100.");
    }
    const totalPages =
      body.totalPages === "" || body.totalPages === undefined
        ? null
        : Number(body.totalPages);
    if (
      totalPages !== null &&
      (!Number.isInteger(totalPages) || totalPages < 1)
    ) {
      fail(400, "Total pages must be a positive whole number.");
    }
    const book = {
      userId: req.user._id,
      title: requiredText(body.title, "Title", 200),
      author: requiredText(body.author, "Author", 160),
      category: requiredText(body.category || "Other", "Category", 80),
      status,
      progress,
      totalPages,
      rating: 0,
      note: optionalText(body.note, "Note", 2000),
      cover: optionalUrl(body.cover, "Cover"),
      readUrl: optionalUrl(body.readUrl, "Book link", true),
      readingText: optionalText(body.readingText, "Reading text", 100000),
      sourceId: body.sourceId === undefined ? null : String(body.sourceId),
      createdAt: new Date(),
    };
    const result = await books.insertOne(book);
    book._id = result.insertedId;
    res.status(201).json({ book: bookResponse(book) });
  }),
);

app.patch(
  "/api/books/:id",
  requireAuth,
  asyncRoute(async (req, res) => {
    if (!ObjectId.isValid(req.params.id)) fail(400, "Invalid book ID.");
    const progress = Number(req.body?.progress);
    if (!Number.isFinite(progress) || progress < 0 || progress > 100) {
      fail(400, "Progress must be between 0 and 100.");
    }
    const status =
      progress >= 100 ? "Completed" : progress > 0 ? "Reading" : "Want to Read";
    const result = await books.findOneAndUpdate(
      { _id: new ObjectId(req.params.id), userId: req.user._id },
      { $set: { progress, status, updatedAt: new Date() } },
      { returnDocument: "after" },
    );
    if (!result) fail(404, "Book not found.");
    res.json({ book: bookResponse(result) });
  }),
);

app.delete(
  "/api/books/:id",
  requireAuth,
  asyncRoute(async (req, res) => {
    if (!ObjectId.isValid(req.params.id)) fail(400, "Invalid book ID.");
    const result = await books.deleteOne({
      _id: new ObjectId(req.params.id),
      userId: req.user._id,
    });
    if (!result.deletedCount) fail(404, "Book not found.");
    res.status(204).end();
  }),
);

app.get(
  "/api/posts",
  requireAuth,
  asyncRoute(async (req, res) => {
    const results = await posts
      .find()
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();
    res.json({
      posts: results.map((post) => postResponse(post, req.user._id)),
    });
  }),
);

app.post(
  "/api/posts",
  requireAuth,
  asyncRoute(async (req, res) => {
    const body = req.body || {};
    const post = {
      userId: req.user._id,
      name: req.user.name,
      handle: `@${req.user.name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "reader"}`,
      title: requiredText(body.title, "Book title", 200),
      author: requiredText(body.author, "Author", 160),
      text: requiredText(body.text, "Recommendation", 2000),
      cover: optionalUrl(body.cover, "Cover"),
      likedBy: [],
      createdAt: new Date(),
    };
    const result = await posts.insertOne(post);
    post._id = result.insertedId;
    res.status(201).json({ post: postResponse(post, req.user._id) });
  }),
);

app.post(
  "/api/posts/:id/like",
  requireAuth,
  asyncRoute(async (req, res) => {
    if (!ObjectId.isValid(req.params.id)) fail(400, "Invalid post ID.");
    const postId = new ObjectId(req.params.id);
    const existing = await posts.findOne({ _id: postId });
    if (!existing) fail(404, "Post not found.");
    const alreadyLiked = existing.likedBy.some((id) => id.equals(req.user._id));
    const update = alreadyLiked
      ? { $pull: { likedBy: req.user._id } }
      : { $addToSet: { likedBy: req.user._id } };
    await posts.updateOne({ _id: postId }, update);
    const updated = await posts.findOne({ _id: postId });
    res.json({ post: postResponse(updated, req.user._id) });
  }),
);

app.get(
  "/api/journal",
  requireAuth,
  asyncRoute(async (req, res) => {
    const results = await journal
      .find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .toArray();
    res.json({ entries: results.map(journalResponse) });
  }),
);

app.post(
  "/api/journal",
  requireAuth,
  asyncRoute(async (req, res) => {
    const entry = {
      userId: req.user._id,
      title: requiredText(req.body?.title, "Title", 160),
      text: requiredText(req.body?.text, "Entry text", 10000),
      createdAt: new Date(),
    };
    const result = await journal.insertOne(entry);
    entry._id = result.insertedId;
    res.status(201).json({ entry: journalResponse(entry) });
  }),
);

app.use((req, res) => {
  res.status(404).json({ error: "API route not found." });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    error:
      status >= 500 ? "An unexpected server error occurred." : error.message,
  });
});

async function start() {
  await client.connect();
  const database = client.db(databaseName);
  users = database.collection("users");
  sessions = database.collection("sessions");
  books = database.collection("books");
  posts = database.collection("posts");
  journal = database.collection("journal");
  await Promise.all([
    users.createIndex({ email: 1 }, { unique: true }),
    sessions.createIndex({ tokenHash: 1 }, { unique: true }),
    sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    books.createIndex({ userId: 1, createdAt: -1 }),
    posts.createIndex({ createdAt: -1 }),
    journal.createIndex({ userId: 1, createdAt: -1 }),
  ]);
  app.listen(port, () => {
    console.log(`Maison de Livres API listening on http://localhost:${port}`);
  });
}

start().catch(async (error) => {
  console.error("Unable to start the API.", error);
  await client.close();
  process.exitCode = 1;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, async () => {
    await client.close();
    process.exit(0);
  });
}
