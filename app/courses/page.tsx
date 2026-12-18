import Link from "next/link";
import { courses } from "./courses";

export default function CoursesPage() {
  return (
    <div>
      <h1>Курсы</h1>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link href={`/courses/${course.id}`}>{course.title}</Link> —{" "}
            {course.lessons} уроков
          </li>
        ))}
      </ul>
    </div>
  );
}
