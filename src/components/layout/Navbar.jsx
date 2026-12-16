import { Bell, LogOut, Menu, Search } from "lucide-react";

export default function Navbar({ title, search, onSearch, onOpenMenu, onNotify, onLogout, userName, theme, onThemeChange }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu-button" onClick={onOpenMenu} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <div className="breadcrumb">Maison de Livres <span>/</span> <b>{title}</b></div>
      </div>
      <div className="topbar-actions">
        <label className="top-search">
          <Search size={16} />
          <input value={search} onChange={event => onSearch(event.target.value)} placeholder="Find a book, author..." />
          <kbd>⌘ K</kbd>
        </label>
        <button className="icon-button notification-button" onClick={onNotify} aria-label="Notifications">
          <Bell size={18} />
          <i />
        </button>
        <label className="theme-select-label">
          <span className="sr-only">Colour theme</span>
          <select className="theme-select" value={theme} onChange={event => onThemeChange(event.target.value)} aria-label="Colour theme">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="neon">Neon</option>
          </select>
        </label>
        <button className="logout-button" onClick={onLogout} aria-label="Log out"><LogOut size={15} /> <span>Log out</span></button>
        <button className="top-avatar" onClick={onLogout} title="Log out" aria-label={`Log out ${userName}`}>
          {userName.charAt(0).toUpperCase()}
        </button>
      </div>
    </header>
  );
}
