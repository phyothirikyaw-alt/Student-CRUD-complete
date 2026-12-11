import { studentListSchema, type Student } from "../schemas/student.schema";

const KEY = "student-crud-v1";

export function loadStudents(): Student[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const result = studentListSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

export function saveStudents(students: Student[]): void {
  localStorage.setItem(KEY, JSON.stringify(students));
}
