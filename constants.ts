
import { Character, Post, ZoneType, Quest, MedalType, TimePhase, Item, LoreFragment } from './types';

export const LORE_INTRO = {
  title: "A Origem do Mundo: O Sintilhar",
  subtitle: "Quando magia e tecnologia colidiram, o que nasceu não foi caos, mas possibilidade.",
  text: "Antes de existir qualquer reino, havia apenas frequência. Uma vibração neutra que se dividiu em duas: a Primeira Onda (Energia Bruta) e a Segunda Onda (Energia Estruturada). O SINTILHAR foi a colisão que fundiu esses mundos, criando A Fronteira."
};

// ... (Rest of existing constants: CHARACTERS, MOCK_POSTS, RPG_OPTIONS) ...
export const CHARACTERS: Character[] = [
  {
    id: 'lethe',
    name: 'Lethe Verdant',
    title: 'A Arquivista Verdejante',
    description: 'Guardiã da Memória Viva. Nascida da fusão de uma semente emocional com um feixe lógico. Ela sente intenções e interpreta a linguagem da natureza.',
    zone: ZoneType.MAGIC,
    quote: 'Há memórias que crescem como raízes. E há perguntas que florescem como luz.',
    avatarUrl: 'https://picsum.photos/seed/lethe/200/200',
    color: 'text-emerald-400',
    rarity: 'LENDÁRIO'
  },
  {
    id: 'caelum',
    name: 'Caelum.exe',
    title: 'O Tecnomante',
    description: 'Metade algoritmo, metade espírito. Surgiu na parte fria da Fronteira onde circuitos se estendem como veias cristalinas. Ele vê o universo como código.',
    zone: ZoneType.TECH,
    quote: 'Todo comando é um feitiço. Todo feitiço é um algoritmo.',
    avatarUrl: 'https://picsum.photos/seed/caelum/200/200',
    color: 'text-cyan-400',
    rarity: 'ÉPICO'
  },
  {
    id: 'eko',
    name: 'Ekô',
    title: 'O Oráculo das Frequências',
    description: 'A voz que vibra entre mundos. Ekô surgiu como sintoma da colisão. Ele não prevê o futuro, ele escuta a ressonância do que está por vir.',
    zone: ZoneType.COMMUNITY,
    quote: 'Eu não vejo o que vai acontecer. Eu escuto.',
    avatarUrl: 'https://picsum.photos/seed/eko/200/200',
    color: 'text-amber-300',
    rarity: 'RARO'
  },
  {
    id: 'noctivagus',
    name: 'Noctivagus',
    title: 'O Errante das Sombras',
    description: 'O guardião das histórias que ninguém quer contar. Formado pelo excesso de caos e memórias rompidas. Ele não é maligno, apenas o lado não iluminado.',
    zone: ZoneType.MYSTERY,
    quote: 'As sombras não devoram — apenas guardam.',
    avatarUrl: 'https://picsum.photos/seed/noctivagus/200/200',
    color: 'text-violet-400',
    rarity: 'ÉPICO'
  },
  {
    id: 'kyru',
    name: 'Kyru',
    title: 'O Espírito-Guia',
    description: 'Criado a partir do excesso de luz do Sintilhar. Curioso e brincalhão, Kyru é o coração leve da Fronteira que conecta tudo.',
    zone: ZoneType.HOME,
    quote: 'Sigo onde a energia vibra.',
    avatarUrl: 'https://picsum.photos/seed/kyru/200/200',
    color: 'text-white',
    rarity: 'LENDÁRIO'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'O Código da Floresta: Algoritmos Naturais',
    excerpt: 'Como as sequências de Fibonacci se manifestam tanto na programação quanto nas samambaias da Fronteira.',
    category: 'Tecnomagia',
    zone: ZoneType.TECH,
    date: '12 Out',
    readTime: '5 min'
  },
  {
    id: '2',
    title: 'Limpando sua Aura Digital',
    excerpt: 'Pequenos rituais para remover cookies espirituais e energias estagnadas das suas redes sociais.',
    category: 'Espiritualidade',
    zone: ZoneType.MAGIC,
    date: '10 Out',
    readTime: '3 min'
  },
  {
    id: '3',
    title: 'Sussurros no Servidor',
    excerpt: 'Relatos de glitches inexplicáveis que pareciam tentar se comunicar. Pareidolia ou contato?',
    category: 'Mistério',
    zone: ZoneType.MYSTERY,
    date: '08 Out',
    readTime: '7 min'
  },
  {
    id: '4',
    title: 'Cristais de Armazenamento',
    excerpt: 'Uma análise sobre como cristais de quartzo funcionam como HDs primitivos na teoria mágica.',
    category: 'Ciência Arcana',
    zone: ZoneType.TECH,
    date: '05 Out',
    readTime: '4 min'
  }
];

export const RPG_OPTIONS = {
  archetypes: [
    {
      id: 'Tecnomante',
      desc: 'Manipula a realidade através de códigos e circuitos arcanos. Mestre da lógica aplicada.',
      color: 'text-cyan-400',
      border: 'border-cyan-500',
      icon: 'Cpu',
      compatibleOrigins: ['Mundo Real', 'Código Compilado'],
      compatibleAffiliations: ['Vanguarda Lógica', 'Ordem do Equilíbrio']
    },
    {
      id: 'Bruxo Digital',
      desc: 'Usa a intuição para navegar na rede. Especialista em sentir energias em máquinas.',
      color: 'text-emerald-400',
      border: 'border-emerald-500',
      icon: 'Feather',
      compatibleOrigins: ['Mundo Real', 'Sonho Lúcido'],
      compatibleAffiliations: ['Círculo Natural', 'Ordem do Equilíbrio']
    },
    {
      id: 'Oráculo de Dados',
      desc: 'Analisa padrões massivos para prever tendências. Conectado ao fluxo de informação.',
      color: 'text-amber-400',
      border: 'border-amber-500',
      icon: 'Eye',
      compatibleOrigins: ['Código Compilado', 'Fragmento de Eco'],
      compatibleAffiliations: ['Vanguarda Lógica', 'Renegados']
    },
    {
      id: 'Errante do Glitch',
      desc: 'Vive nas falhas do sistema. Capaz de caminhar entre as sombras e áreas não renderizadas.',
      color: 'text-violet-400',
      border: 'border-violet-500',
      icon: 'Ghost',
      compatibleOrigins: ['Sonho Lúcido', 'Fragmento de Eco'],
      compatibleAffiliations: ['Renegados', 'Círculo Natural']
    }
  ],
  origins: [
    { id: 'Mundo Real', desc: 'Um visitante físico que encontrou o portal por acaso.' },
    { id: 'Sonho Lúcido', desc: 'Uma consciência projetada astralmente para a Fronteira.' },
    { id: 'Código Compilado', desc: 'Uma IA que desenvolveu sencência e alma.' },
    { id: 'Fragmento de Eco', desc: 'Uma memória perdida que ganhou forma própria.' }
  ],
  affiliations: [
    { id: 'Ordem do Equilíbrio', desc: 'Busca a harmonia perfeita entre natureza e máquina.' },
    { id: 'Vanguarda Lógica', desc: 'Prioriza a evolução tecnológica e a preservação do conhecimento.' },
    { id: 'Círculo Natural', desc: 'Protege a essência mágica contra a corrupção dos dados.' },
    { id: 'Renegados', desc: 'Habitam as sombras e operam fora das regras estabelecidas.' }
  ]
};

export const QUESTS: Quest[] = [
  // INICIANTE (Medalha Emeraldi)
  {
    id: 'q1',
    title: 'Coletor de Ecos Verdes',
    description: 'Você deve encontrar 3 “ecos verdes” — pequenos fragmentos de energia espalhados pelo site (links, trechos, símbolos escondidos).',
    category: 'INICIANTE',
    medal: 'EMERALDI',
    xp: 100,
    verificationType: 'MANUAL'
  },
  {
    id: 'q2',
    title: 'Registrador das Origens',
    description: 'Criar 1 personagem com descrição completa e afiliação definida no Labirinto.',
    category: 'INICIANTE',
    medal: 'EMERALDI',
    xp: 150,
    verificationType: 'CHECK',
    validationKey: 'frontier_characters'
  },
  {
    id: 'q3',
    title: 'Guardião da Palavra',
    description: 'Comentar em 2 artigos do blog, deixando reflexões sobre tecnologia ou magia.',
    category: 'INICIANTE',
    medal: 'EMERALDI',
    xp: 100,
    verificationType: 'MANUAL'
  },

  // TECNOLÓGICAS (Medalha Nexus)
  {
    id: 'q4',
    title: 'Decodificador de Sinais',
    description: 'Descobrir um código oculto em um texto, imagem ou página do site.',
    category: 'TECH',
    medal: 'NEXUS',
    xp: 200,
    verificationType: 'CODE',
    requiredCode: 'NX-41'
  },
  {
    id: 'q5',
    title: 'Atravessar o Firewall Vivo',
    description: 'Resolver um enigma tecnológico para abrir uma página secreta (sequência binária ou lógica).',
    category: 'TECH',
    medal: 'NEXUS',
    xp: 250,
    verificationType: 'CODE',
    requiredCode: '0101'
  },
  {
    id: 'q6',
    title: 'Criador de Artefatos',
    description: 'Produzir um "artefato digital" para seu personagem (texto de lore ou descrição de item).',
    category: 'TECH',
    medal: 'NEXUS',
    xp: 200,
    verificationType: 'MANUAL'
  },

  // MÍSTICAS (Medalha Astral)
  {
    id: 'q7',
    title: 'O Chamado das 3 Runas',
    description: 'Encontrar 3 runas arcanas escondidas em diferentes páginas do grimório.',
    category: 'MISTICO',
    medal: 'ASTRAL',
    xp: 200,
    verificationType: 'MANUAL'
  },
  {
    id: 'q8',
    title: 'Ritual do Véu Suave',
    description: 'Escrever uma pequena história ou profecia de até 5 linhas sobre seu personagem.',
    category: 'MISTICO',
    medal: 'ASTRAL',
    xp: 250,
    verificationType: 'MANUAL'
  },
  {
    id: 'q9',
    title: 'Contato com o Oráculo',
    description: 'Enviar uma “pergunta arcana” para Ekô (Chat) e receber uma resposta válida.',
    category: 'MISTICO',
    medal: 'ASTRAL',
    xp: 200,
    verificationType: 'CHECK',
    validationKey: 'quest_oracle_used'
  },

  // HÍBRIDAS (Medalha Equilíbrio)
  {
    id: 'q10',
    title: 'Fusionista',
    description: 'Criar um artigo curto misturando tecnologia e magia (ex: “Como cristais influenciam IA”).',
    category: 'HIBRIDO',
    medal: 'EQUILIBRIO',
    xp: 300,
    verificationType: 'MANUAL'
  },
  {
    id: 'q11',
    title: 'Rastro no Multiverso',
    description: 'Criar 1 personagem e conectá-lo a um artigo existente através de um comentário ou lore.',
    category: 'HIBRIDO',
    medal: 'EQUILIBRIO',
    xp: 300,
    verificationType: 'MANUAL'
  },
  {
    id: 'q12',
    title: 'Seeker do Labirinto',
    description: 'Achar um portal oculto que só aparece com hover (runa brilhante escondida).',
    category: 'HIBRIDO',
    medal: 'EQUILIBRIO',
    xp: 350,
    isSecret: true,
    verificationType: 'CODE',
    requiredCode: 'RUNA_OCULTA'
  },

  // AVANÇADAS (Medalha Fragmento do Coração)
  {
    id: 'q13',
    title: 'Guardião do Nexus',
    description: 'Criar uma história de 3 capítulos integrando outros personagens da comunidade.',
    category: 'AVANCADO',
    medal: 'FRAGMENTO',
    xp: 1000,
    verificationType: 'MANUAL'
  },
  {
    id: 'q14',
    title: 'Caçador de Paradoxos',
    description: 'Resolver uma missão que mistura enigma místico + quebra de código tecnológico.',
    category: 'AVANCADO',
    medal: 'FRAGMENTO',
    xp: 1000,
    verificationType: 'MANUAL'
  },
  {
    id: 'q15',
    title: 'A Jornada Entre Mundos',
    description: 'Completar 5 missões menores para desbloquear o acesso aos Arquivos Profundos.',
    category: 'AVANCADO',
    medal: 'FRAGMENTO',
    xp: 1500,
    verificationType: 'MANUAL'
  },

  // EVENTOS (Variadas)
  {
    id: 'q16',
    title: 'Eclipse Arcano',
    description: 'Evento Sazonal: Escrever um relato sobre como o Eclipse afetou a tecnologia do seu personagem.',
    category: 'EVENTO',
    medal: 'FRAGMENTO',
    xp: 500,
    verificationType: 'MANUAL'
  },
  {
    id: 'q17',
    title: 'Tempestade de Dados',
    description: 'Corrigir uma “falha” proposital escondida na interface do site durante a tempestade.',
    category: 'EVENTO',
    medal: 'NEXUS',
    xp: 500,
    verificationType: 'MANUAL'
  },
  {
    id: 'q18',
    title: 'Noite das Mil Chaves',
    description: 'Coletar pelo menos 4 chaves simbólicas que aparecem aleatoriamente à noite.',
    category: 'EVENTO',
    medal: 'ASTRAL',
    xp: 500,
    verificationType: 'MANUAL'
  }
];

export const MEDAL_CONFIG: Record<MedalType, { label: string; color: string; icon: string }> = {
  EMERALDI: { label: 'Medalha Emeraldi', color: 'text-emerald-400 border-emerald-500 bg-emerald-900/20', icon: 'Leaf' },
  NEXUS: { label: 'Medalha Nexus', color: 'text-cyan-400 border-cyan-500 bg-cyan-900/20', icon: 'Cpu' },
  ASTRAL: { label: 'Medalha Astral', color: 'text-purple-400 border-purple-500 bg-purple-900/20', icon: 'Sparkles' },
  EQUILIBRIO: { label: 'Medalha Equilíbrio', color: 'text-yellow-200 border-yellow-400 bg-yellow-900/20', icon: 'Scale' },
  FRAGMENTO: { label: 'Fragmento do Coração', color: 'text-red-400 border-red-500 bg-red-900/20', icon: 'Flame' },
};

// GAME SYSTEM DATA
export const TIME_PHASES: TimePhase[] = [
  { id: 'AURORA', name: 'PORTAL DA AURORA', startHour: 6, endHour: 12, themeClass: 'bg-rose-500/10 mix-blend-screen', bonusType: 'MAGIC' },
  { id: 'SOLAR', name: 'NEXUS SOLAR', startHour: 12, endHour: 18, themeClass: 'bg-amber-500/10 mix-blend-screen', bonusType: 'TECH' },
  { id: 'SOMBRAS', name: 'VALE DAS SOMBRAS', startHour: 18, endHour: 0, themeClass: 'bg-indigo-900/30 mix-blend-multiply', bonusType: 'LOOT' },
  { id: 'MEIA_NOITE', name: 'ORÁCULO DA MEIA-NOITE', startHour: 0, endHour: 6, themeClass: 'bg-black/60 mix-blend-multiply', bonusType: 'XP' }
];

export const GAME_ITEMS: Item[] = [
  { id: 'crystal_focus', name: 'Cristal de Foco', description: 'Aumenta a luminosidade da interface e revela bordas ocultas.', icon: 'Diamond', effectClass: 'brightness-125 contrast-110 shadow-[inset_0_0_50px_rgba(255,255,255,0.1)]', rarity: 'COMUM' },
  { id: 'data_core', name: 'Núcleo de Dados', description: 'Ativa a visão de matriz. O código por trás do véu.', icon: 'Cpu', effectClass: 'hue-rotate-90 saturate-150 font-mono tracking-widest', rarity: 'RARO' },
  { id: 'void_veil', name: 'Véu Nebuloso', description: 'Escurece o ambiente para focar na essência. Modo Dark profundo.', icon: 'Ghost', effectClass: 'grayscale contrast-125 brightness-75', rarity: 'ÉPICO' }
];

export const LORE_FRAGMENTS: LoreFragment[] = [
  { id: 'frag_1', title: 'O Primeiro Erro', content: 'A falha não foi no código, mas na intenção de quem o escreveu.', locationHint: 'Onde o TecnoMante habita.' },
  { id: 'frag_2', title: 'Raízes Digitais', content: 'Descobrimos que as árvores usam pacotes de dados para crescer mais rápido aqui.', locationHint: 'Perto do Sopro Antigo.' },
  { id: 'frag_3', title: 'O Silêncio de Ekô', content: 'Ele não fala porque não sabe, mas porque a resposta quebraria o mundo.', locationHint: 'Nas sombras do Crepúsculo.' }
];
