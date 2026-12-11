export type Lang = 'pt' | 'en';
export interface Txt { pt: string; en: string; }
export const t = (pt: string, en?: string): Txt => ({ pt, en: en ?? pt });

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/sergio-soares-eng/',
  email: 'sergiosoares0226@gmail.com',
  github: 'https://github.com/SergioS0ares',
};

export const UI = {
  pular: t('Pular para o conteúdo', 'Skip to content'),
  outroIdioma: t('English', 'Português'),
  outroIdiomaAria: t('Ver a página em inglês', 'Ver a página em português'),
  foto: t('Foto de Sérgio Soares', 'Photo of Sérgio Soares'),
  cargo: t('Java | Angular | Python'),
  local: t('Goiânia, Goiás, Brasil', 'Goiânia, Goiás, Brazil'),
  bio: t(
    'Sou desenvolvedor de software na Corejur, onde automatizo processos jurídicos com Camunda, Java e Python. Fora do expediente construo sistemas web do front ao banco de dados e integro APIs de IA como Gemini e OpenAI.',
    "I'm a software developer at Corejur, where I automate legal workflows with Camunda, Java and Python. After hours I build web systems from front end to database and integrate AI APIs such as Gemini and OpenAI.",
  ),
  verProjetos: t('Ver projetos', 'See projects'),
  emailRotulo: t('Envie um e-mail para:', 'Send an email to:'),
  trabalhoRotulo: t('Trabalho hoje na:', 'Currently working at:'),
  trabalhoValor: t('Corejur, desde 2023', 'Corejur, since 2023'),
  conhecimentos: t('Conhecimentos', 'Skills'),
  experiencia: t('Experiência', 'Experience'),
  projetos: t('Projetos', 'Projects'),
  projetosIntro: t('O que construo fora do expediente.', 'What I build after hours.'),
  faculdade: t('Projetos da faculdade', 'College projects'),
  verCodigo: t('Ver código', 'See the code'),
  maisNoGithub: t('Mais repositórios no GitHub', 'More repositories on GitHub'),
  rodape: t('Feito em Angular', 'Built with Angular'),
  paletaAlt: t('O plugin aberto no Camunda Modeler, com as 16 cores no pincel', 'The plugin open in Camunda Modeler, with 16 brush colors'),
};

export interface Experiencia { titulo: Txt; onde: Txt; nota?: Txt; itens: Txt[]; }
export const EXPERIENCIAS: Experiencia[] = [
  {
    titulo: t('Desenvolvedor de software', 'Software developer'),
    onde: t('Corejur | set 2023 - hoje', 'Corejur | Sep 2023 - present'),
    nota: t('Entrei como estagiário e hoje sou desenvolvedor no mesmo time.', "I joined as an intern and today I'm a developer on the same team."),
    itens: [
      t('Desenvolvo e mantenho a automação de processos jurídicos no Camunda.', 'I build and maintain legal process automation on Camunda.'),
      t('Modelo fluxos em BPMN e regras de decisão em DMN.', 'I model workflows in BPMN and decision rules in DMN.'),
      t('Implemento em Java 11, Groovy e Python, com telas em JSF/PrimeFaces.', 'I implement in Java 11, Groovy and Python, with JSF/PrimeFaces screens.'),
      t('Integro sistemas e APIs de IA para análise de documentos e rotinas repetitivas.', 'I integrate systems and AI APIs for document analysis and repetitive routines.'),
      t('Acompanho cada entrega com o cliente, da homologação até a produção.', 'I follow each delivery with the client, from staging to production.'),
    ],
  },
  {
    titulo: t('Bacharelado em Engenharia de Software', 'B.Sc. in Software Engineering'),
    onde: t('SENAI FATESG | 2022 - 2025'),
    itens: [
      t('3º lugar no 1º Ideathon da FATESG (2024), com IA na otimização de processos industriais.', "3rd place at FATESG's 1st Ideathon (2024), using AI to optimize industrial processes."),
      t('Maratona de Configuração (2025), em equipe.', 'Configuration Marathon (2025), as a team.'),
      t('Projetos integradores (PI) em grupo a cada período, listados em Projetos da faculdade.', 'Team capstone projects (PI) every semester, listed under College projects.'),
    ],
  },
];

export type Estado = 'aberto' | 'breve' | 'privado';
export const ESTADO: Record<Estado, Txt> = {
  aberto: t('aberto', 'open'),
  breve: t('em breve', 'coming soon'),
  privado: t('privado', 'private'),
};

export interface Projeto { img: string; nome: Txt; txt: Txt; tags: string; estado: Estado; repo?: string; }
export const PROJETOS: Projeto[] = [
  { img: 'tavola.svg', nome: t('Tavola'), estado: 'breve', tags: 'Angular · FastAPI · MongoDB',
    txt: t('Cardápio digital por QR Code para restaurantes.', 'QR code digital menu for restaurants.') },
  { img: 'alinhave.svg', nome: t('Alinhave'), estado: 'aberto', repo: 'Alinhave', tags: 'Angular · FastAPI · Python',
    txt: t('Gera documentos prontos a partir de modelos do Office.', 'Generates ready documents from Office templates.') },
  { img: 'financia.webp', nome: t('FinancIA'), estado: 'aberto', repo: 'FinancIA', tags: 'Angular · Node.js · MongoDB · Gemini',
    txt: t('Lê o print do extrato bancário com o Gemini e organiza seus gastos.', 'Reads bank statement screenshots with Gemini and sorts your spending.') },
  { img: 'paleta.webp', nome: t('Paleta 16 cores', '16-color palette'), estado: 'aberto', repo: 'camunda-modeler-plugin-16-colors', tags: 'bpmn-js · JavaScript',
    txt: t('Plugin do Camunda Modeler: 16 cores no pincel em vez de 6, com o mesmo clique.', 'Camunda Modeler plugin: 16 brush colors instead of 6, same click.') },
  { img: 'jukebox.svg', nome: t('Jukebox Bedrock'), estado: 'aberto', repo: 'bedrock-custom-jukebox', tags: 'Script API · JavaScript · Python',
    txt: t('Addon de Minecraft: grave seus discos e toque na jukebox.', 'Minecraft addon: burn your own discs and play them on the jukebox.') },
  { img: 'macarola.webp', nome: t('Macarola'), estado: 'privado', tags: 'Angular · Spring Boot · Gemini',
    txt: t('Gestão para ateliês, com IA que ajuda a precificar.', 'Management for sewing studios, with AI that helps with pricing.') },
  { img: 'kineo.svg', nome: t('Kineo'), estado: 'privado', tags: 'React · TypeScript · Tailwind',
    txt: t('Base multi-inquilino para montar sistemas de gestão.', 'Multi-tenant base for building management systems.') },
  { img: 'barbearia.svg', nome: t('Planilha de barbearia', 'Barbershop sheet'), estado: 'aberto', repo: 'barber-sheet-generator', tags: 'Python · OpenPyXL',
    txt: t('Gera a planilha financeira do mês, com abas por dia e cálculo de lucro.', 'Builds the monthly finance spreadsheet, with daily tabs and profit math.') },
  { img: 'games.svg', nome: t('Mestre dos Games', 'Game Master bot'), estado: 'aberto', repo: 'chatbot-especialista-em-games-gemini', tags: 'Python · Gemini',
    txt: t('Chatbot que só fala de videogame, feito com a API do Gemini.', 'A chatbot that only talks about video games, built on the Gemini API.') },
];

export interface ProjetoFac { img: string; nome: Txt; txt: Txt; tags: string; quando: Txt; pi?: boolean; repo?: string; }
export const PROJETOS_FAC: ProjetoFac[] = [
  { img: 'dev-elha.svg', nome: t('Dev-Elha'), quando: t('1º projeto · 2022', 'first project · 2022'), tags: 'Java', repo: 'SergioS0ares/Dev-Elha',
    txt: t('Jogo da velha em Java, feito com matrizes.', 'Tic-tac-toe in Java, built with matrices.') },
  { img: 'locagym.webp', nome: t('LocaGym'), quando: t('PI · 2022', 'capstone · 2022'), pi: true, tags: 'Java · Swing', repo: 'KaykySG/O-Aedes-E-Jeep',
    txt: t('Locadora de carros para desktop: marcas, modelos, categorias e acessórios, com foto de cada carro.', 'Desktop car rental: brands, models, categories and accessories, with a photo of each car.') },
  { img: 'avl.svg', nome: t('Dicionário AVL', 'AVL dictionary'), quando: t('aula · 2023', 'class · 2023'), tags: 'Java', repo: 'SergioS0ares/AsArveresSomosNozes',
    txt: t('Árvore AVL aplicada a um dicionário, em estruturas de dados.', 'An AVL tree applied to a dictionary, for data structures class.') },
  { img: 'pangolinux.svg', nome: t('Pangolinux'), quando: t('PI · 2023', 'capstone · 2023'), pi: true, tags: 'Java · HTML',
    txt: t('Denúncia de crimes ambientais: cadastro com local e fotos, protocolo e acompanhamento pelos analistas.', 'Environmental crime reports: location and photos, a tracking number and follow-up by analysts.') },
  { img: 'karlmarket.svg', nome: t('KarlMarket'), quando: t('PI · 2024', 'capstone · 2024'), pi: true, tags: 'Angular · Spring Boot · TypeScript', repo: 'SergioS0ares/KarlMarket_Front',
    txt: t('E-commerce em que tudo é de graça para quem contribui com trabalho.', 'An online store where everything is free for those who contribute work.') },
  { img: 'financeiro.svg', nome: t('Controle financeiro', 'Finance tracker'), quando: t('aula · 2024', 'class · 2024'), tags: 'Angular · PrimeNG · Java', repo: 'SergioS0ares/Angular---WEB-Controle-Financeiro',
    txt: t('Lançamentos, metas e relatórios: API em Java e tela em Angular com PrimeNG.', 'Entries, goals and reports: a Java API with an Angular and PrimeNG front end.') },
  { img: 'marmita.webp', nome: t('Marmita'), quando: t('PI · 2024-25', 'capstone · 2024-25'), pi: true, tags: 'Angular · Spring · PostgreSQL · JWT', repo: 'SergioS0ares/Marmita_Back',
    txt: t('Entrega de marmitas com a rota resolvida como caixeiro-viajante: até 12 por viagem, entre 10h e 14h.', 'Lunchbox delivery routed as a traveling salesman problem: up to 12 per trip, between 10am and 2pm.') },
  { img: 'calculadora.svg', nome: t('Calculadora financeira', 'Finance calculator'), quando: t('aula · 2025', 'class · 2025'), tags: 'Python', repo: 'SergioS0ares/calculadora-financeira-python',
    txt: t('Valor presente e futuro com juros compostos, para Engenharia Econômica.', 'Present and future value with compound interest, for Engineering Economics.') },
  { img: 'nlp.svg', nome: t('Identificador de habilidades', 'Skill finder'), quando: t('aula · 2025', 'class · 2025'), tags: 'Python · NLP', repo: 'SergioS0ares/nlp-identificador-habilidades',
    txt: t('NLP que encontra competências num texto, para Tecnologias Emergentes.', 'NLP that finds skills in a piece of text, for Emerging Technologies.') },
];

const SK = 'https://skillicons.dev/icons?i=';
const SIM = 'https://cdn.simpleicons.org/';
const LOBE = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/';
export interface Item { nome: string; icone?: string; inverte?: boolean; }
const sk = (nome: string, ref: string): Item => ({ nome, icone: SK + ref });
const si = (nome: string, ref: string): Item => ({ nome, icone: SIM + ref });
const lb = (nome: string, ref: string, inverte = false): Item => ({ nome, icone: LOBE + ref, inverte });
const tx = (nome: string): Item => ({ nome });

export interface Grupo { nome: Txt; itens: Item[]; }
export const CONHECIMENTOS: Grupo[] = [
  { nome: t('Linguagens', 'Languages'), itens: [sk('Java', 'java'), sk('Python', 'py'), sk('TypeScript', 'ts'), sk('JavaScript', 'js'), si('Groovy', 'apachegroovy/ffffff'), tx('SQL')] },
  { nome: t('Front-end'), itens: [sk('Angular', 'angular'), sk('React', 'react'), si('PrimeFaces / JSF', 'primefaces/ffffff'), tx('PrimeNG'), sk('HTML', 'html'), sk('CSS e Sass', 'sass'), sk('Tailwind', 'tailwind'), sk('RxJS', 'rxjs')] },
  { nome: t('Back-end'), itens: [sk('Spring Boot', 'spring'), sk('FastAPI', 'fastapi'), sk('Node.js', 'nodejs'), sk('Express', 'express'), sk('Hibernate / JPA', 'hibernate'), si('Spring Security', 'springsecurity'), si('JWT', 'jsonwebtokens/ffffff')] },
  { nome: t('Dados', 'Data'), itens: [sk('MongoDB', 'mongodb'), sk('PostgreSQL', 'postgres'), sk('MySQL', 'mysql'), sk('Redis', 'redis'), si('Pandas', 'pandas/ffffff')] },
  { nome: t('Processos', 'Processes'), itens: [si('Camunda', 'camunda'), tx('BPMN'), tx('DMN')] },
  { nome: t('IA', 'AI'), itens: [lb('OpenAI', 'openai.svg', true), lb('Gemini', 'gemini-color.svg'), lb('Claude', 'claude-color.svg'), si('LangChain', 'langchain/ffffff'), sk('OpenCV', 'opencv'), si('YOLO', 'ultralytics/ffffff')] },
  { nome: t('APIs e ferramentas', 'APIs and tools'), itens: [si('Login com Google', 'google'), si('Google Calendar', 'googlecalendar'), si('Google Classroom', 'googleclassroom'), si('Google Maps', 'googlemaps'), tx('reCAPTCHA'), si('Cloudflare R2', 'cloudflare'), si('Resend', 'resend/ffffff'), sk('Git', 'git'), si('GitHub Actions', 'githubactions'), sk('Docker', 'docker'), sk('Postman', 'postman'), sk('Maven', 'maven')] },
];
