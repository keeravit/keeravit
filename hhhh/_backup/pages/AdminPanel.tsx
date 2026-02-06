
import React, { useState, useEffect } from 'react';
import { dbService } from '../dbService';
import { User, Book, BookStatus, AppView, Role } from '../types';

interface AdminPanelProps {
  view: AppView | 'ADMIN_SCHEMA';
  onViewChange: (view: any) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ view, onViewChange }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', category: '' });

  useEffect(() => {
    setUsers(dbService.getUsers());
    setBooks(dbService.getBooks());
    
    const allTrans = dbService.getTransactions();
    const allUsers = dbService.getUsers();
    const allBooks = dbService.getBooks();
    
    setTransactions(allTrans.map(t => ({
      ...t,
      user: allUsers.find(u => u.id === t.userId),
      book: allBooks.find(b => b.id === t.bookId)
    })));
  }, []);

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title || !newBook.author) return;

    const book: Book = {
      id: (books.length + 101).toString(),
      ...newBook,
      category: newBook.category || 'ทั่วไป',
      status: BookStatus.AVAILABLE,
      coverImage: `https://picsum.photos/seed/${newBook.title}/200/300`
    };

    dbService.addBook(book);
    setBooks([...books, book]);
    setShowAddModal(false);
    setNewBook({ title: '', author: '', category: '' });
  };

  const SubNav = () => (
    <div className="flex bg-white p-1 rounded-2xl border border-slate-200 mb-6 overflow-x-auto no-scrollbar">
      {[
        { key: 'ADMIN_BOOKS', label: 'จัดการหนังสือ', icon: '📚' },
        { key: 'ADMIN_BORROWED', label: 'การยืมปัจจุบัน', icon: '🔖' },
        { key: 'ADMIN_USERS', label: 'สมาชิก', icon: '👥' },
        { key: 'ADMIN_SCHEMA', label: 'โครงสร้าง DB', icon: '🏗️' }
      ].map((tab) => (
        <button
          key={tab.key}
          onClick={() => onViewChange(tab.key as any)}
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-[10px] font-bold transition-all whitespace-nowrap ${
            view === tab.key ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400'
          }`}
        >
          <span>{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">ระบบจัดการ</h2>
        {view === 'ADMIN_BOOKS' && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white p-2.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-100 active:scale-95"
          >
            ➕ เพิ่มหนังสือ
          </button>
        )}
      </div>

      <SubNav />

      {view === 'ADMIN_BOOKS' && (
        <div className="space-y-3">
          {books.map(book => (
            <div key={book.id} className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <img src={book.coverImage} className="w-12 h-16 rounded-lg object-cover" />
              <div className="flex-1">
                <div className="font-bold text-slate-800 text-sm">{book.title}</div>
                <div className="text-[10px] text-slate-400">{book.author} | ID: {book.id}</div>
              </div>
              <span className={`px-2 py-1 rounded-lg text-[9px] font-bold ${
                book.status === BookStatus.AVAILABLE ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {book.status === BookStatus.AVAILABLE ? 'ว่าง' : 'ถูกยืม'}
              </span>
            </div>
          ))}
        </div>
      )}

      {view === 'ADMIN_BORROWED' && (
        <div className="space-y-3">
          {transactions.filter(t => t.status === 'BORROWED').length === 0 ? (
            <p className="text-center text-slate-400 py-10">ไม่มีรายการค้างส่ง</p>
          ) : (
            transactions.filter(t => t.status === 'BORROWED').map(t => (
              <div key={t.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="flex justify-between items-start">
                  <div className="font-bold text-slate-800 text-sm">📖 {t.book?.title}</div>
                  <span className="text-[10px] text-blue-500 font-bold bg-blue-50 px-2 py-0.5 rounded-full">กำลังยืม</span>
                </div>
                <div className="text-xs text-slate-500 flex justify-between">
                  <span>ผู้ยืม: <span className="text-slate-700 font-medium">{t.user?.name}</span></span>
                  <span>{new Date(t.borrowDate).toLocaleDateString('th-TH')}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {view === 'ADMIN_USERS' && (
        <div className="space-y-3">
          {users.map(u => (
            <div key={u.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-xl">
                {u.role === Role.ADMIN ? '👑' : '👤'}
              </div>
              <div className="flex-1">
                <div className="font-bold text-slate-800 text-sm">{u.name}</div>
                <div className="text-[10px] text-slate-400">ID: {u.id} | @{u.username} • {u.role === Role.ADMIN ? 'ผู้ดูแลระบบ' : 'สมาชิก'}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'ADMIN_SCHEMA' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">ER-Diagram (Entity Relationship)</h3>
            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="font-bold text-blue-800">TABLE: users</div>
                <div>- id (PK)</div>
                <div>- name</div>
                <div>- username (Unique)</div>
                <div>- password</div>
                <div>- role</div>
              </div>
              <div className="flex justify-center text-slate-300">│</div>
              <div className="flex justify-between items-center px-4">
                <div className="text-[10px] text-slate-400">1 : N (UserId)</div>
                <div className="text-[10px] text-slate-400">1 : N (BookId)</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-100">
                <div className="font-bold text-purple-800">TABLE: transactions</div>
                <div>- id (PK)</div>
                <div>- userId (FK -> users.id)</div>
                <div>- bookId (FK -> books.id)</div>
                <div>- borrowDate</div>
                <div>- returnDate</div>
                <div>- status</div>
              </div>
              <div className="flex justify-center text-slate-300">│</div>
              <div className="p-3 bg-green-50 rounded-xl border border-green-100">
                <div className="font-bold text-green-800">TABLE: books</div>
                <div>- id (PK)</div>
                <div>- title</div>
                <div>- author</div>
                <div>- category</div>
                <div>- status</div>
                <div>- coverImage</div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-6 rounded-3xl text-white text-[10px] overflow-x-auto font-mono">
            <p className="text-slate-400 mb-2">// SQL Creation Script (2.1.3)</p>
            <p>CREATE TABLE users (id PK, name, username, ...);</p>
            <p>CREATE TABLE books (id PK, title, author, ...);</p>
            <p>CREATE TABLE transactions (id PK, userId FK, bookId FK, ...);</p>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-[3rem] p-8 space-y-6 animate-in slide-in-from-bottom">
            <h3 className="text-xl font-bold text-slate-800">เพิ่มรายการหนังสือใหม่</h3>
            <form onSubmit={handleAddBook} className="space-y-4">
              <input 
                type="text" placeholder="ชื่อหนังสือ" 
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
                value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})}
              />
              <input 
                type="text" placeholder="ชื่อผู้แต่ง" 
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
                value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})}
              />
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 font-bold text-slate-400">ยกเลิก</button>
                <button type="submit" className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100">บันทึก</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
