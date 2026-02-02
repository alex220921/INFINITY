import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, TrendingUp, Users, Lightbulb } from 'lucide-react';

/**
 * What We Do Page - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Institutional language emphasizing achievements
 * - Positive, inspirational corporate tone
 * - Clear hierarchy and structured information
 */

export default function WhatWeDo() {
  const achievements = [
    {
      icon: TrendingUp,
      title: 'Medicina Avançada',
      description: 'Sistemas revolucionários de saúde que aumentaram a expectativa de vida média em 40 anos em Átomos.',
    },
    {
      icon: Lightbulb,
      title: 'Integração de IA',
      description: 'Sistemas de inteligência artificial gerenciando 95% da infraestrutura crítica com zero tempo de inatividade.',
    },
    {
      icon: Users,
      title: 'Força de Trabalho Global',
      description: 'Empregando 2,3 bilhões de indivíduos em todos os setores da sociedade Atomosiana.',
    },
    {
      icon: CheckCircle2,
      title: 'Independência Energética',
      description: 'Sistemas de energia renovável alimentando 100% da infraestrutura planetária de forma sustentável.',
    },
    {
      icon: TrendingUp,
      title: 'Revolução da Robótica',
      description: 'Sistemas autônomos lidando com trabalho perigoso, garantindo segurança e prosperidade humana.',
    },
    {
      icon: Lightbulb,
      title: 'Excelência em Infraestrutura',
      description: 'Redes interconectadas abrangendo todo o planeta, permitindo comunicação contínua.',
    },
  ];

  const benefits = [
    'Qualidade de vida aprimorada para todos os cidadãos',
    'Avanço tecnológico em ritmo sem precedentes',
    'Estabilidade e crescimento econômico',
    'Avanços científicos em todos os campos',
    'Proteção e restauração ambiental',
    'Acesso universal à educação e saúde',
    'Gestão eficiente de recursos',
    'Infraestrutura de governança planetária unificada',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        {/* Header Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">O que Fazemos</h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              A Infinity Corporation opera na intersecção de inovação, tecnologia e progresso humano. Nosso trabalho abrange todos os domínios críticos da civilização Atomosiana, desde medicina avançada até infraestrutura planetária.
            </p>
          </div>
        </section>

        {/* Achievements Grid */}
        <section className="py-24 md:py-32">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">Nossas Conquistas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {achievements.map((item, idx) => (
                <div key={idx} className="group">
                  <div className="flex gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <item.icon className="w-8 h-8 text-foreground group-hover:text-muted-foreground transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">Benefícios para Átomos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-foreground flex-shrink-0 mt-1" />
                  <p className="text-lg text-muted-foreground">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Statement */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Nosso Impacto</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Desde nossa fundação, a Infinity Corporation transformou Átomos de uma civilização fragmentada em uma sociedade unificada e tecnologicamente avançada. Cada sistema que construímos, cada inovação que criamos e cada protocolo que estabelecemos serve a um propósito singular: o avanço e proteção de toda a vida em nosso planeta.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Nosso compromisso vai além da mera tecnologia. Acreditamos na integração harmoniosa do potencial humano com inteligência artificial, na otimização de recursos para máximo benefício e no estabelecimento de sistemas que garantem estabilidade e progresso para gerações vindouras.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Através da Infinity Corporation, Átomos alcançou o que muitos pensavam ser impossível: uma civilização perfeitamente coordenada onde inovação, segurança e prosperidade coexistem em equilíbrio elegante.
              </p>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">Pelos Números</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: '2,3B', label: 'Funcionários Mundialmente' },
                { number: '95%', label: 'Infraestrutura Automatizada' },
                { number: '40+', label: 'Anos de Ganho de Expectativa de Vida' },
                { number: '100%', label: 'Cobertura de Energia Renovável' },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-5xl font-bold mb-2">{stat.number}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
