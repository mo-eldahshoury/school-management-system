import { StudentsSubView } from "@/modules/students/components/StudentsSubView";

export default function StudentsListPage() {
    return (
        <StudentsSubView
            mode="list"
            title="Students List"
            description="Complete directory of registered students"
        />
    );
}