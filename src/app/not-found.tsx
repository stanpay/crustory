import Link from "next/link";
import { messages } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n/request-locale";

export default async function NotFound() {
  const locale = await getRequestLocale();
  const m = messages[locale];

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{m.notFoundTitle}</h1>
        <p>{m.notFoundLead}</p>
        <p style={{ marginTop: "1.25rem" }}>
          <Link href="/" className="btn btn-primary">
            {m.notFoundHome}
          </Link>
        </p>
      </header>
    </div>
  );
}
