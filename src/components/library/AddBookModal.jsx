import { useState } from "react";
import { Plus } from "lucide-react";
import Modal from "../common/Modal";

const categories = ["Fiction", "Non-fiction", "Romance", "Mystery", "Classic", "Memoir", "Personal Growth", "Fantasy", "Other"];
const statuses = ["Want to Read", "Reading", "Completed"];

export default function AddBookModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "Fiction",
    status: "Want to Read",
    totalPages: "",
    progress: 0,
    cover: "",
    readUrl: "",
    readingText: ""
  });

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.author.trim() || !form.readUrl.trim()) return;
    onSave(form);
  }

  return (
    <Modal title="Add a new book" subtitle="Make a little room for another story." onClose={onClose}>
      <form className="modal-form" onSubmit={submit}>
        <label>Book title<input name="title" value={form.title} onChange={change} placeholder="e.g. The Secret Garden" required /></label>
        <label>Author<input name="author" value={form.author} onChange={change} placeholder="Author's name" required /></label>
        <div className="form-row">
          <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
          <label>Reading status<select name="status" value={form.status} onChange={change}>{statuses.map(item => <option key={item}>{item}</option>)}</select></label>
        </div>
        <div className="form-row">
          <label>Total pages<input name="totalPages" type="number" min="1" value={form.totalPages} onChange={change} placeholder="e.g. 320" /></label>
          <label>Cover image URL<input name="cover" value={form.cover} onChange={change} placeholder="https://..." /></label>
        </div>
        <label>Book link<input name="readUrl" type="url" value={form.readUrl} onChange={change} placeholder="https://..." required /></label>
        <label>Reading text <span className="optional">(optional, for your own copy)</span><textarea name="readingText" rows="5" value={form.readingText} onChange={change} placeholder="Paste text from a book you own or a public-domain story..." /></label>
        <button className="primary-button full-button" type="submit"><Plus size={16} /> Add to my library</button>
      </form>
    </Modal>
  );
}
