import { useState } from 'react';
import { 
  BookOpen, Users, ClipboardCheck, 
  CreditCard, Search, Sparkles 
} from 'lucide-react';

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('quran');

  const tabs = [
    { id: 'quran', label: "Qur'an Progress", icon: BookOpen },
    { id: 'attendance', label: "Today's Attendance", icon: ClipboardCheck },
    { id: 'classes', label: "Today's Classes", icon: Users },
    { id: 'finance', label: "Fees Collected", icon: CreditCard },
  ];

  return (
    <div className="iqra-mockup-wrapper">
      <div className="iqra-mockup-screen">
        {/* Browser Shell Bar */}
        <div className="iqra-mockup-bar">
          <div className="flex items-center gap-3">
            <div className="iqra-mockup-dots">
              <span className="iqra-mockup-dot red"></span>
              <span className="iqra-mockup-dot yellow"></span>
              <span className="iqra-mockup-dot green"></span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded bg-[#F8FAFC] text-[11px] text-slate-500 border border-[#E2E8F0] font-mono">
              <span className="text-teal-600 font-semibold">https://</span>iqrahub.so/dashboard
            </div>
          </div>

          {/* Interactive Preview View Switcher */}
          <div className="flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-lg border border-[#E2E8F0]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-[#0B1023] shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Icon size={13} className={activeTab === tab.id ? 'text-teal-600' : ''} />
                  <span className="hidden md:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashboard Preview Inner Canvas - EXACT MATCH TO DASHBOARD .content & .panel */}
        <div className="p-4 sm:p-6 lg:p-8 bg-[#F8FAFC] text-[#0F172A]">
          {/* Top Bar inside mockup */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-widest text-[#94A3B8]">
                TODAY · 20 SEPTEMBER 2026
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-0.5">
                Good morning, Administrator
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Here is what is happening at your madrasa today.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-[#E2E8F0] text-xs text-slate-500">
                <Search size={14} className="text-slate-400" />
                <span>Search students, classes, teachers...</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#F0FDFA] text-teal-700 border border-teal-200">
                <Sparkles size={13} className="text-[#D4AF37]" />
                Live Sync
              </span>
            </div>
          </div>

          {/* Dynamic Content based on active preview tab */}
          <div className="mt-6">
            {activeTab === 'quran' && (
              <div className="space-y-6">
                {/* 4 KPI cards - Matching dashboard .kpi-card */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF1FF] text-blue-600 flex items-center justify-center font-bold text-sm">
                      <Users size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#64748B] m-0">Total Students</p>
                      <strong className="text-lg font-bold text-[#0F172A] block leading-tight">486</strong>
                      <span className="text-[10px] text-teal-600 font-medium">+18 this month</span>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F0FDFA] text-teal-600 flex items-center justify-center font-bold text-sm">
                      <BookOpen size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#64748B] m-0">Lessons Today</p>
                      <strong className="text-lg font-bold text-[#0F172A] block leading-tight">184</strong>
                      <span className="text-[10px] text-teal-600 font-medium">Across 8 halaqahs</span>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF8EF] text-emerald-600 flex items-center justify-center font-bold text-sm">
                      <ClipboardCheck size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#64748B] m-0">Today's Attendance</p>
                      <strong className="text-lg font-bold text-[#0F172A] block leading-tight">91%</strong>
                      <span className="text-[10px] text-emerald-600 font-medium">442 present</span>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#FFF3DF] text-amber-600 flex items-center justify-center font-bold text-sm">
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#64748B] m-0">Fees Collected</p>
                      <strong className="text-lg font-bold text-[#0F172A] block leading-tight">$8,420</strong>
                      <span className="text-[10px] text-amber-600 font-medium">$4,820 outstanding</span>
                    </div>
                  </div>
                </div>

                {/* Qur'an Student Cards - Matching Dashboard student progress */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#EDF1F5]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#1D4ED8] font-extrabold flex items-center justify-center text-xs">
                          AM
                        </span>
                        <div>
                          <strong className="text-xs font-bold text-[#1E293B] block">Ayaan Mohamed</strong>
                          <span className="text-[10px] text-[#94A3B8]">Juz Amma A · Juz 30</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D]">
                        Very Good
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Current Surah</span>
                        <strong className="text-[#334155]">Surah Al-Mulk</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Memorization</span>
                        <strong className="text-teal-700 font-mono">78%</strong>
                      </div>
                      <div className="w-full bg-[#E9EEF4] h-1.5 rounded-full overflow-hidden mt-1">
                        <div className="bg-[#0D9488] h-full rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#EDF1F5]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#DCFCE7] text-[#166534] font-extrabold flex items-center justify-center text-xs">
                          AA
                        </span>
                        <div>
                          <strong className="text-xs font-bold text-[#1E293B] block">Abdirahman Ali</strong>
                          <span className="text-[10px] text-[#94A3B8]">Surah Al-Baqarah · Juz 2</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#DBEAFE] text-[#2563EB]">
                        On Track
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Current Surah</span>
                        <strong className="text-[#334155]">Surah Al-Baqarah</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Memorization</span>
                        <strong className="text-teal-700 font-mono">64%</strong>
                      </div>
                      <div className="w-full bg-[#E9EEF4] h-1.5 rounded-full overflow-hidden mt-1">
                        <div className="bg-[#0D9488] h-full rounded-full" style={{ width: '64%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#EDF1F5]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-[#FFEDD5] text-[#C2410C] font-extrabold flex items-center justify-center text-xs">
                          MH
                        </span>
                        <div>
                          <strong className="text-xs font-bold text-[#1E293B] block">Maryan Hassan</strong>
                          <span className="text-[10px] text-[#94A3B8]">Juz Amma A · Juz 30</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#FFEDD5] text-[#C2410C]">
                        Needs Revision
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Current Surah</span>
                        <strong className="text-[#334155]">Surah An-Naba</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Memorization</span>
                        <strong className="text-teal-700 font-mono">71%</strong>
                      </div>
                      <div className="w-full bg-[#E9EEF4] h-1.5 rounded-full overflow-hidden mt-1">
                        <div className="bg-[#0D9488] h-full rounded-full" style={{ width: '71%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="bg-white p-5 rounded-lg border border-[#E2E8F0] shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="flex flex-col items-center justify-center text-center p-3">
                    <div className="w-32 h-32 rounded-full border-8 border-emerald-500 flex flex-col items-center justify-center bg-emerald-50/40">
                      <strong className="text-2xl font-black text-[#0F172A]">91%</strong>
                      <span className="text-[10px] text-[#64748B] font-bold">Present Today</span>
                    </div>
                    <span className="text-xs text-slate-500 mt-3 font-medium">442 of 486 students present</span>
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg border border-[#EDF1F5] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                          <span>Present</span>
                        </div>
                        <strong className="text-[#0F172A]">442</strong>
                      </div>
                      <div className="p-3 rounded-lg border border-[#EDF1F5] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                          <span>Absent</span>
                        </div>
                        <strong className="text-[#0F172A]">21</strong>
                      </div>
                      <div className="p-3 rounded-lg border border-[#EDF1F5] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                          <span>Late</span>
                        </div>
                        <strong className="text-[#0F172A]">14</strong>
                      </div>
                      <div className="p-3 rounded-lg border border-[#EDF1F5] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                          <span>Excused</span>
                        </div>
                        <strong className="text-[#0F172A]">9</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'classes' && (
              <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="bg-[#FBFCFD] text-[#94A3B8] border-b border-[#EDF1F5]">
                      <th className="py-2.5 px-4 font-bold uppercase text-[10px]">Class</th>
                      <th className="py-2.5 px-4 font-bold uppercase text-[10px]">Teacher</th>
                      <th className="py-2.5 px-4 font-bold uppercase text-[10px]">Level</th>
                      <th className="py-2.5 px-4 font-bold uppercase text-[10px]">Students</th>
                      <th className="py-2.5 px-4 font-bold uppercase text-[10px]">Time</th>
                      <th className="py-2.5 px-4 font-bold uppercase text-[10px]">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF1F5]">
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#334155]">Juz Amma A</td>
                      <td className="py-3 px-4 text-slate-600">Ustadh Ahmed</td>
                      <td className="py-3 px-4 text-slate-600">Juz Amma</td>
                      <td className="py-3 px-4 text-slate-600">24</td>
                      <td className="py-3 px-4 text-slate-600">08:00 AM</td>
                      <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DCFCE7] text-[#15803D]">Active</span></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#334155]">Surah Al-Baqarah</td>
                      <td className="py-3 px-4 text-slate-600">Ustadha Maryan</td>
                      <td className="py-3 px-4 text-slate-600">Advanced</td>
                      <td className="py-3 px-4 text-slate-600">18</td>
                      <td className="py-3 px-4 text-slate-600">09:30 AM</td>
                      <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DBEAFE] text-[#2563EB]">Starting soon</span></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#334155]">Tajweed Beginners</td>
                      <td className="py-3 px-4 text-slate-600">Ustadh Yusuf</td>
                      <td className="py-3 px-4 text-slate-600">Foundation</td>
                      <td className="py-3 px-4 text-slate-600">32</td>
                      <td className="py-3 px-4 text-slate-600">11:00 AM</td>
                      <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F1F5F9] text-slate-600">Scheduled</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'finance' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm">
                  <span className="text-xs text-[#64748B]">Collected This Month</span>
                  <div className="text-2xl font-bold text-emerald-600 mt-1">$8,420</div>
                  <span className="text-[11px] text-[#94A3B8]">Target: $13,240 (64%)</span>
                </div>
                <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm">
                  <span className="text-xs text-[#64748B]">Outstanding Balances</span>
                  <div className="text-2xl font-bold text-amber-600 mt-1">$4,820</div>
                  <span className="text-[11px] text-[#94A3B8]">Across 38 students</span>
                </div>
                <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm">
                  <span className="text-xs text-[#64748B]">Collection Rate</span>
                  <div className="text-2xl font-bold text-teal-700 mt-1">94.2%</div>
                  <span className="text-[11px] text-[#94A3B8]">On-time monthly average</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
