"use client";

import type { ReactNode } from "react";
import MountCounter from "../components/MountCounter";

interface BlogTemplateProps {
  children: ReactNode;
}

export default function BlogTemplate({ children }: BlogTemplateProps) {
  console.log("BlogTemplate смонтирован заново");

  return (
    <div
      style={{
        border: "1px dashed #0b5fff",
        padding: "12px",
        marginTop: "12px",
      }}
    >
      <p>
        Template перемонтируется при каждом переходе. Счётчик состояния template
        (сбрасывается): <MountCounter label="template" />
      </p>
      {children}
    </div>
  );
}
