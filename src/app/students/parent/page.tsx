import { StudentsSubView } from "@/modules/students/components/StudentsSubView";

export default function StudentParentsPage() {
  return (
    <StudentsSubView
      mode="parents"
      title="Parents & Guardians"
      description="Guardian contacts and addresses linked to students"
    />
  );
}