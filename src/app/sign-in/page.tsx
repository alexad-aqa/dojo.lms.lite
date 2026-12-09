import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "../_auth";
import { RemoteForm } from "@/components/ui/remote-form";
export default async function Page() {
  if (await currentUser()) redirect("/dashboard");
  return (
    <section className="narrow panel">
      <p className="eyebrow" data-testid="sign-in-eyebrow">
        {"// обліковий запис"}
      </p>
      <h1 data-testid="sign-in-title">Увійти до навчання</h1>
      <RemoteForm
        url="/api/auth/sign-in"
        label="Увійти"
        redirect="/dashboard"
        testId="sign-in-submit"
      >
        <label>
          Email
          <input
            type="email"
            data-testid="sign-in-email"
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
            data-testid="sign-in-password"
            name="password"
            autoComplete="current-password"
            required
            minLength={8}
            maxLength={128}
          />
        </label>
      </RemoteForm>
      <p className="section">
        <Link href="/sign-up" data-testid="sign-in-to-sign-up">
          Створити обліковий запис
        </Link>
      </p>
    </section>
  );
}
