import Link from "next/link";
import { courses, getCourse } from "../courses";

interface CoursePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return courses.map((course) => ({ id: course.id }));
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { id } = await params;
  const course = getCourse(id);

  if (!course) {
    return (
      <div>
        <h1>Курс не найден</h1>
        <p>Курса с идентификатором {id} нет.</p>
        <p>
          <Link href="/courses">← Все курсы</Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p>Уроков: {course.lessons}</p>
      <p>
        <Link href="/courses">← Все курсы</Link>
      </p>
    </div>
  );
}
