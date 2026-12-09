import Link from "next/link";
import { listCourses, categories } from "@/modules/course-catalog/server";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const query = await searchParams;
  const courses = listCourses(query.q, query.category);
  return (
    <>
      <p className="eyebrow" data-testid="courses-eyebrow">
        {"// навчальний простір"}
      </p>
      <h1 data-testid="courses-title">Курси</h1>
      <p className="muted" data-testid="courses-subtitle">
        Обери курс і почни навчання у своєму темпі.
      </p>
      <form className="filters" data-testid="courses-filters">
        <label>
          Пошук
          <input
            type="search"
            data-testid="courses-search"
            name="q"
            defaultValue={query.q}
            placeholder="Назва або опис курсу"
          />
        </label>
        <label>
          Категорія
          <select
            name="category"
            defaultValue={query.category || ""}
            data-testid="courses-category"
          >
            <option value="" data-testid="courses-category-option-all">
              Усі категорії
            </option>
            {categories().map((c) => (
              <option
                key={c.category}
                data-testid={"courses-category-option-" + c.category}
              >
                {c.category}
              </option>
            ))}
          </select>
        </label>
        <button data-testid="courses-search-submit">Знайти</button>
        <Link href="/courses" data-testid="courses-reset">
          Скинути
        </Link>
      </form>
      {courses.length ? (
        <div className="grid" data-testid="courses-grid">
          {courses.map((c) => (
            <article key={c.id} className="card" data-testid="courses-card">
              <div>
                <span className="badge" data-testid="courses-card-category">
                  {c.category || "Навчання"}
                </span>
              </div>
              <h2>
                <Link
                  href={"/courses/" + c.id}
                  data-testid="courses-card-title"
                >
                  {c.title}
                </Link>
              </h2>
              <p className="muted" data-testid="courses-card-description">
                {c.description.slice(0, 160)}
              </p>
              <div className="card-bottom">
                <span className="mono" data-testid="courses-card-chapters">
                  Розділів: {c.chapter_count}
                </span>
                <Link href={"/courses/" + c.id} data-testid="courses-card-open">
                  Відкрити →
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty" data-testid="courses-empty">
          Курсів не знайдено. Спробуйте інший запит.
        </p>
      )}
    </>
  );
}
