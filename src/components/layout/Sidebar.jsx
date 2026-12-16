import {
  BookMarked,
  Bookmark,
  BookOpen,
  Clock3,
  Compass,
  LayoutDashboard,
  Library,
  MoreHorizontal,
  NotebookPen,
  Sparkles,
  X
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "library", label: "My library", icon: Library },
  { id: "community", label: "Community", icon: Compass },
  { id: "journal", label: "Reading journal", icon: NotebookPen }
];

export default function Sidebar({ page, onNavigate, completed, reading, want, isOpen, onClose, userName }) {
  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-mark"><BookOpen size={19} strokeWidth={1.5} /></div>
        <div>
          <div className="brand-name">Maison de Livres</div>
          <div className="brand-tag">A little home for every story</div>
        </div>
        <button className="icon-button mobile-close" onClick={onClose} aria-label="Close menu">
          <X size={18} />
        </button>
      </div>

      <div className="side-label">YOUR SPACE</div>
      <nav className="nav-list">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? "active" : ""}`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={18} strokeWidth={1.7} />
              <span>{item.label}</span>
              {item.id === "community" && <span className="nav-dot" />}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-divider" />
      <div className="side-label">YOUR READING</div>
      <div className="mini-stat"><span className="mini-stat-icon rose"><BookMarked size={15} /></span><span>Completed</span><b>{completed}</b></div>
      <div className="mini-stat"><span className="mini-stat-icon gold"><Clock3 size={15} /></span><span>Currently reading</span><b>{reading}</b></div>
      <div className="mini-stat"><span className="mini-stat-icon lilac"><Bookmark size={15} /></span><span>On my wishlist</span><b>{want}</b></div>

      <div className="sidebar-note">
        <Sparkles size={17} />
        <p className="note-title">A little reminder</p>
        <p>Every page you read is a little world you get to visit.</p>
        <span>♡ happy reading</span>
      </div>

      <div className="profile-mini">
        <div className="avatar">{userName.charAt(0).toUpperCase()}</div>
        <div><b>{userName}'s corner</b><small>Your personal space</small></div>
        <MoreHorizontal size={18} className="muted-icon" />
      </div>
    </aside>
  );
}
