import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Quote } from 'lucide-react';

/**
 * History Page - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Institutional narrative of founder
 * - Inspirational yet formal tone
 * - No explicit mystery, but subtle undertones of control
 */

export default function History() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        {/* Header Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Nossa Fundadora</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              A visão que construiu uma civilização
            </p>
          </div>
        </section>

        {/* Founder Story */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="max-w-4xl">
              {/* Introduction */}
              <div className="mb-16">
                <h2 className="text-5xl font-bold mb-8">Kurian Blake</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Nos primeiros dias de Átomos, quando a civilização era fragmentada e os recursos estavam espalhados entre facções concorrentes, uma visionária viu o que outros não podiam: a possibilidade de progresso unificado através de inovação coordenada.
                </p>
              </div>

              {/* Early Vision */}
              <div className="mb-16 p-8 bg-secondary rounded-lg">
                <Quote className="w-8 h-8 text-foreground mb-4" />
                <p className="text-xl text-foreground italic mb-4">
                  "Uma civilização sem ordem é uma civilização sem futuro. Devemos construir sistemas que elevem todos, protejam todos e avancem todos—juntos."
                </p>
                <p className="text-sm text-muted-foreground">— Kurian Blake, 2087</p>
              </div>

              {/* The Journey */}
              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-bold mb-4">A Fundação</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Kurian Blake começou seu trabalho nos centros de pesquisa tecnológica de Átomos central, onde rapidamente se destacou através de avanços revolucionários em inteligência artificial e integração de sistemas. Reconhecendo que a fragmentação era a raiz da instabilidade planetária, Blake propôs uma visão sem precedentes: uma corporação unificada que coordenaria todo avanço tecnológico crítico.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">Construindo a Infraestrutura</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Em 2089, a Infinity Corporation foi formalmente estabelecida com Blake como sua diretora fundadora. Os primeiros anos foram marcados por expansão rápida e integração de sistemas tecnológicos existentes. O gênio de Blake não estava em criar novas tecnologias, mas em reconhecer como harmonizá-las em um todo coeso. Em uma década, a Infinity Corporation havia se tornado a força coordenadora central da civilização Atomosiana.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">A Grande Unificação</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Por 2105, a visão de Blake havia transformado Átomos completamente. A "Grande Unificação" marcou o momento em que todos os sistemas principais—energia, comunicação, transporte, saúde e governança—entraram em gestão coordenada. A filosofia de Blake era simples mas profunda: coordenação perfeita leva a progresso perfeito.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">Legado de Excelência</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Hoje, a visão de Kurian Blake continua guiando a Infinity Corporation. Embora Blake tenha se afastado das operações diárias em 2150, seus princípios permanecem embutidos em cada sistema, cada protocolo e cada decisão tomada pela corporação. O símbolo do Infinito—representando progresso infinito e vigilância eterna—permanece como testemunho da crença de Blake de que a civilização requer tanto inovação quanto controle.
                  </p>
                </div>
              </div>

              {/* Philosophy */}
              <div className="mt-16 p-8 border border-border rounded-lg">
                <h3 className="text-2xl font-bold mb-6">Filosofia Central</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold mb-2">Progresso Através da Ordem</h4>
                    <p className="text-muted-foreground">
                      Blake acreditava que o verdadeiro avanço requer coordenação sistemática. O caos leva à estagnação; a ordem leva à inovação.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Visão Unificada</h4>
                    <p className="text-muted-foreground">
                      Em vez de interesses concorrentes, Blake envisioned um esforço coordenado singular em direção à prosperidade e segurança planetária.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Vigilância Eterna</h4>
                    <p className="text-muted-foreground">
                      O símbolo do Infinito representa tanto o progresso infinito quanto a necessidade de monitoramento constante para garantir que os sistemas permaneçam otimizados.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Autoridade Benevolente</h4>
                    <p className="text-muted-foreground">
                      Blake acreditava que autoridade centralizada e iluminada—guiada por dados e razão—serve a humanidade melhor que o caos fragmentado.
                    </p>
                  </div>
                </div>
              </div>

              {/* Impact */}
              <div className="mt-16">
                <h3 className="text-2xl font-bold mb-6">Impacto na Civilização</h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Sob a liderança e visão de Blake, Átomos se transformou de uma civilização fragmentada e lutadora em a sociedade mais avançada e harmoniosa da história conhecida. A expectativa de vida aumentou em 40 anos, a pobreza foi virtualmente eliminada e o avanço tecnológico acelerou exponencialmente.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Hoje, a Infinity Corporation continua o trabalho de Blake, garantindo que cada cidadão de Átomos se beneficie de progresso coordenado, tecnologia avançada e a segurança que vem de viver dentro de um sistema perfeitamente otimizado.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">Linha do Tempo</h2>
            <div className="space-y-8">
              {[
                { year: '2087', event: 'Kurian Blake inicia pesquisa em IA e integração de sistemas' },
                { year: '2089', event: 'Infinity Corporation é oficialmente fundada' },
                { year: '2095', event: 'Primeira integração de sistemas principais concluída' },
                { year: '2105', event: 'A Grande Unificação—todos os sistemas principais coordenados' },
                { year: '2130', event: 'Infinity Corporation expande para todos os setores da sociedade Atomosiana' },
                { year: '2150', event: 'Kurian Blake faz transição para papel consultivo' },
                { year: '2200+', event: 'Infinity Corporation continua como força guia de Átomos' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-24">
                    <p className="font-bold text-lg">{item.year}</p>
                  </div>
                  <div className="flex-1 pb-8 border-b border-border">
                    <p className="text-lg text-muted-foreground">{item.event}</p>
                  </div>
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
