import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * Technologies Page - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Comprehensive showcase of all Infinity technologies
 * - Institutional and professional tone
 * - Organized presentation of 18 core technologies
 */

export default function Technologies() {
  const technologies = [
    {
      title: 'Nanotecnologia',
      description: `A nanotecnologia desenvolvida pela Infinity representa um feito notável da ciência e engenharia, consolidando a empresa como líder universal em inovação. A base dessa tecnologia são os nanobots, minúsculos robôs inteligentes programados com algoritmos avançados que lhes permitem interagir com moléculas e células, manipulando sua estrutura e comportamento de forma controlada.

Na medicina, os nanobots realizam diagnósticos precisos, liberam medicamentos diretamente nas células afetadas e executam cirurgias minimamente invasivas, regenerando tecidos e órgãos danificados. Na indústria, possibilitam a criação de materiais ultraleves, super resistentes e autossustentáveis, aplicados em construções, veículos e estruturas espaciais. No setor de eletrônicos, permitiram a criação de dispositivos cada vez menores e mais poderosos, com capacidades de processamento nunca antes vistas.

A nanotecnologia também é aplicada em segurança e defesa, criando dispositivos de camuflagem que garantem supremacia tática. Embora revolucionária, a Infinity enfrenta desafios éticos relacionados à privacidade, segurança de dados e controle adequado dos nanobots, mantendo compromisso com o uso responsável dessa tecnologia transformadora.`,
    },
    {
      title: 'Tecnologia Medicinal',
      description: `A tecnologia medicinal futurística da Infinity é uma revolução no campo da saúde, baseada em conceitos avançados de nanotecnologia e inteligência artificial. O coração dessa inovação são nanobots programados para operar a nível celular e molecular, realizando tarefas específicas como diagnóstico de doenças, liberação controlada de medicamentos e reparo de tecidos danificados.

Essa tecnologia permite diagnósticos extremamente precisos e instantâneos, detectando anomalias em fases iniciais e possibilitando intervenções antes dos sintomas aparecerem. A liberação controlada de medicamentos garante doses exatas no local necessário, eliminando efeitos colaterais indesejados. A inteligência artificial analisa dados complexos, possibilitando diagnósticos mais precisos e identificação de padrões de doenças antes não detectados.

A regeneração de tecidos danificados é acelerada pela estimulação do crescimento de células saudáveis. Além disso, técnicas de edição genética assistida por nanobots permitem correções genéticas direcionadas e eliminação de mutações responsáveis por doenças hereditárias. A Infinity trabalha com ética e responsabilidade, garantindo que a privacidade e segurança dos pacientes sejam preservadas.`,
    },
    {
      title: 'Inteligência Artificial - Ella',
      description: `A inteligência artificial "Ella" é uma avançada IA projetada para aprimorar a experiência dos usuários em diversas áreas. Com uma combinação única de aprendizado de máquina e processamento de linguagem natural, Ella interage de forma natural com as pessoas, entendendo suas necessidades e fornecendo respostas precisas e personalizadas.

Seu sistema altamente adaptável permite utilização em várias plataformas, desde assistentes virtuais em dispositivos móveis e computadores até chatbots em sites e aplicativos. Ella auxilia em tarefas cotidianas, fornece informações atualizadas, realiza pesquisas complexas e aprende com cada interação para oferecer serviço ainda mais personalizado.

A segurança e privacidade são primordiais, garantindo que todas as informações dos usuários sejam protegidas e utilizadas apenas para melhorar a experiência. Constantemente atualizada para se manter na vanguarda das últimas tecnologias, Ella possui personalidade amigável e prestativa, tornando a vida dos usuários mais fácil e conveniente em um mundo cada vez mais digital e interconectado.`,
    },
    {
      title: 'Geotecnologia',
      description: `A geotecnologia é uma tecnologia futurística de ponta criada pela Infinity para revolucionar a identificação e mapeamento de locais não explorados. Por meio de avançados sistemas de sensoriamento e análise geoespacial, permite coleta precisa e em tempo real de dados sobre diferentes áreas do planeta Átomos e de outros planetas.

Utilizando satélites, drones e sensores remotos, a geotecnologia capacita usuários a explorarem regiões de difícil acesso, como florestas densas, montanhas e áreas inexploradas. Essa capacidade é fundamental para monitoramento ambiental, gestão de recursos naturais, planejamento urbano, cartografia precisa e navegação avançada.

Pesquisadores e gestores têm acesso a informações detalhadas sobre os planetas, permitindo melhor compreensão dos ecossistemas e impactos das atividades humanas no meio ambiente. A tecnologia é aplicada em estudos científicos, pesquisas arqueológicas e exploração espacial, contribuindo para sustentabilidade, preservação da natureza e desenvolvimento de projetos futuros.`,
    },
    {
      title: 'Tecnologia de Impressão',
      description: `A tecnologia de impressão da Infinity é uma inovação que abrange impressão de objetos e alimentos com precisão e eficiência. Essa impressora 3D avançada revoluciona a manufatura, permitindo criação rápida e precisa de equipamentos industriais complexos e alimentos personalizados.

No setor industrial, utiliza materiais de alta resistência para fabricar peças sob medida e componentes precisos para diversos setores, otimizando processos e oferecendo soluções personalizadas. Na área alimentícia, permite combinação de ingredientes selecionados para criar refeições saborosas e artísticas, atendendo a gostos e necessidades específicas.

A tecnologia abre portas para aplicações criativas em design de moda, arquitetura e medicina, oferecendo amplo espectro de possibilidades. Representa compromisso contínuo da Infinity em avançar a manufatura, alimentar a criatividade e inovação em todas as áreas, capacitando pessoas e indústrias a darem vida a suas ideias e sonhos.`,
    },
    {
      title: 'Tecnologia Arcanos',
      description: `A tecnologia Arcanos revoluciona a comunicação interplanetária. O aparelho Arcano, com tamanho de uma carta de tarô e design elegante e futurístico, é alimentado por energia solar captada por painéis fotovoltaicos e pela energia das estrelas através de processo avançado de captação e conversão energética.

Seu grande destaque é a assistência virtual Ella, inteligência artificial avançada e empática com personalidade cativante que se adapta ao usuário, estabelecendo relação de amizade e confiança. Ella compreende diversas línguas e dialetos, facilitando comunicação entre diferentes civilizações espalhadas pelo universo.

O Arcano proporciona funcionalidades notáveis: sistema de geolocalização cósmica identifica locais desconhecidos e desvenda mistérios no cosmos; é instrumento vital para ligações interestelares, permitindo conexão em tempo real entre civilizações; tradutor em tempo real conecta-se com fones Infinity, permitindo ouvir tradução instantânea de usuários de qualquer planeta. Seu design ergonômico e intuitivo torna o manuseio extremamente fácil, reafirmando compromisso da Infinity com soluções que transcendem fronteiras.`,
    },
    {
      title: 'Tecnologia Criogênica',
      description: `A tecnologia criogênica desenvolvida pela Infinity é uma inovação revolucionária no campo da preservação da vida e exploração espacial. Com técnicas avançadas de congelamento, permite suspensão da atividade biológica em organismos vivos, preservando-os em estado de animação suspensa.

Tem aplicações diversas, desde prolongamento da vida de pacientes com doenças incuráveis até viagem interplanetária de longa duração. Astronautas e colonizadores podem ser colocados em estado criogênico durante jornadas espaciais, reduzindo consumo de recursos e degradação física, possibilitando exploração de distâncias interestelares inalcançáveis de outra forma.

Os avanços permitiram preservação de material genético e espécimes raros, contribuindo para conservação de biodiversidade em mundos distantes ou no planeta Átomos. A tecnologia também é empregada no tratamento de ferimentos graves, permitindo estabilização do paciente até disponibilidade de tratamentos mais complexos. Embora revolucionária, enfrenta desafios éticos sobre vida, morte e intervenção humana na natureza, com a Infinity comprometida em avançar de forma responsável e ética.`,
    },
    {
      title: 'Tecnologia de Magia Forçada',
      description: `A tecnologia de magia forçada criada pela Infinity é uma das maiores façanhas no campo da exploração de mundos mágicos e fantásticos. Essa inovação revolucionária permite manipulação de objetos e artefatos mágicos mesmo em ambientes onde a magia naturalmente não existe, como no mundo de Átomos.

O cerne dessa tecnologia está na compreensão dos princípios mágicos e sua tradução para comandos e códigos algorítmicos complexos. Por meio de avançados dispositivos e interfaces especiais, a Infinity conseguiu criar meio de interação com energia mágica presente em objetos e locais sagrados.

Um exemplo notável é a capacidade de ativar e controlar portais sagrados, normalmente acessíveis apenas em mundos com magia. Com essa tecnologia, exploradores e aventureiros podem atravessar portais e descobrir novos mundos repletos de mistérios, visitando pessoas de outros planetas sempre que necessário. Criada pela governadora de Átomos Kurian Blake, foi desenvolvida com intenção de ligar portais dos cinco mundos a qualquer momento para gerar lucros através de turismo planetário. Embora inovadora, levanta questionamentos éticos sobre interferência no equilíbrio natural do universo, com a Infinity comprometida em pesquisa responsável.`,
    },
    {
      title: 'Drone de Policiamento',
      description: `Os drones futuristas de policiamento criados pela Infinity são uma evolução no campo da segurança pública. Equipados com armas de choque, oferecem abordagem não-letal para combate ao crime, garantindo proteção dos cidadãos sem causar ferimentos graves.

Sua armadura de aço nirico, um dos materiais mais fortes do planeta, confere resistência excepcional, tornando-os altamente resilientes em missões de alto risco. Possuem sistemas avançados de identificação de biometria facial, permitindo rápida identificação de suspeitos e criminosos, facilitando trabalho das forças de segurança e agilizando resposta a incidentes.

A combinação de tecnologia de ponta, armadura resistente e uso de armas não-letais torna os drones uma solução eficiente e ética para segurança pública. Prometem redefinir a maneira como a aplicação da lei é realizada, garantindo proteção dos cidadãos e contribuindo para ambiente mais seguro e pacífico. É essencial que o uso seja devidamente regulamentado com diretrizes éticas para evitar abusos e garantir proteção dos direitos individuais.`,
    },
    {
      title: 'Tecnologia de Suprimentos',
      description: `A tecnologia de suprimentos da Infinity é uma revolução no fornecimento de recursos em situações de emergência e guerra. Com inteligência artificial avançada, esse sistema está sempre alerta para responder às necessidades dos cidadãos em qualquer parte do mundo.

Quando alguém necessita de suprimentos ou mantimentos, basta acionar o mecanismo e em poucos minutos um dos drones da Infinity é enviado, carregando cápsula contendo variedade de itens essenciais. Essas cápsulas são projetadas para suportar condições extremas, garantindo chegada segura dos materiais.

Para enfrentar o frio, a cápsula contém cobertores térmicos, roupas isolantes e aquecedores portáteis. Em situações de calor intenso, são providenciados protetores solares, ventiladores portáteis e garrafas de água gelada. Quanto à comida, possui refeições prontas, alimentos enlatados, barras energéticas e suprimentos não perecíveis. Inclui também equipamentos de purificação de água, lanternas, medicamentos básicos e kits de primeiros socorros. A cápsula é fácil de acessar e usar, com instruções claras. Representa verdadeira salvação em momentos de crises, permitindo acesso imediato aos recursos vitais para sobrevivência.`,
    },
    {
      title: 'Mecanismo de Cura Molecular',
      description: `O mecanismo de cura molecular desenvolvido pela Infinity representa avanço extraordinário na área da medicina. Essa inovadora tecnologia utiliza nanobots programados para identificar e reparar danos em células e tecidos do corpo humano, proporcionando poderoso recurso de regeneração e cura.

Os nanobots são projetados com precisão para atuar de forma autônoma, percorrendo o corpo em busca de áreas afetadas por doenças, lesões ou envelhecimento celular. Quando localizam área problemática, ativam mecanismos de reparo e regeneração, corrigindo imperfeições e restaurando saúde das células danificadas.

Essa abordagem revolucionária permite cura em nível molecular, promovendo recuperação mais rápida e eficiente que qualquer método médico convencional. É altamente personalizável, adaptando-se a cada indivíduo e suas necessidades específicas. Através de análises genéticas e diagnósticos precisos, os nanobots podem ser programados para direcionar ações de cura para problemas específicos, tornando tratamento ainda mais eficaz. Tem potencial de prolongar vida humana, permitindo desfrutar de saúde plena por muito mais tempo. A Infinity continua investindo em pesquisa para aprimorar essa tecnologia revolucionária.`,
    },
    {
      title: 'Tecnologia de Camuflagem Adaptativa',
      description: `A tecnologia de camuflagem adaptativa é uma maravilha da engenharia desenvolvida pela Infinity. Essa inovadora tecnologia permite que objetos e até mesmo seres vivos se tornem praticamente invisíveis, fundindo-se perfeitamente ao ambiente ao redor.

Utilizando combinação avançada de materiais e nanotecnologia, a camuflagem adaptativa é capaz de captar e replicar cores, padrões e texturas presentes no entorno, tornando qualquer objeto ou pessoa praticamente indetectável aos olhos de observadores.

Imagine um soldado equipado com camuflagem adaptativa se camuflando de forma impecável em floresta densa, tornando-se parte invisível do ambiente e movendo-se sem ser notado. Ou equipe de exploradores que, graças a essa tecnologia, pode se embrenhar em territórios hostis sem ser detectada por animais selvagens ou perigos.

Oferece vantagens estratégicas em cenários militares ou de exploração, com aplicações surpreendentes em segurança e espionagem. Um agente secreto pode se misturar à multidão sem ser percebido, ou objeto de valor extremo pode ser protegido, garantindo segurança em ambientes perigosos. A Infinity continua aprimorando e expandindo possibilidades dessa tecnologia revolucionária.`,
    },
    {
      title: 'Tecnologia de Hologramas',
      description: `A tecnologia de hologramas desenvolvida pela Infinity é um salto para o futuro da comunicação e entretenimento. Com essa incrível inovação, permite interação com projeções tridimensionais de pessoas e objetos em tempo real, como se estivessem realmente presentes.

Os hologramas criados são de qualidade impressionante, com detalhes nítidos e cores vibrantes, tornando experiência quase indistinguível da realidade. Permite criação de hologramas em grande escala, permitindo que shows, eventos e apresentações ganhem dimensão totalmente nova.

Artistas podem se apresentar em hologramas para públicos em todo o mundo, tornando possível conexão mais íntima e pessoal com fãs. Palestrantes podem dar conferências de forma holográfica, transmitindo mensagem com presença cativante.

Na medicina, permite que especialistas realizem cirurgias e intervenções remotamente, guiando equipe cirúrgica em tempo real através de hologramas precisos e detalhados. Na educação, hologramas interativos proporcionam experiências de aprendizado envolventes e imersivas, levando alunos a explorarem mundos e conceitos de forma completamente nova. É resultado de anos de pesquisa, combinando avanços em ótica, processamento de imagem e inteligência artificial.`,
    },
    {
      title: 'Tecnologia Infinity - Energia Concentrada',
      description: `A Tecnologia Infinity é uma maravilha da engenharia que consiste em sistema avançado de armazenamento de energia, capaz de concentrar quantidade gigantesca de poder em único ponto. Um dos exemplos mais impressionantes é o Canhão de Energia Concentrada, imponente arma capaz de liberar raio de energia de proporções incríveis.

Esse canhão gigante é projetado como arma de defesa eficaz, capaz de atingir alvos terrestres e aéreos com precisão letal. Através do armazenamento e concentração de energia, dispara raio devastador capaz de neutralizar qualquer ameaça que se aproxime, representando avanço significativo na capacidade de proteger cidades, bases militares e instalações vitais.

Essa tecnologia é verdadeiro feito da engenharia, possibilitando armazenamento seguro de quantidades massivas de energia e seu uso estratégico em situações de alto risco. Tem potencial de transformar cenário militar e de defesa, proporcionando nova camada de segurança e poderio.

Além do uso militar, tem aplicações em outras áreas, como fornecimento de energia para cidades inteiras, impulsionando exploração espacial e tornando possível realização de projetos de grande escala. Representa salto extraordinário no domínio da energia concentrada, oferecendo possibilidades inimagináveis para o futuro.`,
    },
    {
      title: 'Tecnologia Anti-incêndio',
      description: `A Tecnologia Anti-incêndio é inovação revolucionária desenvolvida pela Infinity para enfrentar incêndios de forma eficiente e segura. Esse extintor futurista de alta pressão é verdadeiro salva-vidas, capaz de combater incêndios de maneira contínua por incríveis 70 horas seguidas.

O coração dessa tecnologia é dispositivo compacto porém potente, que contém mistura de agentes extintores de última geração. Através da alta pressão, essa mistura é expelida em jato altamente concentrado, capaz de sufocar as chamas e extinguir o fogo em poucos segundos.

O Extintor Anti-incêndio foi projetado para ser fácil de manusear, permitindo que qualquer pessoa, mesmo sem treinamento específico, utilize a tecnologia com eficiência. Seu design ergonômico e intuitivo proporciona experiência amigável ao usuário, tornando-o escolha ideal para situações de emergência.

A duração impressionante de 70 horas de funcionamento contínuo garante que incêndios em larga escala, mesmo em áreas de difícil acesso, possam ser combatidos de forma consistente e duradoura. Conta com sensores avançados que detectam automaticamente presença de chamas e ativam extintor instantaneamente. É projetado com materiais de alta resistência para suportar condições adversas, com construção sustentável e recarregável.`,
    },
    {
      title: 'Tecnologia Divina',
      description: `A Tecnologia Divina é lenda sobre tecnologia mágica criada pela renomada Kurian Blake, fundadora da misteriosa empresa Infinity. Dizem que essa forma de conhecimento e poder foi inspirada por seres angelicais e deuses, sendo imitação da magia divina.

Munida de sabedoria e criatividade inigualáveis, Kurian mergulhou em jornada extraordinária para criar fusão entre ciência e magia jamais vista antes. A Tecnologia Divina emergiu desse encontro de mundos, desvendando segredos ancestrais e dando vida a artefatos que imitavam poder divino.

Máquinas voadoras como asas dos anjos, espelhos que refletiam visões celestiais e amuletos imbuídos de energia divina foram algumas das criações dessa lendária tecnologia. A fama dessa inovação se espalhou por todas as civilizações, provocando debates sobre sua origem celestial ou profana.

A verdade, no entanto, se perdeu no tempo, e a Tecnologia Divina tornou-se parte da mitologia, inspiração para todos que buscam desvendar mistérios mais profundos do universo. A lenda de Kurian Blake e sua inigualável criação ecoa nos corações dos aventureiros, buscadores de conhecimento e sonhadores de todas as eras.`,
    },
    {
      title: 'Tecnologia Orgânicosintética',
      description: `A tecnologia Orgânicosintética criada pela Infinity representa avanço revolucionário no campo da medicina e engenharia biomédica. Permite criação de órgãos artificiais que combinam componentes orgânicos com elementos tecnológicos, resultando em dispositivos altamente eficientes e adaptáveis para uso humano.

Através de avançados processos de bioengenharia, os órgãos são projetados para se assemelhar funcional e esteticamente aos órgãos naturais. São projetados para suprir necessidades específicas de cada paciente, garantindo maior compatibilidade e reduzindo risco de rejeição.

Essa abordagem inovadora possibilita melhor qualidade de vida para pessoas que precisam de transplantes ou substituição de órgãos danificados. A Infinity alcançou resultados notáveis no tratamento de doenças e lesões que afetam órgãos vitais. Pacientes que recebem órgãos Orgânicosintético experimentam melhora significativa em saúde e bem-estar, permitindo retomar atividades diárias com maior conforto e segurança.

Também abre possibilidades para desenvolvimento de órgãos aprimorados, capazes de proporcionar aos seres humanos habilidades antes consideradas apenas ficção científica. A Infinity investiu em pesquisas para aprimorar essa tecnologia, expandindo benefícios para bioengenharia e exploração espacial. Embora revolucionária, enfrenta desafios éticos e regulatórios, exigindo abordagem cautelosa e responsável.`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        {/* Header Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Tecnologias Desenvolvidas</h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              A Infinity Corporation apresenta um portfólio abrangente de tecnologias revolucionárias que moldam a segurança, saúde, exploração, energia, comunicação e evolução da vida em múltiplos mundos. Cada inovação representa o compromisso da empresa com a excelência científica e o progresso humanitário.
            </p>
          </div>
        </section>

        {/* Technologies Grid */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="space-y-20">
              {technologies.map((tech, idx) => (
                <div key={idx} className="border-b border-border pb-16 last:border-b-0">
                  <h2 className="text-4xl font-bold mb-6">{tech.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Statement */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Potência Absoluta em Inovação</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                A Infinity Corporation consolidou-se como potência absoluta em inovação científica, tecnológica e mística. Suas tecnologias transcendem os limites convencionais, demonstrando como a empresa molda a segurança, a saúde, a exploração, a energia, a comunicação e a evolução da vida em múltiplos mundos.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Cada inovação reflete o compromisso inabalável da Infinity com a excelência, a responsabilidade ética e a visão de um futuro onde a tecnologia e a humanidade caminham juntas em direção a horizontes inimagináveis. O universo aguarda o que a Infinity criará a seguir.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
