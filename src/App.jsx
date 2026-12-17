
import { useEffect, useMemo, useRef, useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import MobileMenu from "./components/layout/MobileMenu";
import Toast from "./components/common/Toast";
import AddBookModal from "./components/library/AddBookModal";
import ShareRecommendationModal from "./components/community/ShareRecommendationModal";
import AddJournalModal from "./components/journal/AddJournalModal";
import BookReaderModal from "./components/library/BookReaderModal";
import Dashboard from "./pages/Dashboard";
import Library from "./pages/Library";
import Community from "./pages/Community";
import Journal from "./pages/Journal";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { api } from "./services/api";
import { useLocalStorage } from "./hooks/useLocalStorage";

const pageTitles = {
  overview: "Overview",
  library: "My library",
  community: "Community",
  journal: "Reading journal",
};

function App() {
  const [session, setSession] = useLocalStorage("mdl-session", null);
  const [page, setPage] = useState(() => (session ? "overview" : "landing"));
  const [books, setBooks] = useState([]);
  const [posts, setPosts] = useState([]);
  const [journal, setJournal] = useState([]);
  const [theme, setTheme] = useLocalStorage("mdl-theme", "light");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All books");
  const [showBookModal, setShowBookModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showJournalModal, setShowJournalModal] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    if (!session) return undefined;
    if (!session.token) {
      setSession(null);
      setPage("landing");
      return undefined;
    }
    let active = true;
    Promise.all([
      api.get("/auth/me", session.token),
      api.get("/books", session.token),
      api.get("/posts", session.token),
      api.get("/journal", session.token),
    ])
      .then(([auth, library, community, readingJournal]) => {
        if (!active) return;
        setSession({ ...auth.user, token: session.token });
        setBooks(library.books);
        setPosts(community.posts);
        setJournal(readingJournal.entries);
      })
      .catch((error) => {
        if (!active) return;
        setSession(null);
        setPage("landing");
        notify(error.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const completed = books.filter((book) => book.status === "Completed").length;
  const reading = books.filter((book) => book.status === "Reading").length;
  const want = books.filter((book) => book.status === "Want to Read").length;
  const filteredBooks = useMemo(
    () =>
      books.filter((book) => {
        const matchesSearch = `${book.title} ${book.author} ${book.category}`
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesFilter = filter === "All books" || book.status === filter;
        return matchesSearch && matchesFilter;
      }),
    [books, search, filter],
  );

  function notify(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  }

  function navigate(nextPage) {
    setPage(nextPage);
    setMobileMenu(false);
  }

  async function loadUserData(token) {
    const [library, community, readingJournal] = await Promise.all([
      api.get("/books", token),
      api.get("/posts", token),
      api.get("/journal", token),
    ]);
    setBooks(library.books);
    setPosts(community.posts);
    setJournal(readingJournal.entries);
  }

  async function login(credentials) {
    try {
      const result = await api.post("/auth/login", credentials);
      await loadUserData(result.token);
      setSession({ ...result.user, token: result.token });
      setPage("overview");
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function signup(userDetails) {
    try {
      const result = await api.post("/auth/signup", userDetails);
      await loadUserData(result.token);
      setSession({ ...result.user, token: result.token });
      setPage("overview");
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function logout() {
    if (!window.confirm("Are you sure you want to log out?")) return;
    try {
      await api.post("/auth/logout", {}, session?.token);
    } catch (error) {
      notify(`Signed out on this device. ${error.message}`);
    }
    setSession(null);
    setPage("landing");
  }

  async function addBook(book) {
    try {
      const result = await api.post(
        "/books",
        {
          ...book,
          progress: Number(book.progress || 0),
          totalPages: book.totalPages || undefined,
        },
        session.token,
      );
      setBooks((current) => [result.book, ...current]);
      setShowBookModal(false);
      notify("Your book has been added to your library.");
    } catch (error) {
      notify(error.message);
    }
  }

  async function addAvailableBook(book) {
    if (
      books.some(
        (libraryBook) => String(libraryBook.sourceId) === String(book.id),
      )
    )
      return;
    try {
      const result = await api.post(
        "/books",
        {
          ...book,
          sourceId: book.id,
          status: "Want to Read",
          progress: 0,
          rating: 0,
          note: "",
        },
        session.token,
      );
      setBooks((current) => [result.book, ...current]);
      notify(`${book.title} has been added to your library.`);
    } catch (error) {
      notify(error.message);
    }
  }

  async function deleteBook(book) {
    if (!window.confirm(`Remove "${book.title}" from your library?`)) return;
    try {
      await api.delete(`/books/${book.id}`, session.token);
      setBooks((current) => current.filter((item) => item.id !== book.id));
      notify("Book removed from your library.");
    } catch (error) {
      notify(error.message);
    }
  }

  async function updateProgress(id, progress) {
    const nextProgress = Math.min(100, Math.max(0, Number(progress)));
    try {
      const result = await api.patch(
        `/books/${id}`,
        { progress: nextProgress },
        session.token,
      );
      setBooks((current) =>
        current.map((book) => (book.id === id ? result.book : book)),
      );
    } catch (error) {
      notify(error.message);
    }
  }

  async function toggleLike(id) {
    try {
      const result = await api.post(`/posts/${id}/like`, {}, session.token);
      setPosts((current) =>
        current.map((post) => (post.id === id ? result.post : post)),
      );
    } catch (error) {
      notify(error.message);
    }
  }

  async function addPost(post) {
    try {
      const result = await api.post("/posts", post, session.token);
      setPosts((current) => [result.post, ...current]);
      setShowPostModal(false);
      notify("Your recommendation has been shared.");
    } catch (error) {
      notify(error.message);
    }
  }

  async function addJournal(entry) {
    try {
      const result = await api.post("/journal", entry, session.token);
      setJournal((current) => [result.entry, ...current]);
      setShowJournalModal(false);
      notify("Your journal entry has been saved.");
    } catch (error) {
      notify(error.message);
    }
  }

  if (page === "landing") {
    return (
      <LandingPage
        onLogin={() => setPage("login")}
        onSignup={() => setPage("signup")}
        theme={theme}
        onThemeChange={setTheme}
      />
    );
  }

  if (page === "login") {
    return (
      <Login
        onBack={() => setPage("landing")}
        onSignup={() => setPage("signup")}
        onLogin={login}
        theme={theme}
        onThemeChange={setTheme}
      />
    );
  }

  if (page === "signup") {
    return (
      <Signup
        onBack={() => setPage("landing")}
        onLogin={() => setPage("login")}
        onSignup={signup}
        theme={theme}
        onThemeChange={setTheme}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        onNavigate={navigate}
        completed={completed}
        reading={reading}
        want={want}
        isOpen={mobileMenu}
        onClose={() => setMobileMenu(false)}
        userName={session?.name || "Reader"}
      />
      <MobileMenu isOpen={mobileMenu} onClose={() => setMobileMenu(false)} />

      <main className="main-area">
        <Navbar
          title={pageTitles[page]}
          search={search}
          onSearch={setSearch}
          onOpenMenu={() => setMobileMenu(true)}
          onNotify={() => notify("You're all caught up. Happy reading!")}
          onLogout={logout}
          userName={session?.name || "Reader"}
          theme={theme}
          onThemeChange={setTheme}
        />
        <div className="page-content">
          {page === "overview" && (
            <Dashboard
              books={books}
              completed={completed}
              reading={reading}
              want={want}
              onNavigate={navigate}
              onProgress={updateProgress}
            />
          )}
          {page === "library" && (
            <Library
              books={filteredBooks}
              filter={filter}
              onFilterChange={setFilter}
              search={search}
              onSearchChange={setSearch}
              onAdd={() => setShowBookModal(true)}
              onDelete={deleteBook}
              onProgress={updateProgress}
              onOpen={setSelectedBook}
              onAddAvailable={addAvailableBook}
            />
          )}
          {page === "community" && (
            <Community
              posts={posts}
              onLike={toggleLike}
              onAdd={() => setShowPostModal(true)}
            />
          )}
          {page === "journal" && (
            <Journal
              entries={journal}
              onAdd={() => setShowJournalModal(true)}
            />
          )}
        </div>
        <Footer />
      </main>

      {showBookModal && (
        <AddBookModal
          onClose={() => setShowBookModal(false)}
          onSave={addBook}
        />
      )}
      {showPostModal && (
        <ShareRecommendationModal
          onClose={() => setShowPostModal(false)}
          onSave={addPost}
        />
      )}
      {showJournalModal && (
        <AddJournalModal
          onClose={() => setShowJournalModal(false)}
          onSave={addJournal}
        />
      )}
      <BookReaderModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
      <Toast message={toast} />
    </div>
  );
}

export default App;
