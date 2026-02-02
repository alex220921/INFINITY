import { Link } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AlertCircle } from 'lucide-react';

/**
 * 404 Not Found Page - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 */

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20 flex items-center justify-center">
        <div className="container py-24 md:py-32">
          <div className="max-w-2xl mx-auto text-center">
            <AlertCircle className="w-16 h-16 text-foreground mx-auto mb-6" />
            <h1 className="text-6xl font-bold mb-4">404</h1>
            <p className="text-2xl font-semibold mb-4">Página Não Encontrada</p>
            <p className="text-lg text-muted-foreground mb-8">
              A página que você está procurando não existe ou foi movida.
            </p>
            <Link href="/" className="inline-flex items-center justify-center px-8 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-muted-foreground transition-colors duration-300">
              Voltar para Início
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
