import { User, Book, Transaction, Role, BookStatus } from './types';

const USERS_KEY = 'lib_users';
const BOOKS_KEY = 'lib_books';
const TRANS_KEY = 'lib_transactions';

const defaultUsers: User[] = [
  { id: '1', username: 'admin', password: '123', name: 'ผู้ดูแลระบบ (Admin)', role: Role.ADMIN },
  { id: '2', username: 'manas', password: '123', name: 'มานะ รักดี', role: Role.USER },
  { id: '3', username: 'somsak', password: '123', name: 'สมศักดิ์ ขยันเรียน', role: Role.USER },
];

const defaultBooks: Book[] = [
  { id: '101', title: 'การเขียนโปรแกรม Android', author: 'ดร.สมชาย', category: 'Technology', status: BookStatus.AVAILABLE, coverImage: 'https://picsum.photos/seed/android/200/300' },
  { id: '102', title: 'UX/UI Design for Mobile', author: 'วิภา สายสวย', category: 'Design', status: BookStatus.AVAILABLE, coverImage: 'https://picsum.photos/seed/mobile/200/300' },
  { id: '103', title: 'React Native 101', author: 'John Doe', category: 'Technology', status: BookStatus.AVAILABLE, coverImage: 'https://picsum.photos/seed/react/200/300' },
];

const defaultTransactions: Transaction[] = [
  { id: 't1', userId: '2', bookId: '101', borrowDate: new Date('2023-10-01').toISOString(), returnDate: new Date('2023-10-05').toISOString(), status: 'RETURNED' },
  { id: 't2', userId: '3', bookId: '102', borrowDate: new Date('2023-10-10').toISOString(), returnDate: null, status: 'BORROWED' },
  { id: 't3', userId: '2', bookId: '103', borrowDate: new Date('2023-10-12').toISOString(), returnDate: null, status: 'BORROWED' },
];

export const dbService = {
  init: () => {
    console.log("Database initializing...");
    if (!localStorage.getItem(USERS_KEY)) localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    if (!localStorage.getItem(BOOKS_KEY)) {
      const books = [...defaultBooks];
      books[1].status = BookStatus.BORROWED;
      books[2].status = BookStatus.BORROWED;
      localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
    }
    if (!localStorage.getItem(TRANS_KEY)) localStorage.setItem(TRANS_KEY, JSON.stringify(defaultTransactions));
    console.log("Database Ready (Stored in LocalStorage)");
  },

  getUsers: (): User[] => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
  getBooks: (): Book[] => JSON.parse(localStorage.getItem(BOOKS_KEY) || '[]'),
  getTransactions: (): Transaction[] => JSON.parse(localStorage.getItem(TRANS_KEY) || '[]'),

  saveUser: (user: User) => {
    const users = dbService.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  addBook: (book: Book) => {
    const books = dbService.getBooks();
    books.push(book);
    localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
  },

  updateBookStatus: (bookId: string, status: BookStatus) => {
    const books = dbService.getBooks();
    const index = books.findIndex(b => b.id === bookId);
    if (index !== -1) {
      books[index].status = status;
      localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
    }
  },

  borrowBook: (userId: string, bookId: string) => {
    const books = dbService.getBooks();
    const book = books.find(b => b.id === bookId);
    
    if (!book || book.status === BookStatus.BORROWED) {
      throw new Error("ขออภัย: หนังสือเล่มนี้ถูกยืมไปแล้วในระบบ");
    }

    dbService.updateBookStatus(bookId, BookStatus.BORROWED);
    const trans = dbService.getTransactions();
    const newTrans: Transaction = {
      id: 'T' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      userId,
      bookId,
      borrowDate: new Date().toISOString(),
      returnDate: null,
      status: 'BORROWED'
    };
    trans.push(newTrans);
    localStorage.setItem(TRANS_KEY, JSON.stringify(trans));
  },

  returnBook: (transactionId: string) => {
    const trans = dbService.getTransactions();
    const index = trans.findIndex(t => t.id === transactionId);
    if (index !== -1) {
      trans[index].returnDate = new Date().toISOString();
      trans[index].status = 'RETURNED';
      dbService.updateBookStatus(trans[index].bookId, BookStatus.AVAILABLE);
      localStorage.setItem(TRANS_KEY, JSON.stringify(trans));
    }
  }
};