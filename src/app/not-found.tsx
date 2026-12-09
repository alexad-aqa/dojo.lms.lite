import Link from "next/link";
export default function NotFound() {
  return (
    <section className="panel">
      <p className="eyebrow" data-testid="not-found-code">
        404
      </p>
      <h1 data-testid="not-found-title">Сторінку не знайдено</h1>
      <Link href="/courses" data-testid="not-found-back">
        Повернутися до курсів →
      </Link>
    </section>
  );
}
