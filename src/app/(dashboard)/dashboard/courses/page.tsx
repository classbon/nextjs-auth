import { unauthorized } from "next/navigation";
import { Course } from "./_types/courses.types"

export const getCourses = async (): Promise<Course[]> => {
    const response = await fetch('https://general-api.classbon.com/api/identity/courses', {
        headers: {
            authorization: `Bearer ${'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InN0cmluZyIsImZ1bGxOYW1lIjoi2LnZhNuMINix2LbYpyDYsdi22KfbjNuMIiwicGljIjoiaHR0cDovL21pbmlvLWNsYXNzYm9uLmRhcmt1YmUuYXBwL2NsYXNzYm9uLXdlYnNpdGUvaW1hZ2VzL29yaWdpbmFsL3Byb2ZpbGUvZmMyN2Q5YWMtZTJkYi00NGIwLWI3ODktZGVhMjhiOTAwMDg3LndlYnAiLCJuYmYiOjE3NTE2NDQ5MTMsImV4cCI6MTc1MTY0NDk3MywiaWF0IjoxNzUxNjQ0OTEzLCJpc3MiOiJjbGFzc2JvbiJ9.uwQ4o1L10-P3VYd6uiWpidFr4lfJSXUMtOswtSsAt3w'}`
        }
    });

    if (response.status === 401) {
        unauthorized();
    }

    return await response.json();
}

export default async function Page() {
    const courses = await getCourses();
    console.log(courses);
    return (
        <>
            {
                courses.map(course => <p className="my-2 text-lg" key={`course-${course.title}`}>
                    {
                        course.title
                    }
                </p>)
            }
        </>
    )
}