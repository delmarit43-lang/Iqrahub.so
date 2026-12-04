import { useState, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell, ChevronDown, ChevronRight, CircleDollarSign, ClipboardCheck,
  GraduationCap, LayoutDashboard, LogOut, Menu, Moon, Plus, Search, Settings,
  Users, X, CreditCard, Layers3, Megaphone, BarChart3, UserRound, MessageSquareText,
  Globe,
} from 'lucide-react'
import {
  AttendancePage, QuranPage, StudentsPage, TeachersPage, ClassesPage,
  EvaluationsPage, ExamsPage, ParentsPage, AnnouncementsPage, FeesPage,
  ReportsPage, SettingsPage, StudentProfilePage,
} from './pages'
import {
  HomePage, FeaturesPage, SolutionsPage, PricingPage,
  AboutPage, ContactPage, RequestDemoPage, PrivacyPolicyPage, TermsPage
} from './website/pages/index.js'
import './App.css'

type Role = 'Admin' | 'Teacher' | 'Parent' | 'Student'

const translations: Record<'en' | 'ar', Record<string, string>> = {
  en: {
    'Dashboard': 'Dashboard',
    'Students': 'Students',
    'My Students': 'My Students',
    'My Children': 'My Children',
    'My Progress': 'My Progress',
    'Teachers': 'Teachers',
    'Classes': 'Classes',
    'Attendance': 'Attendance',
    'Qur’an Progress': 'Qur’an Progress',
    'Evaluations': 'Evaluations',
    'Memorization': 'Memorization',
    'Revision': 'Revision',
    'Exams & Results': 'Exams & Results',
    'Parents': 'Parents',
    'Announcements': 'Announcements',
    'Fees & Payments': 'Fees & Payments',
    'Reports': 'Reports',
    'Settings': 'Settings',
    'Official Website': 'Official Website',
    'Search': 'Search students, classes, teachers...',
    'MAIN': 'MAIN',
    'MADRASAH': 'MADRASAH',
    'ACADEMIC': 'ACADEMIC',
    'COMMUNITY': 'COMMUNITY',
    'FINANCE': 'FINANCE',
    'REPORTS': 'REPORTS',
  },
  ar: {
    'Dashboard': 'لوحة التحكم',
    'Students': 'الطلاب',
    'My Students': 'طلابي',
    'My Children': 'أبنائي',
    'My Progress': 'تقدمي القرآني',
    'Teachers': 'المعلمون',
    'Classes': 'الحلقات والفصول',
    'Attendance': 'سجل الحضور',
    'Qur’an Progress': 'متابعة القرآن',
    'Evaluations': 'التقييمات',
    'Memorization': 'الحفظ الجديد',
    'Revision': 'المراجعة',
    'Exams & Results': 'الاختبارات والنتائج',
    'Parents': 'أولياء الأمور',
    'Announcements': 'الإعلانات',
    'Fees & Payments': 'الرسوم والمصروفات',
    'Reports': 'التقارير الإدارية',
    'Settings': 'الإعدادات',
    'Official Website': 'الموقع الرسمي',
    'Search': 'ابحث عن الطلاب، الحلقات، المعلمين...',
    'MAIN': 'الرئيسية',
    'MADRASAH': 'المدرسة',
    'ACADEMIC': 'الشؤون التعليمية',
    'COMMUNITY': 'المجتمع والأسرة',
    'FINANCE': 'المالية',
    'REPORTS': 'التقارير',
  }
}

const navItems = [
  { section: 'MAIN', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['Admin', 'Teacher', 'Parent', 'Student'] },
  { section: 'MADRASAH', label: 'Students', path: '/students', icon: Users, roles: ['Admin'] },
  { section: 'MADRASAH', label: 'My Students', path: '/students', icon: Users, roles: ['Teacher'] },
  { section: 'MADRASAH', label: 'My Children', path: '/children', icon: UserRound, roles: ['Parent'] },
  { section: 'MADRASAH', label: 'My Progress', path: '/student/progress', icon: Moon, roles: ['Student'] },
  { section: 'MADRASAH', label: 'Teachers', path: '/teachers', icon: GraduationCap, roles: ['Admin'] },
  { section: 'MADRASAH', label: 'Classes', path: '/classes', icon: Layers3, roles: ['Admin', 'Teacher'] },
  { section: 'ACADEMIC', label: 'Attendance', path: '/attendance', icon: ClipboardCheck, roles: ['Admin', 'Teacher'] },
  { section: 'ACADEMIC', label: 'Qur’an Progress', path: '/quran', icon: Moon, roles: ['Admin', 'Teacher', 'Parent', 'Student'] },
  { section: 'ACADEMIC', label: 'Evaluations', path: '/evaluations', icon: MessageSquareText, roles: ['Admin', 'Teacher'] },
  { section: 'ACADEMIC', label: 'Memorization', path: '/quran', icon: Moon, roles: ['Teacher', 'Parent', 'Student'] },
  { section: 'ACADEMIC', label: 'Revision', path: '/quran', icon: BookIcon, roles: ['Teacher', 'Parent', 'Student'] },
  { section: 'ACADEMIC', label: 'Exams & Results', path: '/exams', icon: BarChart3, roles: ['Admin', 'Teacher', 'Parent', 'Student'] },
  { section: 'COMMUNITY', label: 'Parents', path: '/parents', icon: UserRound, roles: ['Admin'] },
  { section: 'COMMUNITY', label: 'Announcements', path: '/announcements', icon: Megaphone, roles: ['Admin', 'Teacher', 'Parent', 'Student'] },
  { section: 'FINANCE', label: 'Fees & Payments', path: '/fees', icon: CreditCard, roles: ['Admin', 'Parent'] },
  { section: 'REPORTS', label: 'Reports', path: '/reports', icon: BarChart3, roles: ['Admin', 'Teacher', 'Parent', 'Student'] },
]

function Dashboard() {
  const navigate = useNavigate()
  return (
    <div className="content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">TODAY · 20 SEPTEMBER 2026</p>
          <h1>Good morning, Administrator</h1>
          <p>Here is what is happening at your madrasa today.</p>
        </div>
        <button className="primary-button" onClick={() => navigate('/quran')}>
          <Plus size={17} /> Quick action
        </button>
      </div>
      <section className="kpi-grid">
        {[
          ['Total Students', '486', '+18 this month', Users, 'blue'],
          ['Active Teachers', '24', 'All classes staffed', GraduationCap, 'purple'],
          ['Today’s Attendance', '91%', '442 present', ClipboardCheck, 'green'],
          ['Fees Collected', '$8,420', '$4,820 outstanding', CircleDollarSign, 'orange'],
        ].map(([label, value, detail, Icon, tone]) => (
          <article className="kpi-card" key={String(label)}>
            <div className={`kpi-icon ${tone}`}><Icon size={20} /></div>
            <div>
              <p>{String(label)}</p>
              <strong>{String(value)}</strong>
              <span>{String(detail)}</span>
            </div>
          </article>
        ))}
      </section>
      <section className="top-grid">
        <article className="panel attendance-panel">
          <div className="panel-heading">
            <div>
              <h2>Today’s Attendance</h2>
              <p>486 students expected</p>
            </div>
            <button className="text-button" onClick={() => navigate('/attendance')}>
              View attendance <ChevronRight size={16} />
            </button>
          </div>
          <div className="attendance-body">
            <div className="donut">
              <div>
                <strong>91%</strong>
                <span>Present</span>
              </div>
            </div>
            <div className="attendance-list">
              <div><span className="status-dot present" /><p>Present</p><strong>442</strong></div>
              <div><span className="status-dot absent" /><p>Absent</p><strong>21</strong></div>
              <div><span className="status-dot late" /><p>Late</p><strong>14</strong></div>
              <div><span className="status-dot excused" /><p>Excused</p><strong>9</strong></div>
            </div>
          </div>
        </article>
        <article className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <h2>Qur’an Progress</h2>
              <p>This week</p>
            </div>
          </div>
          <div className="progress-ring-row">
            <div className="progress-ring">
              <div>
                <strong>91%</strong>
                <span>On track</span>
              </div>
            </div>
            <div className="progress-stats">
              <div><strong>184</strong><span>New memorization</span></div>
              <div><strong>326</strong><span>Revision sessions</span></div>
              <div><strong>27</strong><span>Completed juz</span></div>
            </div>
          </div>
          <button className="panel-footer-button" onClick={() => navigate('/quran')}>
            View Qur’an progress <ChevronRight size={16} />
          </button>
        </article>
      </section>
      <section className="middle-grid">
        <article className="panel classes-panel">
          <div className="panel-heading">
            <div>
              <h2>Today’s Classes</h2>
              <p>3 classes scheduled</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Teacher</th>
                  <th>Level</th>
                  <th>Students</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Juz Amma A', 'Ustadh Ahmed', 'Juz Amma', '24', '08:00 AM', 'Active'],
                  ['Surah Al-Baqarah', 'Ustadha Maryan', 'Advanced', '18', '09:30 AM', 'Starting soon'],
                  ['Tajweed Beginners', 'Ustadh Yusuf', 'Foundation', '32', '11:00 AM', 'Scheduled'],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td key={index}>
                        {index === 5 ? (
                          <span className={`badge ${cell === 'Active' ? 'green' : 'blue'}`}>{cell}</span>
                        ) : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
        <article className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent Qur’an Activity</h2>
              <p>Latest lesson updates</p>
            </div>
          </div>
          <div className="activity-list">
            {[
              ['Ayaan Mohamed', 'Completed Juz Amma revision', '10 min', 'AM', 'mint'],
              ['Abdirahman Ali', 'Memorized Al-Mulk, Ayah 1–15', '24 min', 'AA', 'blue'],
              ['Maryan Hassan', 'Needs revision follow-up', '41 min', 'MH', 'peach']
            ].map((item) => (
              <button className="activity-row" key={item[0]}>
                <span className={`avatar ${item[4]}`}>{item[3]}</span>
                <span>
                  <strong>{item[0]}</strong>
                  <small>{item[1]}</small>
                </span>
                <time>{item[2]} ago</time>
              </button>
            ))}
          </div>
        </article>
      </section>
    </div>
  )
}

function RoleDashboard({ role }: { role: Role }) {
  const navigate = useNavigate()
  if (role === 'Admin') return <Dashboard />

  if (role === 'Teacher') {
    return (
      <div className="content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">TEACHER WORKSPACE · 20 SEPTEMBER 2026</p>
            <h1>Good morning, Ustadh Abdullahi</h1>
            <p>Here are your students and classes for today.</p>
          </div>
          <button className="primary-button" onClick={() => navigate('/quran')}>
            <Plus size={17} /> Record Lesson
          </button>
        </div>
        <section className="kpi-grid">
          <article className="kpi-card">
            <div className="kpi-icon blue"><Users size={20} /></div>
            <div>
              <p>My Students</p>
              <strong>74</strong>
              <span>Across 3 classes</span>
            </div>
          </article>
          <article className="kpi-card">
            <div className="kpi-icon purple"><Layers3 size={20} /></div>
            <div>
              <p>Today’s Classes</p>
              <strong>3</strong>
              <span>Next at 08:00 AM</span>
            </div>
          </article>
          <article className="kpi-card">
            <div className="kpi-icon green"><ClipboardCheck size={20} /></div>
            <div>
              <p>Attendance</p>
              <strong>93%</strong>
              <span>Average today</span>
            </div>
          </article>
          <article className="kpi-card">
            <div className="kpi-icon orange"><Moon size={20} /></div>
            <div>
              <p>Lessons Today</p>
              <strong>12</strong>
              <span>8 recorded</span>
            </div>
          </article>
        </section>
        <section className="top-grid">
          <article className="panel">
            <div className="panel-heading">
              <div>
                <h2>Today’s Classes</h2>
                <p>3 upcoming lessons</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Students</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Juz Amma A</strong></td>
                    <td>24</td>
                    <td>08:00 AM</td>
                    <td><span className="badge green">In progress</span></td>
                  </tr>
                  <tr>
                    <td><strong>Surah Al-Baqarah</strong></td>
                    <td>18</td>
                    <td>09:30 AM</td>
                    <td><span className="badge blue">Upcoming</span></td>
                  </tr>
                  <tr>
                    <td><strong>Juz 29 Revision</strong></td>
                    <td>32</td>
                    <td>11:00 AM</td>
                    <td><span className="badge blue">Upcoming</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
          <article className="panel">
            <div className="panel-heading">
              <div>
                <h2>Students Needing Attention</h2>
                <p>Neutral follow-up list</p>
              </div>
            </div>
            <div className="attention-list role-attention">
              <button>
                <span className="attention-icon amber"><Moon size={17} /></span>
                <span><strong>Maryan Hassan</strong><small>Revision follow-up</small></span>
                <ChevronRight size={17} />
              </button>
              <button>
                <span className="attention-icon red"><ClipboardCheck size={17} /></span>
                <span><strong>Yusuf Ahmed</strong><small>Recent absence</small></span>
                <ChevronRight size={17} />
              </button>
            </div>
          </article>
        </section>
      </div>
    )
  }

  if (role === 'Parent') {
    return (
      <div className="content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">PARENT DASHBOARD · THIS WEEK</p>
            <h1>Assalamu Alaikum, Hodan</h1>
            <p>Here is Ayaan’s progress and recent madrasa activity.</p>
          </div>
        </div>
        <section className="parent-child-grid">
          <article className="panel parent-child-card">
            <div className="student-progress-heading">
              <div className="student-cell">
                <span className="avatar avatar-blue">AM</span>
                <div>
                  <strong>Ayaan Mohamed Hassan</strong>
                  <small>Juz Amma A · Juz 30</small>
                </div>
              </div>
              <span className="badge green">Active</span>
            </div>
            <div className="parent-stats">
              <div><span>Attendance</span><strong>96%</strong></div>
              <div><span>Memorization</span><strong>78%</strong></div>
              <div><span>Revision</span><strong>92%</strong></div>
              <div><span>Evaluation</span><strong>Very Good</strong></div>
            </div>
          </article>
        </section>
        <section className="top-grid">
          <article className="panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Qur’an Lessons</h2>
                <p>Latest teacher updates</p>
              </div>
            </div>
            <div className="activity-list">
              <div className="activity-row">
                <span className="avatar mint">AM</span>
                <span><strong>Surah Al-Mulk</strong><small>Ayahs 1–20 · New Memorization</small></span>
                <time>Today</time>
              </div>
              <div className="activity-row">
                <span className="avatar blue">AM</span>
                <span><strong>Juz 30 Revision</strong><small>Excellent performance</small></span>
                <time>Yesterday</time>
              </div>
            </div>
          </article>
          <article className="panel">
            <div className="panel-heading">
              <div>
                <h2>Teacher Note</h2>
                <p>Ustadh Abdullahi Hassan</p>
              </div>
            </div>
            <div className="teacher-note">
              <Moon size={18} />
              <p>“Ayaan is progressing well. Continue daily revision and review verses 15–20.”</p>
            </div>
          </article>
        </section>
      </div>
    )
  }

  return (
    <div className="content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">STUDENT DASHBOARD · THIS WEEK</p>
          <h1>Assalamu Alaikum, Ayaan</h1>
          <p>Here is your Qur’an progress and upcoming class.</p>
        </div>
      </div>
      <section className="kpi-grid">
        <article className="kpi-card">
          <div className="kpi-icon blue"><Moon size={20} /></div>
          <div>
            <p>Memorization</p>
            <strong>78%</strong>
            <span>Surah Al-Mulk</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon green"><ClipboardCheck size={20} /></div>
          <div>
            <p>Attendance</p>
            <strong>96%</strong>
            <span>Excellent</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon purple"><BookIcon /></div>
          <div>
            <p>Revision</p>
            <strong>92%</strong>
            <span>This month</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon orange"><BarChart3 size={20} /></div>
          <div>
            <p>Latest Evaluation</p>
            <strong>Very Good</strong>
            <span>20 Sep 2026</span>
          </div>
        </article>
      </section>
      <section className="top-grid">
        <article className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <h2>My Qur’an Progress</h2>
              <p>Juz 30 · Surah Al-Mulk</p>
            </div>
          </div>
          <div className="progress-ring-row">
            <div className="progress-ring">
              <div>
                <strong>78%</strong>
                <span>Memorized</span>
              </div>
            </div>
            <div className="progress-stats">
              <div><strong>20</strong><span>Ayahs memorized</span></div>
              <div><strong>10</strong><span>Ayahs remaining</span></div>
              <div><strong>2</strong><span>Mistakes to review</span></div>
            </div>
          </div>
        </article>
        <article className="panel">
          <div className="panel-heading">
            <div>
              <h2>Upcoming Class</h2>
              <p>Juz Amma A</p>
            </div>
          </div>
          <div className="upcoming-class">
            <Layers3 size={22} />
            <div>
              <strong>Al-Mulk Revision</strong>
              <span>Tomorrow · 08:00 AM</span>
              <small>Ustadh Abdullahi Hassan</small>
            </div>
          </div>
        </article>
      </section>
    </div>
  )
}

function BookIcon() {
  return <Moon size={20} />
}

function LoginPage({ onLogin }: { onLogin: (role: Role) => void }) {
  const [role, setRole] = useState<Role>('Admin')
  const [rememberMe, setRememberMe] = useState(true)
  const navigate = useNavigate()

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    onLogin(role)
    navigate(role === 'Admin' ? '/dashboard' : role === 'Teacher' ? '/dashboard' : role === 'Parent' ? '/quran' : '/quran')
  }

  return (
    <main className="login-page">
      <section className="login-brand-container">
        <button
          type="button"
          onClick={() => navigate('/')}
          style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
          aria-label="IqraHub Home"
        >
          <img
            src="/iqrahub-logo-white.png"
            alt="IqraHub"
            className="login-main-logo"
          />
        </button>
      </section>

      <form className="login-card" onSubmit={submit}>
        <p className="eyebrow">PORTAL ACCESS</p>
        <h1>Sign in to IqraHub</h1>
        <p>Access your institutional workspace and records.</p>

        <label>
          Email address
          <input type="email" defaultValue="admin@iqrahub.so" required placeholder="admin@iqrahub.so" />
        </label>

        <label>
          Password
          <input type="password" defaultValue="password" required />
        </label>

        <label>
          Experience role
          <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
            <option value="Admin">Administrator (Principal / Management)</option>
            <option value="Teacher">Ustadh / Qur'an Teacher</option>
            <option value="Parent">Parent / Guardian</option>
            <option value="Student">Student (Tahfeez / Hifz)</option>
          </select>
        </label>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', margin: '2px 0' }}>
          <label style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '6px', cursor: 'pointer', fontWeight: 500, color: '#475569' }}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ width: '15px', height: '15px', accentColor: '#0F766E' }}
            />
            Remember me
          </label>
          <button
            type="button"
            onClick={() => alert('Password reset instructions have been dispatched to your institutional email.')}
            className="text-button"
            style={{ fontSize: '12px' }}
          >
            Forgot password?
          </button>
        </div>

        <button className="primary-button login-button" type="submit">Sign in to Platform</button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="text-button"
          style={{ marginTop: '4px', justifyContent: 'center', width: '100%', fontSize: '12px' }}
        >
          ← Back to Iqrahub.so Official Website
        </button>
      </form>
    </main>
  )
}

function SystemRedirect({ target }: { target: string }) {
  useEffect(() => {
    window.location.replace(target)
  }, [target])
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', fontFamily: 'sans-serif', background: '#F8FAFC', color: '#0F172A' }}>
      <p>Opening IqraHub System... <a href={target} style={{ color: '#1D4ED8', fontWeight: 600 }}>Click here if not redirected</a></p>
    </div>
  )
}

function App() {
  const [role, setRole] = useState<Role>(() => (localStorage.getItem('iqrahub-role') as Role) || 'Admin')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [lang, setLang] = useState<'en' | 'ar'>(() => (localStorage.getItem('iqrahub-lang') as 'en' | 'ar') || 'en')
  const location = useLocation()
  const navigate = useNavigate()
  const authenticated = localStorage.getItem('iqrahub-auth') === 'true'

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = () => {
    const nextLang = lang === 'en' ? 'ar' : 'en'
    localStorage.setItem('iqrahub-lang', nextLang)
    setLang(nextLang)
  }

  const t = (key: string): string => {
    return translations[lang]?.[key] || key
  }

  const login = (nextRole: Role) => {
    localStorage.setItem('iqrahub-auth', 'true')
    localStorage.setItem('iqrahub-role', nextRole)
    setRole(nextRole)
  }

  const logout = () => {
    localStorage.removeItem('iqrahub-auth')
    localStorage.removeItem('iqrahub-role')
    navigate('/login')
  }

  const publicRoutes: Record<string, React.ReactElement> = {
    '/': <HomePage />,
    '/features': <FeaturesPage />,
    '/solutions': <SolutionsPage />,
    '/pricing': <PricingPage />,
    '/about': <AboutPage />,
    '/contact': <ContactPage />,
    '/request-demo': <RequestDemoPage />,
    '/privacy-policy': <PrivacyPolicyPage />,
    '/terms': <TermsPage />,
  }

  if (publicRoutes[location.pathname]) {
    return publicRoutes[location.pathname]
  }

  const systemPathPrefixes = [
    '/system', '/login', '/dashboard', '/admin', '/teacher', '/parent', '/student',
    '/students', '/teachers', '/classes', '/attendance', '/quran', '/evaluations',
    '/exams', '/parents', '/announcements', '/fees', '/reports', '/settings', '/children',
  ]
  if (systemPathPrefixes.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`))) {
    const hashTarget = location.pathname.startsWith('/system')
      ? '/system/index.html#dashboard'
      : `/system/index.html#${location.pathname.replace(/^\/+/, '')}`
    return <SystemRedirect target={hashTarget} />
  }

  if (location.pathname === '/login') return <LoginPage onLogin={login} />

  if (!authenticated) return <Navigate to="/login" replace />

  const routeRoles: Record<string, Role[]> = {
    '/students': ['Admin', 'Teacher'],
    '/teachers': ['Admin'],
    '/classes': ['Admin', 'Teacher'],
    '/attendance': ['Admin', 'Teacher', 'Parent', 'Student'],
    '/quran': ['Admin', 'Teacher', 'Parent', 'Student'],
    '/evaluations': ['Admin', 'Teacher'],
    '/exams': ['Admin', 'Teacher', 'Parent', 'Student'],
    '/parents': ['Admin'],
    '/fees': ['Admin', 'Parent'],
    '/reports': ['Admin', 'Teacher', 'Parent', 'Student'],
    '/settings': ['Admin'],
  }
  const matchedRolePath = Object.keys(routeRoles).find((path) => location.pathname === path || location.pathname.startsWith(`${path}/`))
  if (matchedRolePath && !routeRoles[matchedRolePath].includes(role)) {
    return <Navigate to="/dashboard" replace />
  }

  const visibleNav = navItems.filter((item) => item.roles.includes(role))
  const sections = visibleNav.reduce<Record<string, typeof navItems>>((result, item) => {
    result[item.section] ||= []
    result[item.section].push(item)
    return result
  }, {})

  return (
    <div className="app-shell" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {sidebarOpen && (
        <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />
      )}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <button className="brand-logo-btn" aria-label="IqraHub home" onClick={() => navigate('/dashboard')}>
            <img src="/iqrahub-logo-white.png" alt="IqraHub" className="sidebar-logo" />
          </button>
          <button className="mobile-close" aria-label="Close menu" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <nav className="nav-scroll" aria-label="Primary navigation">
          {Object.entries(sections).map(([section, items]) => (
            <div className="nav-section" key={section}>
              <p className="nav-title">{t(section)}</p>
              {items.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.path}
                    className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={() => { navigate(item.path); setSidebarOpen(false) }}
                  >
                    <Icon size={18} />
                    <span>{t(item.label)}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </nav>
        <button className="website-nav-link" onClick={() => navigate('/')}>
          <Globe size={18} />
          <span>{t('Official Website')}</span>
        </button>
        {role === 'Admin' && (
          <button className="nav-item settings-link" onClick={() => navigate('/settings')}>
            <Settings size={18} />
            <span>{t('Settings')}</span>
          </button>
        )}
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="menu-button" aria-label="Open menu" onClick={() => setSidebarOpen(true)}>
            <Menu size={21} />
          </button>
          <label className="global-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('Search')}
            />
            <kbd>⌘ K</kbd>
          </label>
          <div className="header-actions">
            <button
              className="lang-toggle-btn"
              onClick={toggleLang}
              title={lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
            >
              <Globe size={15} />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={20} />
              <span className="notification-dot" />
            </button>
            <div className="profile-wrap">
              <button className="profile-button" onClick={() => setProfileOpen((value) => !value)}>
                <span className="avatar avatar-dark">{role[0]}A</span>
                <span className="profile-copy">
                  <strong>Siddiiq Awil</strong>
                  <small>{t(role)}</small>
                </span>
                <ChevronDown size={16} />
              </button>
              {profileOpen && (
                <div className="profile-menu">
                  <button onClick={() => { setProfileOpen(false); navigate('/') }}>
                    <Globe size={14} /> {t('Official Website')}
                  </button>
                  <button onClick={() => setProfileOpen(false)}>Profile</button>
                  {role === 'Admin' && (
                    <button onClick={() => navigate('/settings')}>Account Settings</button>
                  )}
                  <hr />
                  <button className="logout-menu" onClick={logout}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<RoleDashboard role={role} />} />
          <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
          <Route path="/admin/*" element={<Navigate to="/dashboard" replace />} />
          <Route path="/teacher" element={<Navigate to="/dashboard" replace />} />
          <Route path="/teacher/*" element={<Navigate to="/dashboard" replace />} />
          <Route path="/parent" element={<Navigate to="/dashboard" replace />} />
          <Route path="/parent/*" element={<Navigate to="/dashboard" replace />} />
          <Route path="/student" element={<Navigate to="/student/progress" replace />} />
          <Route path="/student/*" element={<Navigate to="/student/progress" replace />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/:id" element={<StudentProfilePage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/quran" element={<QuranPage />} />
          <Route path="/student/progress" element={<QuranPage />} />
          <Route path="/children" element={<StudentProfilePage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/classes" element={<ClassesPage />} />
          <Route path="/evaluations" element={<EvaluationsPage />} />
          <Route path="/exams" element={<ExamsPage />} />
          <Route path="/parents" element={<ParentsPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/fees" element={<FeesPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
