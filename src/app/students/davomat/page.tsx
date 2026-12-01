import { StudentsSubView } from "@/modules/students/components/StudentsSubView";

export default function StudentAttendancePage() {
    return (
        <StudentsSubView
            mode="attendance"
            title="Student Attendance"
            description="Quick student overview and status management"
        />
    );
}