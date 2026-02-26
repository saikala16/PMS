

import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, Briefcase, 
  Settings, LogOut, Menu, X, GraduationCap, CheckCircle, Search, Bell, ChevronDown
} from 'lucide-react';

const SuperClearDashboard = () => {
  const [isOpen, setIsOpen] = useState(true);

  const stats = [
    { id: 1, name: 'Total Students', value: '1,240', icon: Users, color: 'text-blue-400' },
    { id: 2, name: 'Placed', value: '892', icon: CheckCircle, color: 'text-green-400' },
    { id: 3, name: 'Companies', value: '45', icon: Briefcase, color: 'text-purple-400' },
    { id: 4, name: 'Avg Package', value: '8.5 LPA', icon: GraduationCap, color: 'text-orange-400' },
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed flex font-sans selection:bg-indigo-500 selection:text-white"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2070')" }}
    >
      {/* Heavy Overlay for Max Readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/60 to-slate-950/80 backdrop-blur-[4px] z-0"></div>

      {/* --- SIDEBAR --- */}
      <aside className={`relative z-20 transition-all duration-500 ${isOpen ? 'w-72' : 'w-20'} 
        bg-black/40 backdrop-blur-2xl border-r border-white/10 text-white flex flex-col`}>
        
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          {isOpen && <span className="text-2xl font-black tracking-tighter text-indigo-400 drop-shadow-md">🎓 PLACEMENT PORTAL</span>}
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-white/10 rounded-xl transition">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {[
            { name: 'Dashboard', icon: LayoutDashboard, active: true },
            { name: 'Students', icon: Users },
            { name: 'Job Drives', icon: Briefcase },
            { name: 'Reports', icon: GraduationCap },
          ].map((item) => (
            <div key={item.name} className={`flex items-center p-3.5 rounded-2xl cursor-pointer transition-all duration-300 ${
              item.active ? 'bg-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.4)] text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'
            }`}>
              <item.icon size={22} className={item.active ? 'drop-shadow-md' : ''} />
              {isOpen && <span className="ml-4 font-bold tracking-wide drop-shadow-sm">{item.name}</span>}
            </div>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10">
          <button className="flex items-center w-full text-red-400 hover:text-red-300 font-bold p-2 transition group">
            <LogOut size={20} />
            {isOpen && <span className="ml-4">Logout</span>}
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="relative z-10 flex-1 overflow-y-auto p-6 md:p-10">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black text-white drop-shadow-2xl tracking-tight">University Dashboard</h1>
            <p className="text-indigo-300 font-bold text-lg drop-shadow-md mt-1">Ready for today's placements? 🚀</p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="bg-black/30 backdrop-blur-xl border border-white/20 p-2 rounded-2xl px-5 shadow-2xl flex items-center gap-3">
                <Search size={18} className="text-indigo-400" />
                <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-white font-medium placeholder:text-white/30 w-48" />
             </div>
             <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white border border-white/20 shadow-lg cursor-pointer hover:scale-105 transition">
                <Bell size={20} />
             </div>
          </div>
        </header>

        {/* Stats Grid - High Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((item) => (
            <div key={item.id} className="bg-slate-900/50 backdrop-blur-3xl border border-white/20 p-7 rounded-[2.5rem] shadow-2xl hover:border-indigo-500/50 transition-all duration-500 group">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-white/50 text-xs font-black uppercase tracking-[0.2em] mb-1">{item.name}</p>
                  <h3 className="text-4xl font-black text-white drop-shadow-md group-hover:text-indigo-300 transition-colors">{item.value}</h3>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 group-hover:bg-indigo-500/20 transition-colors">
                   <item.icon size={28} className={`${item.color} drop-shadow-lg`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Data Table Container */}
        <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-white tracking-tight drop-shadow-md">Live Recruitment Status</h3>
            <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full font-bold text-sm border border-white/20 transition">View Full Report</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-3">
              <thead>
                <tr className="text-indigo-400 text-sm font-black uppercase tracking-widest">
                  <th className="px-6 pb-4">Company Name</th>
                  <th className="px-6 pb-4">Job Role</th>
                  <th className="px-6 pb-4">Status</th>
                  <th className="px-6 pb-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Google", role: "SDE-1", status: "Ongoing", color: "bg-green-500" },
                  { name: "Microsoft", role: "UI Designer", status: "Closing", color: "bg-red-500" },
                  { name: "Netflix", role: "Data Scientist", status: "Upcoming", color: "bg-orange-500" },
                    { name: "Infosys", role: "Data Scientist", status: "Upcoming", color: "bg-orange-500" },
                      { name: "Amazon", role: "Data Scientist", status: "Upcoming", color: "bg-orange-500" },
                ].map((row, i) => (
                  <tr key={i} className="group bg-white/5 hover:bg-white/10 transition-all duration-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl">
                    <td className="py-5 px-6 rounded-l-3xl">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-white shadow-lg">{row.name[0]}</div>
                        <span className="font-black text-white text-lg drop-shadow-sm">{row.name}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 font-bold text-white/70">{row.role}</td>
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${row.color} animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.5)]`}></div>
                        <span className="font-black text-white text-xs uppercase tracking-wider">{row.status}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-right rounded-r-3xl">
                      <button className="bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2 rounded-xl font-black text-xs transition shadow-lg active:scale-95">MANAGE</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SuperClearDashboard;