import { Moon, Sparkles, Sun } from "lucide-react";

const themes = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "neon", label: "Neon", icon: Sparkles }
];

export default function ThemeSwitcher({ theme, onChange, compact = false }) {
  return (
    <div className={`theme-switcher ${compact ? "compact" : ""}`} aria-label="Choose colour theme">
      {themes.map(item => {
        const Icon = item.icon;
        return (
          <button key={item.id} className={theme === item.id ? "active" : ""} onClick={() => onChange(item.id)} title={`${item.label} theme`} aria-label={`${item.label} theme`}>
            <Icon size={15} />
            {!compact && <span>{item.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
