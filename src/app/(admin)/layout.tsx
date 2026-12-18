import "@fontsource-variable/inter";
import "../globals.css";

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen bg-ink-900 font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
