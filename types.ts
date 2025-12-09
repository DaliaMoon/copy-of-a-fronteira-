
export enum ZoneType {
  HOME = 'HOME',
  TECH = 'TECH', // Caelum
  MAGIC = 'MAGIC', // Lethe
  MYSTERY = 'MYSTERY', // Noctivagus
  COMMUNITY = 'COMMUNITY', // Ekô
}

export type Rarity = 'COMUM' | 'RARO' | 'ÉPICO' | 'LENDÁRIO';

export type UserRole = 'USER' | 'ADMIN' | 'MODERATOR';

export interface User {
  username: string;
  email: string;
  role?: UserRole; // Padrão: 'USER'
  avatarSeed?: string; // Para gerar um avatar aleatório visual
  level?: number;
  exp?: number;
  joinedAt?: string;
  completedQuests?: string[]; // IDs das missões completas
}

export interface Character {
  id: string;
  name: string;
  title: string;
  description: string;
  zone: ZoneType;
  quote: string;
  avatarUrl: string;
  color: string;
  rarity: Rarity;
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  zone: ZoneType;
  date: string;
  readTime: string;
}

export interface OracleResponse {
  text: string;
  suggestedPath?: string;
  suggestedLabel?: string;
}

export interface OracleMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  action?: {
    path: string;
    label: string;
  };
}

// RPG System Types
export type Archetype = 'Tecnomante' | 'Bruxo Digital' | 'Oráculo de Dados' | 'Guardião de Memória' | 'Errante do Glitch';
export type Origin = 'Mundo Real' | 'Código Compilado' | 'Sonho Lúcido' | 'Fragmento de Eco';
export type Affiliation = 'Ordem do Equilíbrio' | 'Vanguarda Lógica' | 'Círculo Natural' | 'Renegados';

export interface UserCharacter {
  id: string;
  name: string;
  archetype: Archetype;
  origin: Origin;
  affiliation: Affiliation;
  stats: {
    logic: number;
    intuition: number;
    empathy: number;
  };
  bio: string;
  createdAt: string;
}

// Profile Types
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  date?: string;
}

export interface UserActivity {
  id: string;
  type: 'COMMENT' | 'POST' | 'QUEST';
  content: string;
  target: string;
  date: string;
  likes: number;
}

// Quest System Types
export type MedalType = 'EMERALDI' | 'NEXUS' | 'ASTRAL' | 'FRAGMENTO' | 'EQUILIBRIO';
export type QuestCategory = 'INICIANTE' | 'TECH' | 'MISTICO' | 'HIBRIDO' | 'AVANCADO' | 'EVENTO';
export type VerificationType = 'MANUAL' | 'CODE' | 'CHECK';

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  medal: MedalType;
  xp: number;
  isSecret?: boolean;
  verificationType?: VerificationType;
  validationKey?: string; // e.g. 'frontier_characters' for checking if exists
  requiredCode?: string; // for CODE type
}

export interface QuestNotificationState {
  quest: Quest;
  show: boolean;
}

// GAME SYSTEM TYPES (NEW)

export type TimePhaseId = 'AURORA' | 'SOLAR' | 'SOMBRAS' | 'MEIA_NOITE';

export interface TimePhase {
  id: TimePhaseId;
  name: string;
  startHour: number; // 0-23
  endHour: number;
  themeClass: string; // CSS class for overlay
  bonusType: 'XP' | 'LOOT' | 'MAGIC' | 'TECH';
}

export interface Item {
  id: string;
  name: string;
  description: string;
  icon: string;
  effectClass: string; // CSS class applied to body/layout when active
  rarity: Rarity;
}

export interface LoreFragment {
  id: string;
  title: string;
  content: string;
  locationHint: string;
}

export interface GameState {
  inventory: string[]; // Item IDs
  activeItem: string | null;
  unlockedLore: string[]; // Fragment IDs
  pageVisits: number;
  glitchActive: boolean;
  lastEventTime: number;
}

// FORUM SYSTEM TYPES
export type PostStatus = 'PENDENTE' | 'APROVADO' | 'REJEITADO';

export interface ForumComment {
  id: string;
  authorId: string;
  authorUsername: string;
  content: string;
  createdAt: string;
  likes: number;
  liked?: boolean; // Current user liked this?
}

export interface ForumPost {
  id: string;
  authorId: string;
  authorUsername: string;
  title: string;
  content: string;
  createdAt: string;
  status: PostStatus;
  category: string; // e.g., 'Geral', 'Dúvidas', 'Teórias', 'Eventos'
  likes: number;
  liked?: boolean; // Current user liked this?
  comments: ForumComment[];
}

export interface ForumUser extends User {
  forumPostCount?: number;
}
