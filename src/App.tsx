import { useState } from "react";
import { GraduationCap } from "lucide-react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import { Input } from "./components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { loadStudents, saveStudents } from "./lib/studentStorage";
import type { Student, StudentFormData } from "./schemas/student.schema";

export default function App() {
  const [students, setStudents] = useState<Student[]>(loadStudents);
  const [editing, setEditing] = useState<Student | null>(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  function commit(next: Student[]): boolean {
    try {
      saveStudents(next);
      setStudents(next);
      setError("");
      return true;
    } catch {
      setError("Unable to save data in this browser. Please check storage settings.");
      return false;
    }
  }

  function handleSave(data: StudentFormData): boolean {
    const next = editing
      ? students.map(s => s.id === editing.id ? { ...data, id: s.id } : s)
      : [...students, { ...data, id: crypto.randomUUID() }];
    if (!commit(next)) return false;
    setEditing(null);
    return true;
  }

  function handleDelete(id: string) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    if (commit(students.filter(s => s.id !== id)) && editing?.id === id) setEditing(null);
  }

  const query = search.trim().toLowerCase();
  const filtered = students.filter(s => [s.name, s.email, s.phone, s.course]
    .some(value => value.toLowerCase().includes(query)));
  const courses = new Set(students.map(s => s.course.toLowerCase())).size;

  return (
    <main className="min-h-screen bg-muted/30 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex items-center gap-4">
          <div className="rounded-lg bg-primary p-3 text-primary-foreground"><GraduationCap size={30} aria-hidden="true" /></div>
          <div><h1 className="text-3xl font-bold tracking-tight">Student Management</h1>
          <p className="text-muted-foreground">Manage student information</p></div>
        </header>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card><CardHeader><CardTitle className="text-sm">Total Students</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{students.length}</CardContent></Card>
          <Card><CardHeader><CardTitle className="text-sm">Registered Courses</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{courses}</CardContent></Card>
        </div>
        {error && <p role="alert" className="text-red-600">{error}</p>}
        <StudentForm key={editing?.id ?? "new"} student={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        <Card>
          <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Student List</CardTitle>
            <Input aria-label="Search students" placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} className="sm:max-w-xs" />
          </CardHeader>
          <CardContent>
            <StudentTable students={filtered} onEdit={setEditing} onDelete={handleDelete} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
