import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import type { Student } from "../schemas/student.schema";

type Props = {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
};

export default function StudentTable({ students, onEdit, onDelete }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {['No.', 'Name', 'Email', 'Phone', 'Course', 'Actions'].map(label => (
            <TableHead key={label}>{label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {students.length === 0 ? (
          <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No students found.</TableCell></TableRow>
        ) : students.map((student, index) => (
          <TableRow key={student.id}>
            <TableCell>{index + 1}</TableCell>
            <TableCell>{student.name}</TableCell>
            <TableCell>{student.email}</TableCell>
            <TableCell>{student.phone}</TableCell>
            <TableCell>{student.course}</TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => onEdit(student)}>Edit</Button>
                <Button size="sm" variant="destructive" onClick={() => onDelete(student.id)}>Delete</Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
