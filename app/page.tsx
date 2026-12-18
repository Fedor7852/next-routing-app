import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Маршрутизация и навигация в Next.js</h1>
      <p>
        Практическая работа: файловая маршрутизация App Router, компонент{" "}
        <code>Link</code>, динамические сегменты, <code>layout.tsx</code> и{" "}
        <code>template.tsx</code>.
      </p>

      <h2>Разделы сайта</h2>
      <ul>
        <li>
          <Link href="/about">О нас</Link> — статический маршрут{" "}
          <code>/about</code>
        </li>
        <li>
          <Link href="/blog">Блог</Link> — статический маршрут{" "}
          <code>/blog</code> со списком постов; внутри — <code>layout.tsx</code>{" "}
          и <code>template.tsx</code>
        </li>
        <li>
          <Link href="/blog/1">Пост №1</Link> — динамический сегмент{" "}
          <code>/blog/[id]</code>
        </li>
        <li>
          <Link href="/blog/1/comments/5">Комментарий 5 к посту №1</Link> —
          вложенный динамический сегмент{" "}
          <code>/blog/[id]/comments/[commentId]</code>
        </li>
        <li>
          <Link href="/courses">Курсы</Link> — раздел со своим layout и
          динамической страницей <code>/courses/[id]</code>
        </li>
      </ul>

      <h2>Как проверить разницу layout и template</h2>
      <ul>
        <li>
          Откройте <code>/blog</code> и нажмите на счётчик <code>layout state</code>{" "}
          и <code>template state</code>.
        </li>
        <li>
          Перейдите на любой пост. Счётчик <code>layout</code> сохранит значение,
          а <code>template</code> сбросится в 0; в консоли браузера появится
          сообщение «BlogTemplate смонтирован заново».
        </li>
      </ul>
    </div>
  );
}
