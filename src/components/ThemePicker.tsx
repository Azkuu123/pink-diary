import { useState } from "react";

function ThemePicker() {
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme ?? "pink",
  );

  const change = (next: string) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <select
      aria-label="Theme"
      value={theme}
      onChange={(e) => change(e.target.value)}
      className="rounded-full border border-blush bg-white px-3 py-2 font-bold text-rose"
    >
      <option value="pink">🌸 Blush Pink</option>
      <option value="strawberry">🍓 Strawberry Milk</option>
      <option value="cherry">🍒 Cherry</option>
      <option value="peach">🍑 Peach</option>
      <option value="rosegold">✨ Golden Glow</option>
      <option value="lavender">💜 Lavender</option>
      <option value="mint">🌿 Mint Blossom</option>
      <option value="babyblue">🦋 Baby Blue</option>
      <option value="dark">🌙 Dark</option>
    </select>
  );
}

export default ThemePicker;
