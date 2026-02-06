
import React from 'react';
import { User, Role, AppView } from '../types';

interface NavbarProps {
  user: User;
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, currentView, onViewChange, onLogout }) => {
  const isAdmin = user.role === Role.ADMIN;

  const NavItem = ({ view, label, icon }: { view: AppView, label: string, icon: string }) => (
    <button
      onClick={() => onViewChange(view)}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
        currentView === view ? 'text-blue-600' : 'text-slate-400'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs">{label}</span>
    </button>
  );

  return (
    <>
      {/* Top Navbar for Desktop/Header */}
      <header className="bg-white shadow-sm border-b px-4 py-3 sticky top-0 z-50 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 text-white p-1.5 rounded-lg">
            <span className="text-xl font-bold">📚</span>
          </div>
          <h1 className="font-bold text-lg text-slate-800">Library Pro</h1>
        </div>
        <button 
          onClick={onLogout}
          className="text-sm text-red-500 font-medium hover:bg-red-50 px-3 py-1.5 rounded-full"
        >
          ออกจากระบบ
        </button>
      </header>

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 h-16 flex items-center justify-around px-2 shadow-lg z-50 md:hidden">
        <NavItem view="HOME" label="หน้าหลัก" icon="🏠" />
        <NavItem view="BOOKS" label="หนังสือ" icon="📖" />
        <NavItem view="HISTORY" label="ประวัติ" icon="📋" />
        {isAdmin && <NavItem view="ADMIN_BOOKS" label="จัดการ" icon="⚙️" />}
      </nav>
    </>
  );
};

export default Navbar;
