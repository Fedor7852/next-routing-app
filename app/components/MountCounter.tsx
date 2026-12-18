"use client";

import { useState } from "react";

// Счётчик состояния для демонстрации разницы layout и template:
// в layout состояние сохраняется при переходах, в template — сбрасывается.
export default function MountCounter({ label }: { label: string }) {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount((value) => value + 1)}>
      {label} state: {count}
    </button>
  );
}
