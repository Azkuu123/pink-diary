import { useState, type ComponentProps } from "react";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import type { Entry } from "../hooks/useEntries";
import Card from "./Card";
import MoodPicker from "./MoodPicker";
import VoiceButton from './VoiceButton';

interface EntryFormProps {
  uid: string;
  entry: Entry | null;
  onDone: () => void;
}

const input = "w-full rounded-2xl border border-blush px-4 py-2";

const prompts = [
  "What made you smile today?",
  "What is on your mind right now?",
  "What would you tell your younger self?",
  "What are you proud of this week?",
  "Describe a moment you want to remember.",
  "What do you need more of lately?",
  "Who made your day better?",
  "What are you looking forward to?",
];

function EntryForm({ uid, entry, onDone }: EntryFormProps) {
  const [title, setTitle] = useState(entry?.title ?? "");
  const [text, setText] = useState(entry?.text ?? "");
  const [date, setDate] = useState(
    entry?.date ?? new Date().toLocaleDateString("en-CA"),
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [mood, setMood] = useState(entry?.mood ?? "");
  const [tagText, setTagText] = useState(entry?.tags?.join(", ") ?? "");
  const [promptIndex, setPromptIndex] = useState(() =>
    Math.floor(Math.random() * prompts.length),
  );

  const handleSubmit: ComponentProps<"form">["onSubmit"] = async (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError("Please add a title and some text.");
      return;
    }
    if (!mood) {
      setError("Please choose a mood.");
      return;
    }
    setBusy(true);
    const tags = [
      ...new Set(
        tagText
          .split(",")
          .map((t) => t.trim().toLowerCase().slice(0, 20))
          .filter(Boolean),
      ),
    ].slice(0, 5);
    const data = { title: title.trim(), text: text.trim(), date, mood, tags };
    try {
      if (entry) {
        await updateDoc(doc(db, "users", uid, "entries", entry.id), data);
      } else {
        await addDoc(collection(db, "users", uid, "entries"), data);
      }
      onDone();
    } catch {
      setError("Could not save. Please try again.");
      setBusy(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-3">
        {!entry && (
          <div className="mb-6 rounded-3xl border-2 border-dashed border-blush bg-white p-5 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-rose">
              💭 Today's writing prompt
            </p>
            <p className="mt-2 font-script text-3xl">{prompts[promptIndex]}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm font-bold">
              <button
                type="button"
                onClick={() => setTitle(prompts[promptIndex])}
                className="rounded-full bg-rose px-4 py-2 text-white transition hover:scale-105"
              >
                Use as title
              </button>
              <button
                type="button"
                onClick={() =>
                  setPromptIndex((promptIndex + 1) % prompts.length)
                }
                className="rounded-full border border-rose px-4 py-2 text-rose transition hover:scale-105"
              >
                Another one ↻
              </button>
            </div>
          </div>
        )}
        <input
          className={input}
          aria-label="Title"
          placeholder="Title"
          maxLength={100}
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className={input}
          aria-label="Date"
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <textarea
          className={input}
          aria-label="Your story"
          placeholder="Dear diary…"
          rows={5}
          maxLength={5000}
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <VoiceButton onText={(said) => setText((old) => `${old} ${said}`.trim().slice(0, 5000))} />
        <input
          className={input}
          aria-label="Tags"
          placeholder="Tags: school, family, dreams"
          value={tagText}
          onChange={(e) => setTagText(e.target.value)}
        />
        <MoodPicker selected={mood} onSelect={setMood} />
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          disabled={busy}
          className="rounded-full bg-rose px-5 py-2 font-bold text-white disabled:opacity-50"
        >
          {entry ? "Update entry" : "Save entry"}
        </button>
        {entry && (
          <button
            type="button"
            onClick={onDone}
            className="ml-3 font-bold text-rose"
          >
            Cancel
          </button>
        )}
      </form>
    </Card>
  );
}

export default EntryForm;
