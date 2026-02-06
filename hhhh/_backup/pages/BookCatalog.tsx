
import React, { useState, useEffect } from 'react';
import { dbService } from '../dbService';
import { Book, BookStatus, User } from '../types';

interface BookCatalogProps {
  user: User;
}

const BookCatalog: React.FC<BookCatalogProps> = ({ user }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [borrowModal, setBorrowModal] = useState<Book | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchBooks = () => {
    const data = dbService.getBooks();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleBorrow = () => {
    if (!borrowModal) return;
    try {
      dbService.borrowBook(user.id, borrowModal.id);
      setSuccess(`ยืมหนังสือ "${borrowModal.title}" เรียบร้อยแล้ว`);
      setBorrowModal(null);
      fetchBooks();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
      setBorrowModal(null);
      setTimeout(() => setError(''), 3000);
    }
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(search.toLowerCase()) || 
    b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-800">รายการหนังสือ</h2>
        <div className="relative">
          <input 
            type="text" 
            placeholder="ค้นหาหนังสือ หรือชื่อผู้แต่ง..."
            className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="absolute left-3.5 top-3.5 grayscale">🔍</span>
        </div>
      </div>

      {success && (
        <div className="bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2">
          <span>✅</span> {success}
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2">
          <span>⚠️</span> {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {filteredBooks.map(book => (
          <div key={book.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img src={book.coverImage} className="w-full h-full object-cover" alt={book.title} />
              <div className="absolute top-3 left-3">
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm ${
                  book.status === BookStatus.AVAILABLE ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {book.status === BookStatus.AVAILABLE ? 'ว่าง' : 'ถูกยืม'}
                </span>
              </div>
            </div>
            <div className="p-3 flex-1 flex flex-col">
              <h4 className="font-bold text-slate-800 text-sm line-clamp-2 leading-tight mb-1">{book.title}</h4>
              <p className="text-[11px] text-slate-400 mb-3">{book.author}</p>
              
              <button
                disabled={book.status !== BookStatus.AVAILABLE}
                onClick={() => setBorrowModal(book)}
                className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                  book.status === BookStatus.AVAILABLE 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {book.status === BookStatus.AVAILABLE ? 'ยืมหนังสือ' : 'ไม่สามารถยืมได้'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {borrowModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-[3rem] p-8 space-y-6 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-center">
              <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold text-slate-800">ยืนยันการยืมหนังสือ</h3>
              <p className="text-slate-500 text-sm">คุณแน่ใจว่าต้องการยืมหนังสือเล่มนี้ใช่หรือไม่?</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-3xl flex gap-4 items-center">
              <img src={borrowModal.coverImage} className="w-16 h-20 rounded-xl shadow-sm" />
              <div>
                <div className="font-bold text-slate-800">{borrowModal.title}</div>
                <div className="text-xs text-slate-500">{borrowModal.author}</div>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => setBorrowModal(null)}
                className="flex-1 py-4 rounded-2xl bg-slate-100 text-slate-600 font-bold active:scale-95 transition-all"
              >
                ยกเลิก
              </button>
              <button 
                onClick={handleBorrow}
                className="flex-1 py-4 rounded-2xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all"
              >
                ยืนยันการยืม
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookCatalog;
