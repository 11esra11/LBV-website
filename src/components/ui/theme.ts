import {
  BookOpen, Music, Users, HeartHandshake, Coffee, UsersRound, Palette, Puzzle, Globe,
  Lightbulb, GraduationCap, Briefcase, Film, Sprout, Heart, Sparkles, Gift, Banknote,
  Repeat, ClipboardList, Smile, Target, MessagesSquare,
} from 'lucide-astro';

export const icons = {
  book: BookOpen, music: Music, users: Users, handshake: HeartHandshake, coffee: Coffee,
  women: UsersRound, palette: Palette, puzzle: Puzzle, globe: Globe, bulb: Lightbulb,
  cap: GraduationCap, briefcase: Briefcase, film: Film, sprout: Sprout, heart: Heart,
  sparkles: Sparkles, gift: Gift, bank: Banknote, repeat: Repeat, list: ClipboardList,
  smile: Smile, target: Target, chat: MessagesSquare,
};
export type IconName = keyof typeof icons;

export type Tone = 'primary' | 'accent' | 'leaf';
export const tones: Record<Tone, { solid: string; soft: string; text: string; grad: string }> = {
  primary: { solid: 'bg-primary text-white', soft: 'bg-primary-light text-primary', text: 'text-primary', grad: 'from-primary to-primary-dark' },
  accent: { solid: 'bg-accent text-primary-dark', soft: 'bg-accent/15 text-accent-dark', text: 'text-accent-dark', grad: 'from-accent to-accent-dark' },
  leaf: { solid: 'bg-leaf text-white', soft: 'bg-leaf-light text-leaf-dark', text: 'text-leaf-dark', grad: 'from-leaf to-leaf-dark' },
};