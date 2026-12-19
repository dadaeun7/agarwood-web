import "./globals.css";
import { Providers } from "./providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="font-asta-stat antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
