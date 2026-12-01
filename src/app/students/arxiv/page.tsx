import { StudentsSubView } from "@/modules/students/components/StudentsSubView";

export default function ArchiveStudentsPage() {
    return (
        <StudentsSubView
            mode="archive"
            title="Archived Students"
            description="Inactive or archived student records"
        />
    );
}