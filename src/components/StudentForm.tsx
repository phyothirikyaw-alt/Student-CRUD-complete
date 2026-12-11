import { useState, type FormEvent } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { studentSchema, type Student, type StudentFormData } from "../schemas/student.schema";

type Props = {
  student: Student | null;
  onSave: (data: StudentFormData) => boolean;
  onCancel: () => void;
};

const empty: StudentFormData = { name: "", email: "", phone: "", course: "" };
const fields = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Enter student name" },
  { name: "email", label: "Email", type: "email", placeholder: "Enter email" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "09xxxxxxxxx" },
  { name: "course", label: "Course", type: "text", placeholder: "e.g. N5" },
] as const;

type Errors = Partial<Record<keyof StudentFormData, string>>;

export default function StudentForm({ student, onSave, onCancel }: Props) {
  const [values, setValues] = useState<StudentFormData>(() => student ? {
    name: student.name, email: student.email, phone: student.phone, course: student.course,
  } : { ...empty });
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = studentSchema.safeParse(values);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof StudentFormData;
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    if (onSave(result.data)) setValues({ ...empty });
  }

  return (
    <Card>
      <CardHeader><CardTitle>{student ? "Edit Student" : "Add Student"}</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(field => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={field.name}>{field.label}</Label>
                <Input id={field.name} type={field.type} placeholder={field.placeholder}
                  value={values[field.name]} aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                  onChange={event => {
                    setValues(old => ({ ...old, [field.name]: event.target.value }));
                    setErrors(old => ({ ...old, [field.name]: undefined }));
                  }} />
                {errors[field.name] && <p id={`${field.name}-error`} className="text-sm text-red-600" role="alert">{errors[field.name]}</p>}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Button type="submit">{student ? "Update Student" : "Add Student"}</Button>
            {student && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
