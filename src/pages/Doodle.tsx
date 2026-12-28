import { useEffect, useRef, useState, type PointerEvent } from "react";
import { addDoc, collection } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { createPortal } from "react-dom";

const colors = [
  "#222222",
  "#7a7a7a",
  "#ffffff",
  "#b83b6b",
  "#ff8fab",
  "#ffc2d9",
  "#e63946",
  "#ff7b00",
  "#ffb366",
  "#ffd60a",
  "#2f7a62",
  "#80c904",
  "#bfe8d6",
  "#3a6ea5",
  "#48cae4",
  "#7350b5",
  "#c8a2ff",
  "#8b5a2b",
];

function Doodle() {
  const { user } = useAuth();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(6);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const clear = () => {
    const ctx = canvasRef.current!.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 600, 400);
  };
  useEffect(clear, []);

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  const point = (e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return [
      ((e.clientX - box.left) * 600) / box.width,
      ((e.clientY - box.top) * 400) / box.height,
    ] as const;
  };

  const start = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = e.currentTarget.getContext("2d")!;
    ctx.beginPath();
    ctx.moveTo(...point(e));
  };

  const draw = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons !== 1) return;
    const ctx = e.currentTarget.getContext("2d")!;
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.lineTo(...point(e));
    ctx.stroke();
  };

  const save = () => {
    setBusy(true);
    setStatus("");
    canvasRef.current!.toBlob(async (blob) => {
      try {
        const body = new FormData();
        body.append("file", blob!, "doodle.png");
        body.append(
          "upload_preset",
          import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
        );
        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
          { method: "POST", body },
        );
        if (!res.ok) throw new Error("Upload failed");
        const { secure_url } = await res.json();
        await addDoc(collection(db, "users", user!.uid, "memories"), {
          url: secure_url,
          caption: "My doodle",
          date: new Date().toLocaleDateString("en-CA"),
        });
        setStatus("Saved to your Gallery 💗");
      } catch {
        setStatus("Could not save your doodle.");
      } finally {
        setBusy(false);
      }
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="font-script text-4xl text-rose">Doodle Page 🖍️</h1>
      <div className="flex flex-wrap items-center gap-2">
        {colors.map((c) => (
          <button
            key={c}
            aria-label={`Color ${c}`}
            onClick={() => setColor(c)}
            style={{ background: c }}
            className={`h-8 w-8 rounded-full border border-blush ${color === c ? "ring-4 ring-rose/50" : ""}`}
          />
        ))}
        <input
          type="range"
          min={2}
          max={24}
          value={size}
          aria-label="Brush size"
          onChange={(e) => setSize(Number(e.target.value))}
        />
        <input
          type="color"
          aria-label="Custom color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="h-9 w-12 cursor-pointer"
        />
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        onPointerDown={start}
        onPointerMove={draw}
        className="w-full touch-none rounded-3xl shadow-lg"
      />
      <div className="flex gap-3">
        <button
          onClick={clear}
          className="rounded-full bg-white px-5 py-2 font-bold text-rose"
        >
          Clear
        </button>
        <button
          disabled={busy}
          onClick={save}
          className="rounded-full bg-rose px-5 py-2 font-bold text-white disabled:opacity-50"
        >
          {busy ? "Saving…" : "Save to Gallery"}
        </button>
      </div>
      {status &&
        createPortal(
          <div role="status" className="fixed inset-x-0 top-6 z-50 mx-auto w-fit max-w-[90%] rounded-full border-2 border-blush bg-white px-6 py-3 text-center font-bold text-rose shadow-2xl">
            {status}
          </div>,
          document.body,
        )}
    </div>
  );
}

export default Doodle;
