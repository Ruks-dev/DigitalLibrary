import { initialBooks } from "../data/initialBooks";
import { initialPosts } from "../data/initialPosts";
import { initialJournal } from "../data/initialJournal";

const ACCOUNTS_KEY = "mdl-accounts";
const dataKey = (userId) => `mdl-user-data:${userId}`;
const clone = (value) => JSON.parse(JSON.stringify(value));

function read(key, fallback) {
  try {
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

async function hashPassword(password) {
  if (!window.crypto?.subtle) {
    throw new Error("Secure browser storage is unavailable in this browser.");
  }
  const bytes = new TextEncoder().encode(password);
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function publicUser(account) {
  return { id: account.id, name: account.name, email: account.email };
}

function getUserData(userId) {
  const saved = read(dataKey(userId), null);
  if (saved) return saved;
  const fresh = {
    books: clone(initialBooks),
    posts: clone(initialPosts),
    entries: clone(initialJournal),
  };
  write(dataKey(userId), fresh);
  return fresh;
}

function saveUserData(userId, data) {
  write(dataKey(userId), data);
  return data;
}

function nextId(items) {
  return items.reduce((largest, item) => Math.max(largest, Number(item.id) || 0), 0) + 1;
}

async function signup(details) {
  const name = details.name.trim();
  const email = details.email.trim().toLowerCase();
  if (!name) throw new Error("Please enter your name.");
  if (!email) throw new Error("Please enter your email address.");

  const accounts = read(ACCOUNTS_KEY, []);
  if (accounts.some((account) => account.email === email)) {
    throw new Error("An account with this email already exists.");
  }

  const account = {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    email,
    passwordHash: await hashPassword(details.password),
  };
  accounts.push(account);
  write(ACCOUNTS_KEY, accounts);
  getUserData(account.id);
  return { user: publicUser(account) };
}

async function login(credentials) {
  const email = credentials.email.trim().toLowerCase();
  const accounts = read(ACCOUNTS_KEY, []);
  const account = accounts.find((item) => item.email === email);
  if (!account) throw new Error("No account was found for this email.");
  const passwordHash = await hashPassword(credentials.password);
  if (passwordHash !== account.passwordHash) {
    throw new Error("Incorrect email or password.");
  }
  return { user: publicUser(account) };
}

export const api = {
  async get(path, userId) {
    if (path === "/auth/me") {
      const account = read(ACCOUNTS_KEY, []).find((item) => item.id === userId);
      if (!account) throw new Error("This local session is no longer available.");
      return { user: publicUser(account) };
    }
    if (!userId) throw new Error("Please log in.");
    const data = getUserData(userId);
    if (path === "/books") return { books: data.books };
    if (path === "/posts") return { posts: data.posts };
    if (path === "/journal") return { entries: data.entries };
    throw new Error("Unknown local resource.");
  },

  async post(path, body, userId) {
    if (path === "/auth/signup") return signup(body);
    if (path === "/auth/login") return login(body);
    if (path === "/auth/logout") return null;
    if (!userId) throw new Error("Please log in.");

    const data = getUserData(userId);
    if (path === "/books") {
      const book = { ...body, id: nextId(data.books), totalPages: body.totalPages || 0 };
      data.books.unshift(book);
      saveUserData(userId, data);
      return { book };
    }
    if (path === "/posts") {
      const account = read(ACCOUNTS_KEY, []).find((item) => item.id === userId);
      const post = {
        ...body,
        id: nextId(data.posts),
        name: account?.name || "Reader",
        handle: `@${(account?.name || "reader").toLowerCase().replace(/\s+/g, "")}`,
        time: "Just now",
        likes: 0,
        liked: false,
      };
      data.posts.unshift(post);
      saveUserData(userId, data);
      return { post };
    }
    if (path === "/journal") {
      const entry = {
        ...body,
        id: nextId(data.entries),
        date: body.date || "Today",
      };
      data.entries.unshift(entry);
      saveUserData(userId, data);
      return { entry };
    }
    if (path.startsWith("/posts/") && path.endsWith("/like")) {
      const id = path.split("/")[2];
      const post = data.posts.find((item) => String(item.id) === id);
      if (!post) throw new Error("Post not found.");
      post.liked = !post.liked;
      post.likes = Math.max(0, post.likes + (post.liked ? 1 : -1));
      saveUserData(userId, data);
      return { post };
    }
    throw new Error("Unknown local action.");
  },

  async patch(path, body, userId) {
    if (!userId) throw new Error("Please log in.");
    const data = getUserData(userId);
    if (path.startsWith("/books/")) {
      const id = path.split("/").pop();
      const book = data.books.find((item) => String(item.id) === id);
      if (!book) throw new Error("Book not found.");
      Object.assign(book, body);
      saveUserData(userId, data);
      return { book };
    }
    throw new Error("Unknown local update.");
  },

  async delete(path, userId) {
    if (!userId) throw new Error("Please log in.");
    if (path.startsWith("/books/")) {
      const id = path.split("/").pop();
      const data = getUserData(userId);
      data.books = data.books.filter((item) => String(item.id) !== id);
      saveUserData(userId, data);
      return null;
    }
    throw new Error("Unknown local resource.");
  },
};
