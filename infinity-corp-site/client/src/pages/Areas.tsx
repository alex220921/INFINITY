import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Zap, Pill, Brain, Cpu, Shield } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Areas Page - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Five core divisions presented with institutional clarity
 * - Emphasis on technological advancement and control
 * - Professional, formal language
 */

export default function Areas() {
  const divisions = [
    {
      icon: Zap,
      title: 'Divisão de Energia',
      description: 'Sistemas avançados de geração e distribuição de energia',
      details: [
        'Infraestrutura de energia renovável',
        'Gestão da rede de energia planetária',
        'Otimização de eficiência energética',
        'Sistemas de backup de emergência',
        'Gestão sustentável de recursos',
      ],
    },
    {
      icon: Pill,
      title: 'Divisão Médica',
      description: 'Tecnologias revolucionárias de saúde e extensão de vida',
      details: [
        'Sistemas de diagnóstico avançados',
        'Protocolos de otimização genética',
        'Pesquisa e desenvolvimento de longevidade',
        'Acesso universal a cuidados de saúde',
        'Programas de medicina preventiva',
      ],
    },
    {
      icon: Brain,
      title: 'Divisão de Inteligência Artificial',
      description: 'Sistemas de IA de ponta e computação cognitiva',
      details: [
        'Desenvolvimento de redes neurais',
        'Sistemas de análise preditiva',
        'Tomada de decisão autônoma',
        'Otimização de aprendizado de máquina',
        'Ética e governança de IA',
      ],
    },
    {
      icon: Cpu,
      title: 'Divisão de Robótica',
      description: 'Sistemas autônomos e engenharia robótica',
      details: [
        'Automação industrial',
        'Robôs para ambientes perigosos',
        'Manufatura de precisão',
        'Sistemas de manutenção de infraestrutura',
        'Unidades de assistência humanoides',
      ],
    },
    {
      icon: Shield,
      title: 'Divisão de Infraestrutura e Segurança',
      description: 'Sistemas planetários e protocolos de segurança',
      details: [
        'Redes de transporte',
        'Infraestrutura de comunicação',
        'Sistemas de cibersegurança',
        'Prevenção de desastres',
        'Monitoramento e segurança populacional',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        {/* Header Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Áreas de Operação</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              A Infinity Corporation opera em cinco domínios tecnológicos críticos, cada um essencial para o avanço e segurança de Átomos.
            </p>
          </div>
        </section>

        {/* Divisions Overview */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="space-y-16">
              {divisions.map((division, idx) => (
                <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-start gap-4 mb-6">
                      <division.icon className="w-10 h-10 text-foreground flex-shrink-0 mt-1" />
                      <div>
                        <h2 className="text-4xl font-bold mb-2">{division.title}</h2>
                        <p className="text-lg text-muted-foreground">{division.description}</p>
                      </div>
                    </div>

                    <div className="mt-8">
                      <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Funções Principais</h3>
                      <ul className="space-y-3">
                        {division.details.map((detail, detailIdx) => (
                          <li key={detailIdx} className="flex gap-3 items-start">
                            <span className="w-1.5 h-1.5 bg-foreground rounded-full mt-2 flex-shrink-0"></span>
                            <span className="text-muted-foreground">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={`h-64 bg-gradient-to-br from-secondary to-background rounded-lg border border-border flex items-center justify-center ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <division.icon className="w-24 h-24 text-foreground/20" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integration Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Excelência Integrada</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              Enquanto cada divisão opera com expertise especializada, funcionam como um todo unificado. Nossa Divisão de Energia alimenta as instalações avançadas da Divisão Médica. Nossa Divisão de IA otimiza todas as operações. Nossa Divisão de Robótica executa tarefas críticas de infraestrutura. E nossa Divisão de Segurança garante a integridade de todos os sistemas.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Esta abordagem interconectada garante que cada inovação em uma divisão amplifique as capacidades de todas as outras, criando um efeito sinérgico que impulsiona avanço sem precedentes em todos os setores da civilização Atomosiana.
            </p>
          </div>
        </section>

        {/* Coordination Section */}
        <section className="py-24 md:py-32">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">Operações Coordenadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Monitoramento em Tempo Real</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Todas as divisões são monitoradas continuamente através de nossos sistemas de coordenação central. Cada processo é rastreado, cada métrica analisada e cada resultado otimizado para máxima eficiência e segurança.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Análise Preditiva</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Nossos sistemas de IA predizem problemas potenciais antes de ocorrerem, permitindo-nos manter continuidade operacional perfeita. Prevenção é sempre superior a reação.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Sistemas Adaptativos</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Cada divisão se adapta em tempo real às condições mutáveis. Nossos sistemas aprendem, evoluem e otimizam continuamente, garantindo que Átomos permaneça na vanguarda do avanço tecnológico.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Propósito Unificado</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Cada divisão, cada sistema e cada funcionário trabalha em direção a um objetivo singular: o avanço e proteção de toda a vida em Átomos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Junte-se à Nossa Missão</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                A Infinity Corporation está sempre buscando indivíduos talentosos que compartilham nossa visão de progresso coordenado e excelência tecnológica. Se você é apaixonado por avançar a civilização e contribuir para um futuro unificado, queremos ouvi-lo.
              </p>
              <Link href="/employee" className="inline-flex items-center justify-center px-8 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-muted-foreground transition-colors duration-300">
                Portal de Funcionários
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
