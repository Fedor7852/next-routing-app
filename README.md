# next-routing-app

Практическая работа **«Маршрутизация и навигация в Next.js. Layouts и Templates»**.
Проект создан через `create-next-app` (Next.js **16.5.2**, React 19, TypeScript,
ESLint, App Router, без Tailwind и без `src/`).

![Пост блога: layout сохранил состояние, template сбросил](docs/routing-blog-post.png)

## Запуск

```bash
npm install        # или pnpm install
npm run dev        # http://localhost:3000
npm run build      # production-сборка
npm run start      # запуск собранного приложения
npm run lint       # проверка ESLint
```

Проект установлен через `pnpm`, но скрипты совместимы и с `npm`.

## Структура

```
next-routing-app/
├── app/
│   ├── layout.tsx                 корневой layout: <html>, <body>, <NavBar />, <main>
│   ├── globals.css                глобальные стили
│   ├── page.tsx                   /                главная
│   ├── components/
│   │   ├── NavBar.tsx             клиентская навигация: Link, usePathname, useRouter
│   │   └── MountCounter.tsx       счётчик состояния для демонстрации layout/template
│   ├── about/page.tsx             /about           статический маршрут
│   ├── blog/
│   │   ├── layout.tsx             layout раздела «Блог» (сохраняет состояние)
│   │   ├── template.tsx           template раздела «Блог» (перемонтируется)
│   │   ├── page.tsx               /blog            список постов (interface Post)
│   │   └── [id]/
│   │       ├── page.tsx           /blog/[id]       динамический сегмент
│   │       └── comments/
│   │           └── [commentId]/
│   │               └── page.tsx   /blog/[id]/comments/[commentId]
│   ├── courses/
│   │   ├── layout.tsx             layout раздела «Курсы»
│   │   ├── page.tsx               /courses         список курсов
│   │   ├── courses.ts             тип Course и данные
│   │   └── [id]/page.tsx          /courses/[id]    динамическая страница курса
│   └── favicon.ico
├── public/                        статические файлы
├── docs/                          скриншоты
├── next.config.ts
├── package.json
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

## Выполнение заданий

| Задание | Где | Результат |
|---|---|---|
| 1. Запуск проекта | `package.json` → `next dev` | `http://localhost:3000` |
| 2. Корневой layout | `app/layout.tsx` | `<html lang="ru">`, `<body>`, `{children}` с типом `ReactNode` |
| 3. Общая навигация | `app/layout.tsx` + `app/components/NavBar.tsx` | панель со ссылками `<Link>`: Главная, О нас, Блог, Курсы |
| 4. Страница «О нас» | `app/about/page.tsx` | «О нас», «Мы изучаем маршрутизацию в Next.js.» |
| 5. Страница «Блог» | `app/blog/page.tsx` | `interface Post`, 3 поста, ссылки `/blog/1…3` |
| 6. Динамический маршрут | `app/blog/[id]/page.tsx` | `params: Promise<{ id: string }>`, `await params` |
| 7. Проверка | `/blog/1`, `/blog/2`, `/blog/3` | «Пост №1» и т. д. |
| 8. Вложенный сегмент | `app/blog/[id]/comments/[commentId]/page.tsx` | `/blog/1/comments/5` → «Комментарий 5», «К посту №1» |
| 9. Layout блога | `app/blog/layout.tsx` | рамка «Раздел „Блог“», сохраняется при переходах |
| 10. Template блога | `app/blog/template.tsx` | `console.log("BlogTemplate смонтирован заново")` |
| 11. Проверка разницы | счётчики `layout state` / `template state` | layout сохраняет значение, template сбрасывается |
| 12. Навигация с активной ссылкой | `app/components/NavBar.tsx` | `usePathname`: активная ссылка — `bold` + `underline` |
| 13. Подключение NavBar | `app/layout.tsx` | `<NavBar />` вместо статичной навигации |
| 14. Программный переход | `NavBar.tsx` | кнопка «Перейти к „О нас“» → `router.push('/about')` |
| Раздел «Курсы» (из критериев) | `app/courses/*` | свой layout, список и динамическая страница `/courses/[id]` |

### Ключевые компоненты

`app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import NavBar from "./components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Маршрутизация и навигация в Next.js",
  description:
    "Практическая работа: App Router, Link, динамические сегменты, layouts и templates",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>
        <NavBar />
        <main style={{ padding: "24px" }}>{children}</main>
      </body>
    </html>
  );
}
```

`app/components/NavBar.tsx` — активная ссылка и программный переход:

```tsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { CSSProperties } from "react";

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const linkStyle = (href: string): CSSProperties => ({
    marginRight: "16px",
    fontWeight: isActive(href) ? "bold" : "normal",
    textDecoration: isActive(href) ? "underline" : "none",
  });

  return (
    <nav style={{ padding: "16px", borderBottom: "1px solid #ccc" }}>
      <Link href="/" style={linkStyle("/")}>Главная</Link>
      <Link href="/about" style={linkStyle("/about")}>О нас</Link>
      <Link href="/blog" style={linkStyle("/blog")}>Блог</Link>
      <Link href="/courses" style={linkStyle("/courses")}>Курсы</Link>
      <button type="button" onClick={() => router.push("/about")}>
        Перейти к «О нас»
      </button>
    </nav>
  );
}
```

`app/blog/layout.tsx` (сохраняет состояние):

```tsx
import type { ReactNode } from "react";
import MountCounter from "../components/MountCounter";

interface BlogLayoutProps {
  children: ReactNode;
}

export default function BlogLayout({ children }: BlogLayoutProps) {
  return (
    <section style={{ border: "1px solid #999", padding: "16px", marginTop: "16px" }}>
      <h2>Раздел «Блог»</h2>
      <p>Этот блок отрисовывается один раз и сохраняется при переходах.</p>
      <p>
        Счётчик состояния layout (сохраняется): <MountCounter label="layout" />
      </p>
      {children}
    </section>
  );
}
```

`app/blog/template.tsx` (перемонтируется при каждом переходе):

```tsx
"use client";

import type { ReactNode } from "react";
import MountCounter from "../components/MountCounter";

interface BlogTemplateProps {
  children: ReactNode;
}

export default function BlogTemplate({ children }: BlogTemplateProps) {
  console.log("BlogTemplate смонтирован заново");

  return (
    <div style={{ border: "1px dashed #0b5fff", padding: "12px", marginTop: "12px" }}>
      <p>
        Template перемонтируется при каждом переходе. Счётчик состояния template
        (сбрасывается): <MountCounter label="template" />
      </p>
      {children}
    </div>
  );
}
```

> Template сделан клиентским (`"use client"`), чтобы сообщение из `console.log`
> появлялось именно в консоли браузера, как требует задание. В серверном template
> тот же лог уходил бы в терминал сервера. Перемонтирование при этом обеспечивает
> сам Next.js (template получает новый `key` при каждой навигации).

Динамические маршруты:

```tsx
// app/blog/[id]/page.tsx
interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  return (
    <div>
      <h1>Пост №{id}</h1>
      <p>Это содержимое поста с идентификатором {id}.</p>
    </div>
  );
}
```

```tsx
// app/blog/[id]/comments/[commentId]/page.tsx
interface CommentPageProps {
  params: Promise<{ id: string; commentId: string }>;
}

export default async function CommentPage({ params }: CommentPageProps) {
  const { id, commentId } = await params;
  return (
    <div>
      <h1>Комментарий {commentId}</h1>
      <p>К посту №{id}</p>
    </div>
  );
}
```

Раздел «Курсы»: `app/courses/courses.ts` (тип `Course` и массив), `app/courses/layout.tsx`
(свой layout раздела), `app/courses/page.tsx` (список ссылок), `app/courses/[id]/page.tsx`
(динамическая страница с `generateStaticParams` для курсов 1–3 и обработкой
«Курс не найден»).

## Проверено в браузере

| Что проверялось | Результат |
|---|---|
| `Link` / `router.push` без перезагрузки | маркер `window.__spaMarker` сохраняется при всех переходах |
| Активная ссылка | `font-weight: 700` и `underline` у текущего раздела; на `/courses/1` подсвечен «Курсы» |
| `/blog` → счётчики | `layout state: 1`, `template state: 1` после кликов |
| Переход `/blog` → `/blog/1` | URL `/blog/1`, «Пост №1», `layout state: 1` (сохранилось), `template state: 0` (сбросилось) |
| Сообщение template | «BlogTemplate смонтирован заново» появляется в консоли браузера при каждом переходе |
| `/blog/1/comments/5` | «Комментарий 5», «К посту №1» |
| Кнопка «Перейти к „О нас“» | `router.push("/about")` → `/about`, «О нас», маркер сохраняется |
| `/courses`, `/courses/1`, `/courses/999` | список курсов, «Next.js с нуля» / «Уроков: 12», «Курс не найден» |
| `/blog/999` | «Пост №999» — работает любой `id` |

Скриншоты: [главная](docs/routing-home.png), [раздел «Блог»](docs/routing-blog.png),
[пост №1](docs/routing-blog-post.png), [курсы](docs/routing-courses.png).

Вывод `npm run build`:

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /blog
├ ƒ /blog/[id]
├ ƒ /blog/[id]/comments/[commentId]
├ ○ /courses
└   /courses/[id]
  ├ ● /courses/1
  ├ ● /courses/2
  └ ● /courses/3

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

> В `next.config.ts` оставлена пустая конфигурация (без `cacheComponents` /
> `partialPrefetching`, которые create-next-app включает по умолчанию): так
> динамические `params` без `<Suspense>` работают как в примерах методички.

## layout.tsx и template.tsx

| Характеристика | layout.tsx | template.tsx |
|---|---|---|
| Сохранение состояния | сохраняется при навигации | сбрасывается, создаётся заново |
| Повторный рендер | не перерендеривается | перерендеривается при каждом переходе |
| Использование | общая обёртка, навигация, футер | анимации входа, сброс форм, логирование |
| Вложенность | могут вкладываться друг в друга | оборачивает layout того же уровня |

Вложенность в этом проекте: `RootLayout` (навигация + `<main>`) → `BlogLayout`
(рамка «Раздел „Блог“» + счётчик) → `BlogTemplate` (пунктирная рамка + лог + счётчик)
→ `page.tsx` (список постов или пост/комментарий).

## Типичные ошибки

| Ошибка | Как исправить |
|---|---|
| `<a href="/...">` вместо `<Link>` | использовать `Link` из `next/link` для внутренних ссылок — иначе полная перезагрузка и потеря состояния |
| Нет файла `page.tsx` в папке | папка без `page.tsx` не создаёт маршрут |
| Папка динамического сегмента названа `id`, а не `[id]` | имя строго в квадратных скобках; имя внутри скобок = ключ в `params` |
| `params` без `await` в Next.js 15+ | `const { id } = await params;`, тип `Promise<{ id: string }>` |
| `params` в клиентском компоненте | использовать `useParams<{ id: string }>()` из `next/navigation` |
| Перепутаны `layout` и `template` | состояние должно сохраняться → `layout.tsx`; нужно перемонтирование/сброс → `template.tsx` |
| Лишние вложенные layout’ы | каждый `layout.tsx` оборачивает все дочерние маршруты — дублирует интерфейс |
| `any` для `params`/`children` | типизировать через `interface` / `type`, например `children: ReactNode` |

## Вопросы для самопроверки

1. **Как Next.js определяет URL страницы на основе структуры папок?**
   Папки внутри `app/` — сегменты URL: `app/blog/page.tsx` → `/blog`,
   `app/blog/[id]/page.tsx` → `/blog/:id`. Файл `page.tsx` делает сегмент публичным;
   `layout.tsx`, `template.tsx`, `loading.tsx`, `error.tsx` — служебные файлы, они не
   добавляют сегмент к URL. Группы `(group)` и приватные папки `_folder` URL не меняют
   (группы не создают сегмент, приватные папки исключены из маршрутизации).

2. **Чем отличается `layout.tsx` от `template.tsx`? В каких случаях использовать каждый?**
   Layout сохраняется между переходами внутри сегмента и не перемонтируется — его
   состояние и DOM остаются (навигация, футер, боковая панель). Template получает новый
   `key` при каждой навигации: его компоненты перемонтируются, состояние сбрасывается.
   Layout — для общего UI и сохранения состояния; template — для анимаций входа,
   сброса форм/состояния, синхронизации `useEffect` и логирования.

3. **Как создать динамический маршрут и получить значение сегмента в компоненте?**
   Создать папку с сегментом в квадратных скобках и `page.tsx` внутри:
   `app/blog/[id]/page.tsx`. В серверном компоненте значение приходит в пропсе `params`
   (в Next.js 15+ это `Promise`): `const { id } = await params`. В клиентском
   компоненте — хук `useParams<{ id: string }>()`.

4. **Почему для внутренних ссылок рекомендуется использовать `<Link>`, а не `<a>`?**
   `Link` выполняет клиентскую навигацию без полной перезагрузки страницы: сохраняется
   состояние приложения, нет «белого экрана», работает предзагрузка (prefetch) при
   появлении ссылки во вьюпорте. Обычный `<a>` вызывает полную перезагрузку документа,
   состояние теряется.

5. **Как получить доступ к параметрам динамического маршрута в клиентском компоненте
   и как их типизировать?**
   Импортировать `useParams` из `next/navigation`:
   `const { id, commentId } = useParams<{ id: string; commentId?: string }>();`.
   Хук возвращает значения сегментов (строки), не требует `await`; generic задаёт тип.

6. **Что произойдёт, если в папке `app/blog/` создать `layout.tsx`, а затем перейти
   с `/blog` на `/blog/1`?**
   Layout останется смонтированным и не перерендерится (состояние сохранится); изменится
   только дочерний контент (страница поста). Если в папке есть и `template.tsx`, он
   перемонтируется при каждом таком переходе.

7. **Как организовать вложенные динамические сегменты, например
   `/blog/[id]/comments/[commentId]`?**
   Вложить папки по структуре URL:
   `app/blog/[id]/comments/[commentId]/page.tsx`. В `params` придёт объект с обоими
   ключами: `Promise<{ id: string; commentId: string }>` — в Next.js 15+
   `const { id, commentId } = await params`.

8. **Почему в Next.js 15+ `params` объявлен как `Promise` и как это влияет на сигнатуру
   компонента страницы?**
   Это часть перехода к асинхронному рендерингу/стримингу: параметры могут быть
   разрешены после начала рендера, а `await` работает в `async`-компонентах.
   Компонент страницы должен быть `async`, пропс типизируется как
   `params: Promise<{ id: string }>`, а обращение — через `await params` (в клиентских
   компонентах — `useParams`). В Next.js 14 было синхронное `{ id: string }`.

## Источники

- Next.js: Routing Fundamentals — https://nextjs.org/docs/app/building-your-application/routing
- Next.js: Linking and Navigating — https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating
- Next.js: Layouts and Templates — https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts
- Next.js: TypeScript — https://nextjs.org/docs/app/building-your-application/configuring/typescript
- Next.js Learn: Creating Layouts and Pages — https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages
- React: Passing Props to a Component — https://react.dev/learn/passing-props-to-a-component
