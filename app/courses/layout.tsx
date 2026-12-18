import type { ReactNode } from "react";

interface CoursesLayoutProps {
  children: ReactNode;
}

export default function CoursesLayout({ children }: CoursesLayoutProps) {
  return (
    <section
      style={{ border: "1px solid #999", padding: "16px", marginTop: "16px" }}
    >
      <h2>Раздел «Курсы»</h2>
      <p>
        У раздела свой layout: он сохраняется при переходе между списком курсов
        и страницей курса.
      </p>
      {children}
    </section>
  );
}
