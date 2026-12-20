import "@fontsource/poppins/latin-700.css";
import "@fontsource-variable/figtree/index.css";
import "../style.css";
import { notFound } from "next/navigation";
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "id" && lang !== "en") notFound();
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
