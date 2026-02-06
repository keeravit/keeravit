
import React, { useState } from 'react';
import { dbService } from '../dbService';
import { User, Role } from '../types';

interface RegisterProps {
  onBack: () => void;
}

const Register: React.FC<RegisterProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.username || !formData.password || !formData.confirmPassword) {
      setError('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('รหัสผ่านไม่ตรงกัน');
      return;
    }

    const users = dbService.getUsers();
    if (users.find(u => u.username === formData.username)) {
      setError('ชื่อผู้ใช้นี้ถูกใช้งานแล้ว');
      return;
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      username: formData.username,
      password: formData.password,
      role: Role.USER
    };

    dbService.saveUser(newUser);
    setSuccess(true);
    setTimeout(() => onBack(), 2000);
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center space-y-4">
          <div className="text-6xl">✅</div>
          <h2 className="text-2xl font-bold text-slate-800">สมัครสมาชิกสำเร็จ!</h2>
          <p className="text-slate-500">กำลังพาคุณกลับไปที่หน้าเข้าสู่ระบบ...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
        <button onClick={onBack} className="mb-6 text-slate-500 flex items-center gap-1 font-medium">
          ← กลับหน้าเข้าสู่ระบบ
        </button>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-2">สมัครสมาชิกใหม่</h2>
        <p className="text-slate-500 mb-8">กรอกข้อมูลเพื่อสร้างบัญชีผู้ใช้งานห้องสมุด</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm border border-red-100">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="เช่น นายมานะ รักดี"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">ชื่อผู้ใช้งาน</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Username"
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">รหัสผ่าน</label>
            <input
              type="password"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Password"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">ยืนยันรหัสผ่าน</label>
            <input
              type="password"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-800 text-white font-bold py-4 rounded-xl mt-4 active:scale-95 transition-all shadow-lg"
          >
            ลงชื่อสมัครสมาชิก
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
