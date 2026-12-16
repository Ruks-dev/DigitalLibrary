import { useState } from "react";
import { NotebookPen } from "lucide-react";
import Modal from "../common/Modal";

export default function AddJournalModal({ onClose, onSave }) {
  const [form, setForm] = useState({ title: "", text: "" });

  function submit(event) {
    event.preventDefault();
    if (form.title.trim() && form.text.trim()) onSave(form);
  }

  return (
    <Modal title="A note between pages" subtitle="Save a thought from your reading life." onClose={onClose}>
      <form className="modal-form" onSubmit={submit}>
        <label>Entry title<input value={form.title} onChange={event => setForm(current => ({ ...current, title: event.target.value }))} placeholder="Give this memory a name" required /></label>
        <label>Your thoughts<textarea rows="6" value={form.text} onChange={event => setForm(current => ({ ...current, text: event.target.value }))} placeholder="Write whatever is on your mind..." required /></label>
        <button className="primary-button full-button" type="submit"><NotebookPen size={16} /> Save journal entry</button>
      </form>
    </Modal>
  );
}
