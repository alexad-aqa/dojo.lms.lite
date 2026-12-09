"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="panel">
      <h1 data-testid="error-title">Не вдалося завантажити сторінку</h1>
      <button onClick={reset} data-testid="error-retry">
        Спробувати ще раз
      </button>
    </section>
  );
}
