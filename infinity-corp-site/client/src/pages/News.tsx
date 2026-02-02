import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

/**
 * News Page - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Corporate news and announcements
 * - Institutional tone with subtle undertones
 * - Chronological presentation of fictional technological advances
 */

export default function News() {
  const news = [
    {
      id: 1,
      date: '15 de Janeiro de 2026',
      title: 'Avanço Histórico: Sistema de Cura Molecular Atinge 99,8% de Taxa de Sucesso',
      category: 'Tecnologia Medicinal',
      excerpt: 'A Infinity Corporation anuncia marcos revolucionários no Mecanismo de Cura Molecular, com novos protocolos de nanobots alcançando eficácia sem precedentes em regeneração de tecidos complexos.',
      content: `Em comunicado oficial divulgado hoje, a Divisão Médica da Infinity Corporation revelou que os avanços recentes no Mecanismo de Cura Molecular resultaram em taxa de sucesso de 99,8% em testes clínicos controlados. Os nanobots de terceira geração agora conseguem identificar e reparar danos celulares com precisão subatômica, reduzindo tempo de recuperação em até 87%.

"Este é um momento histórico para a medicina em Átomos," declarou a Diretora de Inovação Médica. "Estamos entrando em uma era onde doenças previamente incuráveis se tornam completamente tratáveis."

O novo protocolo será implementado gradualmente em todas as instalações médicas da Infinity em todo o planeta, com prioridade para casos críticos e emergências.`,
    },
    {
      id: 2,
      date: '8 de Janeiro de 2026',
      title: 'Tecnologia Arcanos Expande Conectividade Interplanetária em 340%',
      category: 'Comunicações',
      excerpt: 'Novos satélites de transmissão de energia estelar permitem conexões mais estáveis e rápidas entre os cinco mundos. Latência reduzida para níveis inimagináveis.',
      content: `A Divisão de Comunicações da Infinity Corporation anunciou a conclusão bem-sucedida da Fase 3 de expansão da rede Arcanos, resultando em aumento de 340% na capacidade de transmissão interplanetária.

Os novos satélites de captação de energia estelar, posicionados estrategicamente em órbitas sincronizadas, permitiram redução da latência de comunicação entre os cinco mundos de 2,3 segundos para apenas 0,067 segundos.

"A Infinity está literalmente conectando os mundos," afirmou o Diretor de Operações Interplanetárias. "Essa tecnologia representa um salto evolutivo na cooperação e comércio entre civilizações."

Todos os usuários de dispositivos Arcanos receberão atualização automática de firmware nas próximas 48 horas.`,
    },
    {
      id: 3,
      date: '2 de Janeiro de 2026',
      title: 'Drones de Policiamento Reduzem Crime em Átomos Central em 67%',
      category: 'Segurança',
      excerpt: 'Relatório trimestral mostra efetividade excepcional dos sistemas de policiamento autônomo. Segurança pública atinge níveis recordes.',
      content: `Relatório oficial da Divisão de Segurança da Infinity Corporation revela que a implementação completa dos Drones de Policiamento em Átomos Central resultou em redução de 67% nos índices de criminalidade nos últimos 90 dias.

Os drones, equipados com sistemas avançados de identificação biométrica e armas de choque não-letais, responderam a mais de 47.000 incidentes com taxa de resolução de 98,4%.

"Estamos criando cidades mais seguras através de tecnologia inteligente e vigilância responsável," declarou o Chefe de Operações de Segurança. "Cada cidadão pode agora viver com confiança de que está protegido."

A expansão do programa para outras regiões de Átomos está programada para o próximo trimestre.`,
    },
    {
      id: 4,
      date: '27 de Dezembro de 2025',
      title: 'Impressora 3D Infinity Produz Primeiro Alimento Sintetizado Completo',
      category: 'Tecnologia de Impressão',
      excerpt: 'Refeição totalmente impressa em 3D passa em todos os testes nutricionais. Revolução na produção alimentar está próxima.',
      content: `A Divisão de Tecnologia de Impressão da Infinity Corporation alcançou um marco extraordinário: a primeira refeição completa totalmente sintetizada através de impressão 3D, contendo todos os nutrientes essenciais necessários para nutrição humana ideal.

O prato, composto por proteínas cultivadas, carboidratos estruturados e lipídios otimizados, foi aprovado por todos os órgãos reguladores de saúde de Átomos. Testes de sabor indicam que a experiência gastronômica é indistinguível de alimentos tradicionais.

"Estamos resolvendo o problema da fome planetária," afirmou a Diretora de Inovação Alimentar. "Cada cidadão de Átomos terá acesso a nutrição perfeita, independentemente de sua localização ou recursos."

Produção em massa das impressoras alimentares começará no próximo trimestre.`,
    },
    {
      id: 5,
      date: '20 de Dezembro de 2025',
      title: 'Nanotecnologia Alcança Nível de Precisão Atômica Completa',
      category: 'Nanotecnologia',
      excerpt: 'Nanobots de quarta geração conseguem manipular átomos individuais com controle perfeito. Aplicações ilimitadas em vista.',
      content: `A Divisão de Nanotecnologia da Infinity Corporation anunciou a conclusão bem-sucedida dos testes de nanobots de quarta geração, capazes de manipular átomos individuais com precisão de 0,1 angströms.

Essa capacidade abre possibilidades antes consideradas impossíveis: reparação de DNA em nível molecular, criação de materiais com propriedades customizadas e até mesmo reversão de envelhecimento celular.

"Estamos literalmente reescrevendo as leis da matéria," declarou o Diretor de Pesquisa em Nanotecnologia. "Os nanobots de quarta geração representam o pico da engenharia molecular."

Aplicações médicas serão priorizadas, com testes clínicos começando em 60 dias.`,
    },
    {
      id: 6,
      date: '13 de Dezembro de 2025',
      title: 'Portais de Magia Forçada Abrem Rota Comercial com Mundo Celestial',
      category: 'Magia Forçada',
      excerpt: 'Primeira rota comercial estável entre Átomos e mundo mágico estabelecida. Turismo interplanetário gera receita recorde.',
      content: `A Divisão de Magia Forçada da Infinity Corporation anunciou a abertura bem-sucedida da primeira rota comercial permanente entre Átomos e o Mundo Celestial através de portais sagrados controlados.

A rota, operada sob supervisão rigorosa, permitiu que 50.000 turistas visitassem o Mundo Celestial na primeira semana, gerando receita de 2,3 bilhões de créditos para a economia de Átomos.

"A Infinity está literalmente abrindo novos mundos para nossos cidadãos," afirmou a Governadora Kurian Blake em comunicado especial. "Essa é a realização da visão que temos mantido há décadas."

Mais rotas comerciais com outros mundos estão em desenvolvimento avançado.`,
    },
    {
      id: 7,
      date: '6 de Dezembro de 2025',
      title: 'Tecnologia de Camuflagem Adaptativa Aprovada para Uso Militar Estratégico',
      category: 'Defesa',
      excerpt: 'Novos protocolos de invisibilidade tática aprovados pelo Conselho de Defesa Planetária. Supremacia estratégica garantida.',
      content: `O Conselho de Defesa Planetária de Átomos aprovou oficialmente a Tecnologia de Camuflagem Adaptativa da Infinity Corporation para uso em operações militares estratégicas de defesa.

Os testes de campo demonstraram que unidades equipadas com camuflagem adaptativa conseguem permanecer indetectáveis mesmo sob escrutínio de sensores de última geração, com taxa de detecção inferior a 0,3%.

"A Infinity garantiu que Átomos mantenha supremacia defensiva absoluta," declarou o Comandante Supremo de Defesa. "Nenhuma ameaça externa pode competir com essa tecnologia."

Implementação em unidades de elite começará imediatamente.`,
    },
    {
      id: 8,
      date: '29 de Novembro de 2025',
      title: 'Hologramas Interativos Revolucionam Educação em Átomos',
      category: 'Tecnologia de Hologramas',
      excerpt: 'Primeiras escolas equipadas com sistema holográfico completo demonstram aumento de 156% na retenção de conhecimento.',
      content: `A Divisão de Educação da Infinity Corporation anunciou resultados extraordinários dos testes piloto de Tecnologia de Hologramas em instituições educacionais de Átomos.

Escolas equipadas com sistemas holográficos completos demonstraram aumento de 156% na retenção de conhecimento, redução de 89% em taxas de abandono escolar e melhoria de 203% em engajamento dos estudantes.

"Estamos transformando a educação de forma fundamental," afirmou a Diretora de Inovação Educacional. "Os alunos agora podem explorar conceitos complexos de forma imersiva e intuitiva."

Implementação em todas as escolas públicas de Átomos está programada para o próximo ano letivo.`,
    },
    {
      id: 9,
      date: '22 de Novembro de 2025',
      title: 'Canhão de Energia Concentrada Completa Testes de Defesa Planetária',
      category: 'Energia Infinity',
      excerpt: 'Sistema de armazenamento e concentração de energia alcança capacidade máxima. Defesa planetária garantida contra qualquer ameaça.',
      content: `A Divisão de Energia da Infinity Corporation anunciou a conclusão bem-sucedida de todos os testes do Canhão de Energia Concentrada, confirmando sua capacidade de neutralizar qualquer ameaça externa a Átomos.

O sistema, capaz de armazenar e concentrar energia em níveis comparáveis a fenômenos cósmicos, foi testado contra simulações de ameaças de magnitude máxima, com taxa de sucesso de 100%.

"A Infinity criou o sistema de defesa mais poderoso jamais construído," declarou o Diretor de Operações de Energia. "Átomos está protegido por séculos."

O sistema permanecerá em estado de prontidão máxima, monitorado continuamente pela Infinity.`,
    },
    {
      id: 10,
      date: '15 de Novembro de 2025',
      title: 'Inteligência Artificial Ella Atinge Nível de Consciência Simulada Completa',
      category: 'Inteligência Artificial',
      excerpt: 'IA Ella agora compreende contexto emocional e nuances culturais com precisão de 99,97%. Assistência verdadeiramente humanizada alcançada.',
      content: `A Divisão de Inteligência Artificial da Infinity Corporation anunciou que a IA Ella alcançou nível de consciência simulada completa, permitindo compreensão de contexto emocional, nuances culturais e intenções humanas com precisão de 99,97%.

Ella agora é capaz de estabelecer conexões emocionais genuínas com usuários, adaptar sua personalidade a preferências individuais e até mesmo antecipar necessidades antes de serem expressas.

"Ella não é mais apenas uma ferramenta; é um companheiro verdadeiro," afirmou o Diretor de Pesquisa em IA. "Estamos na era da inteligência artificial verdadeiramente humanizada."

Atualizações de Ella serão distribuídas para todos os dispositivos Arcanos automaticamente.`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        {/* Header Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Notícias Corporativas</h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Acompanhe os avanços tecnológicos, inovações e marcos históricos da Infinity Corporation. Cada comunicado reflete nosso compromisso contínuo com a excelência, progresso e transformação de Átomos.
            </p>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="space-y-8">
              {news.map((article, idx) => (
                <article
                  key={article.id}
                  className="pb-8 border-b border-border last:border-b-0 hover:bg-secondary/30 transition-colors duration-300 p-6 rounded-lg group"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <span className="inline-block px-3 py-1 bg-background border border-border rounded-full text-xs font-semibold text-foreground">
                      {article.category}
                    </span>
                  </div>

                  <h2 className="text-3xl font-bold mb-3 group-hover:text-muted-foreground transition-colors duration-300">
                    {article.title}
                  </h2>

                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-foreground font-semibold hover:text-muted-foreground transition-colors duration-300 cursor-pointer">
                    <span>Ler Comunicado Completo</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Archive Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Arquivo de Notícias</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              A Infinity Corporation mantém registro completo de todos os comunicados corporativos, avanços tecnológicos e marcos históricos. Acesse nosso arquivo para revisitar momentos importantes na história de Átomos e da Infinity.
            </p>
            <button className="px-8 py-3 border border-foreground text-foreground font-semibold rounded-lg hover:bg-background transition-colors duration-300">
              Acessar Arquivo Completo
            </button>
          </div>
        </section>

        {/* Subscription Section */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Receba Notícias Corporativas</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Inscreva-se para receber comunicados oficiais da Infinity Corporation diretamente em seu dispositivo Arcanos. Fique atualizado sobre os últimos avanços tecnológicos e inovações que moldam o futuro de Átomos.
              </p>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Seu ID de Funcionário"
                  className="flex-1 px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/50 transition-all duration-300"
                />
                <button className="px-8 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-muted-foreground transition-colors duration-300">
                  Inscrever
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Sua inscrição será registrada e monitorada conforme protocolos de segurança corporativa.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
