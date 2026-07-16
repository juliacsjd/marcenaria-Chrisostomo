import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Marcenaria Chrisostomo",
  description: "Móveis planejados e rústicos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${geist.className} min-h-screen flex flex-col bg-stone-50 text-stone-800`}>
        <header className="sticky top-0 z-40 w-full bg-white border-b border-stone-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-amber-900">
              Marcenaria Chrisostomo
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-amber-700 transition-colors">Home</Link>
              <Link href="/sobre" className="hover:text-amber-700 transition-colors">Sobre Nós</Link>
              <Link href="/servicos" className="hover:text-amber-700 transition-colors">Serviços</Link>
              <Link href="/galeria" className="hover:text-amber-700 transition-colors">Galeria</Link>
              <Link href="/contato" className="hover:text-amber-700 transition-colors">Contato</Link>
            </nav>
          </div>
        </header>

        <main className="flex-grow">
          {children}
        </main>

        <footer className="w-full bg-stone-900 text-stone-400 py-6 text-center text-xs">
          <p>&copy; 2026 Marcenaria Chrisostomo. Todos os direitos reservados.</p>
        </footer>
      </body>
    </html>
  );
}