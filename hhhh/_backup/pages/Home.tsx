
import React, { useEffect, useState } from 'react';
import { User, AppView, BookStatus, Book } from '../types';
import { dbService } from '../dbService';

interface HomeProps {
  user: User;
  onViewChange: (view: AppView) => void;
}

const Home: React.FC<HomeProps> = ({ user, onViewChange }) => {
  const [stats, setStats] = useState({ total: 0, available: 0, borrowed: 0 });
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);

  useEffect(() => {
    const books = dbService.getBooks();
    setStats({
      total: books.length,
      available: books.filter(b => b.status === BookStatus.AVAILABLE).length,
      borrowed: books.filter(b => b.status === BookStatus.BORROWED).length
    });
    setFeaturedBooks(books.slice(0, 2));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-800">ยินดีต้อนรับ 👋</h2>
        <p className="text-slate-500 font-medium">{user.name}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
          <span className="text-2xl mb-1">📚</span>
          <span className="text-lg font-bold text-slate-800">{stats.total}</span>
          <span className="text-[10px] text-slate-400 font-bold">ทั้งหมด</span>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
          <span className="text-2xl mb-1">✅</span>
          <span className="text-lg font-bold text-green-600">{stats.available}</span>
          <span className="text-[10px] text-slate-400 font-bold">ว่าง</span>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
          <span className="text-2xl mb-1">🔖</span>
          <span className="text-lg font-bold text-blue-600">{stats.borrowed}</span>
          <span className="text-[10px] text-slate-400 font-bold">ถูกยืม</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-800 text-lg">เมนูแนะนำ</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => onViewChange('BOOKS')}
            className="bg-blue-600 text-white p-6 rounded-[2.5rem] flex flex-col items-start justify-between h-40 shadow-xl shadow-blue-100"
          >
            <span className="text-3xl">📖</span>
            <div className="text-left">
              <div className="font-bold text-lg">ยืมหนังสือ</div>
              <div className="text-xs text-blue-100">รายการหนังสือทั้งหมด</div>
            </div>
          </button>
          <button 
            onClick={() => onViewChange('HISTORY')}
            className="bg-slate-800 text-white p-6 rounded-[2.5rem] flex flex-col items-start justify-between h-40 shadow-xl shadow-slate-200"
          >
            <span className="text-3xl">📋</span>
            <div className="text-left">
              <div className="font-bold text-lg">ประวัติ/คืน</div>
              <div className="text-xs text-slate-400">ประวัติการยืมคืน</div>
            </div>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 text-lg">หนังสือใหม่</h3>
        <div className="space-y-3">
          {featuredBooks.map(book => (
            <div key={book.id} className="bg-white p-4 rounded-2xl flex gap-4 border border-slate-100 shadow-sm">
              <img src={book.coverImage} className="w-16 h-20 object-cover rounded-xl" alt={book.title} />
              <div className="flex-1 py-1">
                <div className="font-bold text-slate-800 line-clamp-1">{book.title}</div>
                <div className="text-xs text-slate-400 mb-2">{book.author}</div>
                <div className={`text-[10px] inline-block px-2 py-0.5 rounded-full font-bold ${
                  book.status === BookStatus.AVAILABLE ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {book.status === BookStatus.AVAILABLE ? 'ว่าง' : 'ถูกยืมแล้ว'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
