
import React, { useState, useEffect } from 'react';
import { dbService } from '../dbService';
import { Transaction, User, Book } from '../types';

interface HistoryProps {
  user: User;
}

const History: React.FC<HistoryProps> = ({ user }) => {
  const [history, setHistory] = useState<any[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'BORROWED' | 'RETURNED'>('ALL');

  const fetchHistory = () => {
    const transactions = dbService.getTransactions();
    const books = dbService.getBooks();
    
    const userHistory = transactions
      .filter(t => t.userId === user.id)
      .map(t => {
        const book = books.find(b => b.id === t.bookId);
        return { ...t, book };
      })
      .sort((a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime());
    
    setHistory(userHistory);
  };

  useEffect(() => {
    fetchHistory();
  }, [user.id]);

  const handleReturn = (transId: string) => {
    if (window.confirm('คุณต้องการคืนหนังสือเล่มนี้ใช่หรือไม่?')) {
      dbService.returnBook(transId);
      fetchHistory();
    }
  };

  const filteredHistory = history.filter(h => {
    if (filter === 'ALL') return true;
    return h.status === filter;
  });

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-800">ประวัติการยืม-คืน</h2>
        <div className="flex gap-2">
          {['ALL', 'BORROWED', 'RETURNED'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                filter === f ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-400 border border-slate-200'
              }`}
            >
              {f === 'ALL' ? 'ทั้งหมด' : f === 'BORROWED' ? 'ที่ยังไม่คืน' : 'คืนแล้ว'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="text-4xl mb-2">📥</div>
            <p className="text-slate-400 font-medium">ยังไม่มีประวัติการทำรายการ</p>
          </div>
        ) : (
          filteredHistory.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
              <div className="flex gap-4 items-start">
                <img src={item.book?.coverImage} className="w-16 h-20 rounded-xl object-cover shadow-sm" />
                <div className="flex-1 space-y-1">
                  <h4 className="font-bold text-slate-800 leading-tight">{item.book?.title || 'หนังสือที่ถูกลบไปแล้ว'}</h4>
                  <div className="text-[10px] text-slate-400 flex flex-col">
                    <span>📅 วันที่ยืม: {new Date(item.borrowDate).toLocaleDateString('th-TH')}</span>
                    {item.returnDate && (
                      <span className="text-green-500 font-bold">✅ วันที่คืน: {new Date(item.returnDate).toLocaleDateString('th-TH')}</span>
                    )}
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                  item.status === 'BORROWED' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                }`}>
                  {item.status === 'BORROWED' ? 'กำลังยืม' : 'คืนแล้ว'}
                </div>
              </div>

              {item.status === 'BORROWED' && (
                <button
                  onClick={() => handleReturn(item.id)}
                  className="w-full py-3 bg-slate-800 text-white rounded-2xl text-xs font-bold active:scale-95 transition-all shadow-lg shadow-slate-200"
                >
                  ทำรายการคืนหนังสือ
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
