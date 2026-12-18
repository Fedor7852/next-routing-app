export interface Course {
  id: string;
  title: string;
  description: string;
  lessons: number;
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Next.js с нуля",
    description: "App Router, файловая маршрутизация, layouts и templates.",
    lessons: 12,
  },
  {
    id: "2",
    title: "React и TypeScript",
    description: "Компоненты, хуки, типизация пропсов и состояния.",
    lessons: 10,
  },
  {
    id: "3",
    title: "CSS: Flexbox и Grid",
    description: "Современная вёрстка: flexbox, grid, адаптивность.",
    lessons: 8,
  },
];

export function getCourse(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}
