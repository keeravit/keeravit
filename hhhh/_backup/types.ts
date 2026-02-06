
export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum BookStatus {
  AVAILABLE = 'AVAILABLE',
  BORROWED = 'BORROWED'
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  password?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  status: BookStatus;
  coverImage: string;
}

export interface Transaction {
  id: string;
  userId: string;
  bookId: string;
  borrowDate: string;
  returnDate: string | null;
  status: 'BORROWED' | 'RETURNED';
}

export type AppView = 'LOGIN' | 'REGISTER' | 'HOME' | 'BOOKS' | 'HISTORY' | 'ADMIN_USERS' | 'ADMIN_BOOKS' | 'ADMIN_BORROWED' | 'ADMIN_SCHEMA';
