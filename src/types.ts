export type MatchStatus = 'Active' | 'Upcoming' | 'Completed';

export interface TournamentMatch {
  id: string;
  title: string;
  status: MatchStatus;
  entryFee: string;
  prizePool: string;
  map: string;
  date: string;
  time: string;
  imageUrl?: string;
  roomId?: string;
  password?: string;
}

export interface User {
  id: string;
  uid: string;
  phone: string;
  ign: string;
  balance: number;
  timestamp: number;
}

export interface Registration {
  id: string;
  matchId: string;
  ign: string;
  uid: string;
  phone: string;
  paymentMethod: 'bKash' | 'Nagad';
  transactionId: string;
  timestamp: number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface DepositRequest {
  id: string;
  uid: string;
  ign: string;
  amount: number;
  paymentMethod: 'bKash' | 'Nagad';
  transactionId: string;
  timestamp: number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface WithdrawRequest {
  id: string;
  uid: string;
  ign: string;
  gameUid: string;
  amount: number;
  paymentMethod: 'bKash' | 'Nagad';
  number: string;
  timestamp: number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  kills: number;
  wins: number;
  points: number;
  imageUrl?: string;
}

export interface RuleEntry {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface HeroConfig {
  title: string;
  subtitle: string;
  highlightText: string;
  backgroundImage?: string;
  joinButtonText: string;
  leaderboardButtonText: string;
  stats: HeroStat[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  order: number;
}

export interface FooterLink {
  label: string;
  url: string;
}

export interface FooterConfig {
  copyright: string;
  links: FooterLink[];
}

export interface CustomPage {
  id: string;
  name: string;
  path: string;
  content: string;
  icon: string;
  isSystem?: boolean;
}
