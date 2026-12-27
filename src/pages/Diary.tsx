import { useState } from "react";
import { deleteDoc, doc } from "firebase/firestore";
import { motion } from "motion/react";
import Card from "../components/Card";
import EntryForm from "../components/EntryForm";
import { db } from "../firebase";
import { useEntries, type Entry } from "../hooks/useEntries";
import ConfirmModal from "../components/ConfirmModal";

function Diary() {
  const { entries, loading, error, uid } = useEntries();
  const [editing, setEditing] = useState<Entry | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const shown = entries.filter(
    (e) =>
      `${e.title} ${e.text}`.toLowerCase().includes(search.toLowerCase()) &&
      e.date.startsWith(month),
  );

  const resetForm = () => {
    setEditing(null);
    setFormKey((k) => k + 1);
  };

  const remove = async (id: string) => {
    try {
      await deleteDoc(doc(db, "users", uid, "entries", id));
      if (editing?.id === id) resetForm();
    } catch {
      window.alert("Could not delete the entry.");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">My Diary</h1>
      <EntryForm
        key={editing?.id ?? formKey}
        uid={uid}
        entry={editing}
        onDone={resetForm}
      />

      <div className="flex flex-wrap gap-3">
        <input
          className="rounded-full border border-blush bg-white px-4 py-2"
          aria-label="Search entries"
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          className="rounded-full border border-blush bg-white px-4 py-2"
          aria-label="Filter by month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </div>

      {loading && <p>Loading your stories… 🌸</p>}
      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
      {!loading && !error && shown.length === 0 && <p>No entries found.</p>}

      {shown.map((e) => (
        <motion.div
          key={e.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <p className="text-sm">{e.date}</p>
            <h2 className="font-script text-3xl text-rose">{e.title}</h2>
            <p className="mt-2 whitespace-pre-wrap break-words">{e.text}</p>
            <div className="mt-4 flex gap-4 font-bold text-rose">
              <button onClick={() => setEditing(e)}>Edit</button>
              <button onClick={() => setDeleteId(e.id)}>Delete</button>
            </div>
          </Card>
        </motion.div>
      ))}
      <ConfirmModal
        open={deleteId !== null}
        message="Delete this item?"
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          remove(deleteId!);
          setDeleteId(null);
        }}
      />
    </div>
  );
}

export default Diary;
