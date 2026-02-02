import { Link } from 'wouter';

/**
 * Footer Component - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Institutional language, formal and impersonal
 * - Subtle security warnings and corporate protocols
 * - Infinity symbol as watermark
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-border mt-20">
      <div className="container py-16 relative">
        {/* Infinity watermark */}
        <div className="absolute top-4 right-4 opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-32 h-32" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M 20 50 Q 35 30 50 50 Q 65 70 80 50" />
            <path d="M 20 50 Q 35 70 50 50 Q 65 30 80 50" />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-sm mb-4">INFINITY CORPORATION</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Moldando o futuro de Átomos através de inovação, tecnologia e progresso.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-xs mb-4 uppercase tracking-wider">Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Início</Link></li>
              <li><Link href="/what-we-do" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">O que Fazemos</Link></li>
              <li><Link href="/technologies" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Tecnologias</Link></li>
              <li><Link href="/news" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Notícias</Link></li>
              <li><Link href="/history" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">História</Link></li>
              <li><Link href="/areas" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Áreas de Atuação</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-xs mb-4 uppercase tracking-wider">Conformidade</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Termos de Serviço</a></li>
              <li><a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Política de Privacidade</a></li>
              <li><a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Protocolos de Segurança</a></li>
              <li><a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">Conformidade Regulatória</a></li>
            </ul>
          </div>

          {/* Security Notice */}
          <div>
            <h4 className="font-semibold text-xs mb-4 uppercase tracking-wider">Segurança</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Todas as atividades são monitoradas e registradas conforme protocolos internos. Acesso não autorizado é proibido.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Infinity Corporation. Todos os direitos reservados. Planeta Átomos.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-1.5 h-1.5 bg-foreground rounded-full"></span>
            <span>Status: Operacional</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
