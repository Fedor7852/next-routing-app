import Link from "next/link";

interface Post {
  id: string;
  title: string;
}

export default function BlogPage() {
  const posts: Post[] = [
    { id: "1", title: "Введение в App Router" },
    { id: "2", title: "Layouts и Templates на практике" },
    { id: "3", title: "Динамические маршруты и params" },
  ];

  return (
    <div>
      <h1>Блог</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
      <p>
        Нажмите на счётчики выше, затем откройте любой пост: состояние layout
        сохранится, а template сбросится.
      </p>
    </div>
  );
}
