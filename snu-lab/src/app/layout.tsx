import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import "./globals.css";

// CSP nonce는 응답마다 달라지므로 정적 HTML을 재사용하지 않고 요청마다 렌더링한다.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "μNOEL",
  description: "Micro & Nano Opto-Electronics Laboratory (μNOEL)",
};

const navItems = [
  { href: "/people", label: "People" },
  { href: "/research", label: "Research" },
  { href: "/publications", label: "Publications" },
  { href: "/news", label: "News" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-gray-900">
        <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3 text-sm font-medium">
            <Link href="/" className="flex flex-col text-base font-semibold text-gray-900">
              μNOEL
              <span className="text-xs font-normal text-gray-500">Micro &amp; Nano Opto-Electronics Lab</span>
            </Link>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-gray-600 hover:text-gray-900">
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>

        <footer className="mt-16 border-t bg-gray-50">
          <div className="mx-auto flex max-w-6xl gap-4 px-4 py-6 text-sm text-gray-600">
            <div className="flex-shrink-0">
              <Image src="/images/snu-logo.png" alt="Seoul National University logo" width={96} height={96} />
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-gray-900">Micro &amp; Nano Opto-Electronics Lab (μNOEL)</p>
              <p>
                Department of Physics &amp; Astronomy, Seoul National University · 1 Gwanak-ro,
                Gwanak-gu, Seoul 08826, Korea
              </p>
              <p>Tel. +82-2-880-6265</p>
              <p>© {new Date().getFullYear()} Micro &amp; Nano Opto-Electronics Lab · Seoul National University</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
