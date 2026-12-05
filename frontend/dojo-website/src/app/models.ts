export interface DojoClass {
  id: number;
  title: string;
  description: string;
  day: string;
  startTime: string;
  endTime: string;
  level: string;
  instructor: string;
}

export interface Instructor {
  id: number;
  name: string;
  rank: string;
  bio: string;
}

export interface NewsPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
}

export interface Seminar {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  guestInstructor: string;
  fee: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
}
