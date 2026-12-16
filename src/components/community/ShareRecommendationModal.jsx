import { useState } from "react";
import { Send } from "lucide-react";
import Modal from "../common/Modal";

export default function ShareRecommendationModal({ onClose, onSave }) {
  const [form, setForm] = useState({ title: "", author: "", text: "", cover: "" });

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    if (form.title.trim() && form.author.trim() && form.text.trim()) onSave(form);
  }

  return (
    <Modal title="Share a recommendation" subtitle="Tell the reading room about a story you love." onClose={onClose}>
      <form className="modal-form" onSubmit={submit}>
        <label>Book title<input name="title" value={form.title} onChange={change} placeholder="Which book are you recommending?" required /></label>
        <label>Author<input name="author" value={form.author} onChange={change} placeholder="Who wrote it?" required /></label>
        <label>Your recommendation<textarea name="text" value={form.text} onChange={change} placeholder="What made this book special to you?" rows="4" required /></label>
        <label>Book cover image URL <span className="optional">(optional)</span><input name="cover" value={form.cover} onChange={change} placeholder="https://" /></label>
        <button className="primary-button full-button" type="submit"><Send size={16} /> Share with the community</button>
      </form>
    </Modal>
  );
}
