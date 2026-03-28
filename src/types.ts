export type PrayerStatus = 'waiting' | 'in-progress' | 'done';
export type ReservationStatus = 'booked' | 'done' | 'cancelled';
export type PrayerMethod = 'online' | 'silent';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  createdAt: number;
}

export interface PrayerRequest {
  id?: string;
  uid?: string; // Optional for anonymous
  name: string;
  email?: string;
  title: string;
  content: string;
  isPublic: boolean;
  status: PrayerStatus;
  createdAt: number;
}

export interface PrayerReservation {
  id?: string;
  uid?: string;
  name: string;
  contact: string;
  date: string; // ISO string
  time: string; // HH:mm
  method: PrayerMethod;
  content: string;
  status: ReservationStatus;
  createdAt: number;
}

export interface Testimony {
  id?: string;
  uid: string;
  authorName: string;
  title: string;
  content: string;
  createdAt: number;
}

export interface Meditation {
  id?: string;
  title: string;
  verse: string;
  content: string;
  author: string;
  createdAt: number;
}
