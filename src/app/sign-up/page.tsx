import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "../_auth";
import { RemoteForm } from "@/components/ui/remote-form";
export default async function Page() {
  if (await currentUser()) redirect("/dashboard");
  return (
    <section className="narrow panel">
      <p className="eyebrow" data-testid="sign-up-eyebrow">
        {"// обліковий запис"}
      </p>
      <h1 data-testid="sign-up-title">Створити обліковий запис</h1>
      <RemoteForm
        url="/api/auth/sign-up"
        label="Зареєструватися"
        redirect="/dashboard"
        testId="sign-up-submit"
      >
        <label>
          Ім’я
          <input
            name="name"
            data-testid="sign-up-name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            data-testid="sign-up-email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          Пароль
          <input
            type="password"
            data-testid="sign-up-password"
            name="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={128}
          />
        </label>
      </RemoteForm>
      <p className="section">
        <Link href="/sign-in" data-testid="sign-up-to-sign-in">
          Уже маєте обліковий запис? Увійти
        </Link>
      </p>
    </section>
  );
}
