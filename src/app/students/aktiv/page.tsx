import { StudentsSubView } from "@/modules/students/components/StudentsSubView";

export default function ActiveStudentsPage() {
    return (
        <StudentsSubView
            mode="active"
            title="Active Students"
            description="Currently active enrolled students"
        />
    );
}