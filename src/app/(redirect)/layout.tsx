import "../globals.css";

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content="0; url=/fa" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var l=localStorage.getItem('1ud-locale');location.replace(l==='en'?'/en':'/fa')}catch(e){location.replace('/fa')}",
          }}
        />
      </head>
      <body className="bg-ink-900 text-fg">{children}</body>
    </html>
  );
}
