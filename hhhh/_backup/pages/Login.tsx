import React, { useState } from 'react';
import { dbService } from '../dbService';
import { User, Role } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onGoToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onGoToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    const users = dbService.getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      if (isAdminMode && user.role !== Role.ADMIN) {
        setError('บัญชีนี้ไม่มีสิทธิ์เข้าสู่ระบบผู้ดูแลระบบ');
        return;
      }
      onLogin(user);
    } else {
      setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <div className="w-full bg-white rounded-[3rem] shadow-2xl p-10 border border-slate-100 overflow-hidden relative">
        {/* Admin Badge */}
        {isAdminMode && (
          <div className="absolute top-0 right-0 bg-slate-800 text-white px-6 py-2 rounded-bl-3xl text-[10px] font-bold tracking-widest uppercase">
            Admin Mode
          </div>
        )}

        <div className="text-center mb-8">
          <div className="inline-block bg-blue-50 p-5 rounded-[2rem] mb-4">
            <span className="text-5xl">{isAdminMode ? '🔐' : '📖'}</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800">
            {isAdminMode ? 'ผู้ดูแลระบบ' : 'เข้าสู่ระบบ'}
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            {isAdminMode ? 'การเข้าสู่ระบบสำหรับการจัดการ' : 'ยินดีต้อนรับสู่ห้องสมุดดิจิทัล'}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-600 px-4 py-3 rounded-xl text-xs font-bold animate-bounce">
              ⚠️ {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 ml-1 uppercase tracking-wider">Username</label>
            <input
              type="text"
              className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none transition-all font-medium"
              placeholder="กรอกชื่อผู้ใช้งาน"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 ml-1 uppercase tracking-wider">Password</label>
            <input
              type="password"
              className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none transition-all font-medium"
              placeholder="กรอกรหัสผ่าน"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className={`w-full text-white font-bold py-5 rounded-2xl shadow-xl transition-all active:scale-95 ${
              isAdminMode ? 'bg-slate-800 shadow-slate-200' : 'bg-blue-600 shadow-blue-100 hover:bg-blue-700'
            }`}
          >
            {isAdminMode ? 'ยืนยันตัวตนผู้ดูแล' : 'เข้าสู่ระบบ'}
          </button>
        </form>

        <div className="mt-10 flex flex-col gap-4 text-center">
          <button 
            onClick={() => {
              setIsAdminMode(!isAdminMode);
              setError('');
            }}
            className="text-xs font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest"
          >
            {isAdminMode ? '← กลับไปเข้าสู่ระบบสมาชิก' : 'สำหรับผู้ดูแลระบบเท่านั้น →'}
          </button>
          
          {!isAdminMode && (
            <div className="text-sm text-slate-500">
              ยังไม่มีบัญชี? {' '}
              <button 
                onClick={onGoToRegister}
                className="text-blue-600 font-extrabold hover:underline"
              >
                สมัครสมาชิก
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
          Library Management System v1.0
        </p>
      </div>
    </div>
  );
};

export default Login;