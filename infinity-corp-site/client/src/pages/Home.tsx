import { Link } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, Zap, Brain, Cpu, Shield } from 'lucide-react';

/**
 * Home Page - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Maximum clarity through radical reduction
 * - Negative space as active design element
 * - Institutional language conveying authority and control
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url(/images/hero-infinity.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-background/80"></div>
          </div>

          <div className="container relative z-10 py-32 md:py-48">
            <div className="max-w-2xl">
              <h1 className="text-6xl md:text-7xl font-bold mb-6 text-foreground leading-tight">
                Moldando o Futuro de Átomos
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                A Infinity Corporation impulsiona inovação, progresso e prosperidade através de tecnologia de ponta e compromisso inabalável com a excelência.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/what-we-do" className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-muted-foreground transition-colors duration-300">
                  Explore Nosso Impacto
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/areas" className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-foreground text-foreground font-semibold rounded-lg hover:bg-secondary transition-colors duration-300">
                  Nossas Divisões
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Key Areas Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <div className="mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Tecnologias Principais</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                A Infinity Corporation opera em cinco domínios tecnológicos críticos, cada um avançando a civilização de Átomos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { icon: Zap, label: 'Energia', desc: 'Sistemas avançados de energia' },
                { icon: Brain, label: 'IA', desc: 'Sistemas inteligentes' },
                { icon: Cpu, label: 'Computação', desc: 'Poder de processamento' },
                { icon: Shield, label: 'Segurança', desc: 'Protocolos de proteção' },
                { icon: Zap, label: 'Infraestrutura', desc: 'Sistemas planetários' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-background rounded-lg border border-border hover:border-foreground/30 transition-all duration-300 group"
                >
                  <item.icon className="w-8 h-8 mb-4 text-foreground group-hover:text-muted-foreground transition-colors duration-300" />
                  <h3 className="font-bold mb-2">{item.label}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Visualization */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Inteligência Conectada</h2>
                <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                  Nossos sistemas integrados trabalham em perfeita harmonia, criando uma rede contínua de inovação que abrange todo o planeta Átomos.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Cada conexão é monitorada, cada processo otimizado, cada resultado garantido.
                </p>
                <Link href="/areas" className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-muted-foreground transition-colors duration-300">
                  Saiba Mais
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="relative h-96 rounded-lg overflow-hidden">
                <img
                  src="/images/technology-section.png"
                  alt="Rede de Tecnologia Conectada"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision Statement */}
        <section className="py-24 md:py-32 bg-secondary relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 1000"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            >
              <defs>
                <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                  <path d="M 100 0 L 0 0 0 100" fill="none" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="1000" height="1000" fill="url(#grid)" />
            </svg>
          </div>

          <div className="container relative z-10">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                Progresso Através do Controle
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                A Infinity Corporation acredita que o verdadeiro avanço vem da precisão, ordem e alinhamento harmonioso de todos os sistemas em direção a uma visão singular de excelência. Não apenas construímos tecnologia—construímos o futuro em si.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto para se Juntar a Nós?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Descubra como a Infinity Corporation está transformando Átomos e construindo um amanhã melhor.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/history" className="inline-flex items-center justify-center px-8 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-muted-foreground transition-colors duration-300">
                  Nossa História
                </Link>
                <Link href="/employee" className="inline-flex items-center justify-center px-8 py-3 border border-foreground text-foreground font-semibold rounded-lg hover:bg-secondary transition-colors duration-300">
                  Portal de Funcionários
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
