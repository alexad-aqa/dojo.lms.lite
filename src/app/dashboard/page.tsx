import Link from "next/link";
import { signedIn } from "../_auth";
import { studentCourses } from "@/modules/learning/server";
export default async function Page() {
  const user = await signedIn();
  const courses = studentCourses(user);
  return (
    <>
      <p className="eyebrow" data-testid="dashboard-eyebrow">
        {"// мій простір"}
      </p>
      <h1 data-testid="dashboard-title">Моє навчання</h1>
      <p className="muted" data-testid="dashboard-greeting">
        Вітаємо, {user.name}. Продовжуйте з того місця, де зупинилися.
      </p>
      {courses.length ? (
        <div className="grid section" data-testid="dashboard-courses">
          {courses.map((c) => (
            <article
              className="card"
              key={c.id}
              data-testid="dashboard-course-card"
            >
              <span className="badge" data-testid="dashboard-course-status">
                {c.percent === 100 ? "Завершено" : "У процесі"}
              </span>
              <h2 data-testid="dashboard-course-title">{c.title}</h2>
              <p className="muted" data-testid="dashboard-course-chapters">
                Завершено розділів: {c.completed} / {c.total}
              </p>
              <progress
                data-testid="dashboard-course-progress"
                max="100"
                value={c.percent}
                aria-label={"Прогрес: " + c.title}
              />
              <span className="mono" data-testid="dashboard-course-percent">
                {c.percent}%
              </span>
              <Link
                data-testid="dashboard-course-continue"
                href={
                  c.firstChapter
                    ? "/learn/" + c.id + "/" + c.firstChapter
                    : "/courses/" + c.id
                }
              >
                Продовжити →
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty section" data-testid="dashboard-empty">
          <p>Ви ще не записані на курси.</p>
          <Link href="/courses" data-testid="dashboard-choose-course">
            Обрати курс →
          </Link>
        </div>
      )}
    </>
  );
}
