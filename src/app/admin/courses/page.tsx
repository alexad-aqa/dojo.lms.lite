import Link from "next/link";
import { signedIn } from "@/app/_auth";
import { adminCourses } from "@/modules/course-authoring/server";
import { CourseForm } from "@/modules/course-authoring/client";
export default async function Page() {
  const user = await signedIn(true);
  const courses = adminCourses(user);
  return (
    <>
      <p className="eyebrow" data-testid="admin-courses-eyebrow">
        {"// адміністрування"}
      </p>
      <h1 data-testid="admin-courses-title">Керування курсами</h1>
      <div className="two-col">
        <section className="panel">
          <h2 data-testid="admin-courses-list-title">Усі курси</h2>
          {courses.length ? (
            <ul className="list" data-testid="admin-courses-list">
              {courses.map((c) => (
                <li
                  key={c.id}
                  className="split"
                  data-testid="admin-courses-item"
                >
                  <Link
                    href={"/admin/courses/" + c.id}
                    data-testid="admin-courses-item-title"
                  >
                    {c.title}
                  </Link>
                  <span
                    className="badge"
                    data-testid="admin-courses-item-status"
                  >
                    {c.published ? "Опубліковано" : "Чернетка"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty" data-testid="admin-courses-empty">
              Створіть перший курс.
            </p>
          )}
        </section>
        <section className="panel">
          <h2 data-testid="admin-courses-new-title">Новий курс</h2>
          <CourseForm />
        </section>
      </div>
    </>
  );
}
