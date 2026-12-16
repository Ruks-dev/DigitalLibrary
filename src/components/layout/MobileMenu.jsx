export default function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return <div className="mobile-scrim" onClick={onClose} />;
}
