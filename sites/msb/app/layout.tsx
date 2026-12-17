import './global.tw.css';

/**
 * The shell every page shares. The site's header, footer, and metadata are
 * in `app/[site]/layout.tsx`, because they depend on which site a request
 * is for.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
