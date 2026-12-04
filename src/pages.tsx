import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Plus, Search, Users, ClipboardCheck, BookOpen, ChevronRight, BarChart3 } from 'lucide-react'
import { initialStudents } from './data'

export function StudentsPage() {
  const navigate = useNavigate()
  const [students, setStudents] = useState(initialStudents)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [modal, setModal] = useState(false)
  const [name, setName] = useState('')

  const visible = students.filter((student) =>
    (status === 'All' || student.status === status) &&
    `${student.name} ${student.id} ${student.className}`.toLowerCase().includes(search.toLowerCase()),
  )

  const addStudent = () => {
    const trimmed = name.trim()
    if (!trimmed) return
    const initials = trimmed.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    setStudents((items) => [...items, {
      id: `IQH-${1006 + items.length}`,
      name: trimmed,
      initials,
      className: 'Juz Amma A',
      teacher: 'Ustadh Ahmed',
      level: 'Juz 30',
      attendance: 100,
      progress: 0,
      status: 'Active',
      gender: 'Male',
      parent: 'Not assigned',
    }])
    setName('')
    setModal(false)
  }

  return (
    <div className="content">
      <div className="page-heading">
        <div><p className="eyebrow">MADRASAH MANAGEMENT</p><h1>Students</h1><p>Manage students enrolled in your madrasa.</p></div>
        <button className="primary-button" onClick={() => setModal(true)}><Plus size={17} /> Add Student</button>
      </div>
      <article className="panel management-panel">
        <div className="management-toolbar">
          <label className="table-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or student ID..." /></label>
          <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All</option><option>Active</option><option>Inactive</option></select>
        </div>
        {visible.length ? (
          <div className="table-wrap">
            <table className="management-table">
              <thead><tr><th>Student</th><th>Student ID</th><th>Level</th><th>Class</th><th>Teacher</th><th>Attendance</th><th>Qur’an Progress</th><th>Status</th></tr></thead>
              <tbody>{visible.map((student) => (
                <tr key={student.id}>
                  <td><button className="student-cell student-profile-link" onClick={() => navigate(`/students/${student.id}`)}><span className="avatar avatar-blue">{student.initials}</span><strong>{student.name}</strong></button></td>
                  <td>{student.id}</td><td>{student.level}</td><td>{student.className}</td><td>{student.teacher}</td>
                  <td><span className={student.attendance < 85 ? 'metric amber-text' : 'metric'}>{student.attendance}%</span></td>
                  <td><div className="table-progress"><span><i style={{ width: `${student.progress}%` }} /></span><b>{student.progress}%</b></div></td>
                  <td><span className="badge green">{student.status}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state"><Users size={28} /><h2>No students found</h2><p>Try adjusting your search or filters.</p><button className="secondary-button" onClick={() => { setSearch(''); setStatus('All') }}>Clear filters</button></div>
        )}
      </article>
      {modal && <div className="modal-backdrop" onMouseDown={() => setModal(false)}><div className="modal form-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-heading"><div><p className="eyebrow">NEW STUDENT</p><h2 id="student-modal-title">Add Student</h2></div><button className="icon-button small" onClick={() => setModal(false)} aria-label="Close">×</button></div>
        <div className="form-content"><label>Student name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Abdullahi Hassan" /></label><div className="form-actions"><button className="secondary-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" onClick={addStudent} disabled={!name.trim()}>Add Student</button></div></div>
      </div></div>}
    </div>
  )
}

export function AttendancePage() {
  type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused'
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>(() =>
    Object.fromEntries(initialStudents.map((student) => [student.id, 'Present'] as const)),
  )
  const markAll = () => setStatuses(Object.fromEntries(initialStudents.map((student) => [student.id, 'Present'] as const)))

  return <div className="content">
    <div className="page-heading"><div><p className="eyebrow">20 SEPTEMBER 2026</p><h1>Today’s Attendance</h1><p>Mark attendance for Juz Amma A.</p></div><button className="primary-button" onClick={markAll}>Mark All Present</button></div>
    <article className="panel management-panel">
      <div className="management-toolbar"><strong>Juz Amma A</strong><select aria-label="Attendance date"><option>Today · 20 Sep 2026</option></select></div>
      <div className="table-wrap"><table className="management-table"><thead><tr><th>Student</th><th>Status</th><th>Check-in</th><th>Notes</th></tr></thead><tbody>
        {initialStudents.filter((student) => student.className === 'Juz Amma A').map((student) => <tr key={student.id}>
          <td><div className="student-cell"><span className="avatar avatar-blue">{student.initials}</span><strong>{student.name}</strong></div></td>
          <td><select className={`status-select ${statuses[student.id]?.toLowerCase()}`} value={statuses[student.id]} onChange={(event) => setStatuses((current) => ({ ...current, [student.id]: event.target.value as AttendanceStatus }))}><option>Present</option><option>Absent</option><option>Late</option><option>Excused</option></select></td>
          <td>08:02 AM</td><td><input className="table-note" placeholder="Optional note" /></td>
        </tr>)}
      </tbody></table></div>
      <div className="save-bar"><span>{Object.values(statuses).filter((status) => status === 'Present').length} students marked present</span><button className="primary-button"><ClipboardCheck size={16} /> Save Attendance</button></div>
    </article>
  </div>
}

export function QuranPage() {
  const [lessonOpen, setLessonOpen] = useState(false)
  return <div className="content">
    <div className="page-heading"><div><p className="eyebrow">QUR’AN EDUCATION</p><h1>Qur’an Progress</h1><p>Track memorization, revision, and teacher evaluations.</p></div><button className="primary-button" onClick={() => setLessonOpen(true)}><Plus size={17} /> Record Lesson</button></div>
    <section className="quran-grid">
      {initialStudents.slice(0, 3).map((student) => <article className="panel student-progress-card" key={student.id}>
        <div className="student-progress-heading"><div className="student-cell"><span className="avatar avatar-blue">{student.initials}</span><div><strong>{student.name}</strong><small>{student.className}</small></div></div><span className="badge green">On track</span></div>
        <div className="quran-progress-main"><div><span>Current Surah</span><strong>Surah Al-Mulk</strong></div><div><span>Memorization</span><strong>{student.progress}%</strong></div></div>
        <div className="table-progress wide"><span><i style={{ width: `${student.progress}%` }} /></span></div>
        <div className="quran-meta"><div><span>Ayahs</span><strong>{Math.round(student.progress * 0.3)} / 30</strong></div><div><span>Last lesson</span><strong>Today</strong></div><div><span>Evaluation</span><strong>Very Good</strong></div></div>
      </article>)}
    </section>
    {lessonOpen && <div className="modal-backdrop" onMouseDown={() => setLessonOpen(false)}><div className="modal form-modal lesson-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
      <div className="modal-heading"><div><p className="eyebrow">QUICK LESSON</p><h2>Record Qur’an Lesson</h2></div><button className="icon-button small" onClick={() => setLessonOpen(false)} aria-label="Close">×</button></div>
      <div className="form-content lesson-form"><label>Student<select><option>Ayaan Mohamed</option>{initialStudents.slice(1).map((student) => <option key={student.id}>{student.name}</option>)}</select></label><label>Surah<select><option>Surah Al-Mulk</option><option>Surah Ya-Sin</option><option>Surah An-Naba</option></select></label><label>Lesson type<select><option>New Memorization</option><option>Revision</option><option>Recitation</option><option>Tajweed</option></select></label><label>Ayah range<div className="range-fields"><input type="number" placeholder="From" /><input type="number" placeholder="To" /></div></label><label>Evaluation<select><option>Excellent</option><option>Very Good</option><option>Good</option><option>Needs Improvement</option></select></label><label>Teacher notes<textarea placeholder="Add a helpful note..." /></label><div className="form-actions"><button className="secondary-button" onClick={() => setLessonOpen(false)}>Cancel</button><button className="primary-button" onClick={() => setLessonOpen(false)}><BookOpen size={16} /> Save Lesson</button></div></div>
    </div></div>}
  </div>
}

export function TeachersPage() {
  const [search, setSearch] = useState('')
  const visible = [
    { id: 'TCH-201', name: 'Ustadh Abdullahi Hassan', initials: 'AH', email: 'abdullahi@iqrahub.so', phone: '+252 61 552 1184', classes: 3, students: 74, specialization: 'Qur’an Memorization', status: 'Active' },
    { id: 'TCH-202', name: 'Ustadha Maryan Ahmed', initials: 'MA', email: 'maryan@iqrahub.so', phone: '+252 61 440 2281', classes: 2, students: 43, specialization: 'Tajweed', status: 'Active' },
    { id: 'TCH-203', name: 'Ustadh Yusuf Ali', initials: 'YA', email: 'yusuf@iqrahub.so', phone: '+252 61 777 3102', classes: 2, students: 56, specialization: 'Arabic & Islamic Studies', status: 'Active' },
  ].filter((item) => `${item.name} ${item.id} ${item.specialization}`.toLowerCase().includes(search.toLowerCase()))

  return <div className="content">
    <div className="page-heading"><div><p className="eyebrow">MADRASAH MANAGEMENT</p><h1>Teachers</h1><p>Manage teacher profiles and assignments.</p></div><button className="primary-button"><Plus size={17} /> Add Teacher</button></div>
    <article className="panel management-panel"><div className="management-toolbar"><label className="table-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search teachers..." /></label><select aria-label="Filter by status"><option>All statuses</option><option>Active</option><option>Inactive</option></select></div>
      {visible.length ? <div className="table-wrap"><table className="management-table"><thead><tr><th>Teacher</th><th>Employee ID</th><th>Classes</th><th>Students</th><th>Specialization</th><th>Contact</th><th>Status</th></tr></thead><tbody>{visible.map((item) => <tr key={item.id}><td><div className="student-cell"><span className="avatar avatar-blue">{item.initials}</span><strong>{item.name}</strong></div></td><td>{item.id}</td><td>{item.classes}</td><td>{item.students}</td><td>{item.specialization}</td><td><small>{item.phone}</small></td><td><span className="badge green">{item.status}</span></td></tr>)}</tbody></table></div> : <div className="empty-state"><Users size={28} /><h2>No teachers found</h2><button className="secondary-button" onClick={() => setSearch('')}>Clear search</button></div>}
    </article>
  </div>
}

export function ClassesPage() {
  const [items, setItems] = useState([
    { id: 'CLS-301', name: 'Juz Amma A', level: 'Juz Amma', teacher: 'Ustadh Abdullahi Hassan', students: 24, schedule: 'Mon–Thu, 08:00 AM', room: 'Room 1', status: 'Active' },
    { id: 'CLS-302', name: 'Surah Al-Baqarah', level: 'Advanced', teacher: 'Ustadha Maryan Ahmed', students: 18, schedule: 'Mon–Thu, 09:30 AM', room: 'Room 2', status: 'Active' },
    { id: 'CLS-303', name: 'Tajweed Beginners', level: 'Foundation', teacher: 'Ustadh Yusuf Ali', students: 32, schedule: 'Sun–Tue, 11:00 AM', room: 'Room 3', status: 'Active' },
  ])
  const [modal, setModal] = useState(false)
  const [name, setName] = useState('')
  const addClass = () => {
    if (!name.trim()) return
    setItems((current) => [...current, { id: `CLS-${304 + current.length}`, name: name.trim(), level: 'Juz Amma', teacher: 'Ustadh Abdullahi Hassan', students: 0, schedule: 'Mon–Thu, 08:00 AM', room: 'Room 4', status: 'Active' }])
    setName('')
    setModal(false)
  }
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">MADRASAH MANAGEMENT</p><h1>Classes</h1><p>Organize levels, schedules, teachers, and students.</p></div><button className="primary-button" onClick={() => setModal(true)}><Plus size={17} /> Create Class</button></div>
    <section className="cards-grid">{items.map((item) => <article className="panel class-card" key={item.id}><div className="class-card-heading"><span className="quick-icon"><BookOpen size={18} /></span><span className="badge green">{item.status}</span></div><h2>{item.name}</h2><p>{item.level}</p><div className="class-card-details"><div><span>Teacher</span><strong>{item.teacher}</strong></div><div><span>Students</span><strong>{item.students}</strong></div><div><span>Schedule</span><strong>{item.schedule}</strong></div><div><span>Room</span><strong>{item.room}</strong></div></div><button className="panel-footer-button">View class <ChevronRightIcon /></button></article>)}</section>
    {modal && <div className="modal-backdrop" onMouseDown={() => setModal(false)}><div className="modal form-modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-heading"><div><p className="eyebrow">NEW CLASS</p><h2>Create Class</h2></div><button className="icon-button small" onClick={() => setModal(false)}>×</button></div><div className="form-content"><label>Class name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Juz 29" /></label><div className="form-actions"><button className="secondary-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" disabled={!name.trim()} onClick={addClass}>Create Class</button></div></div></div></div>}
  </div>
}

function ChevronRightIcon() {
  return <ChevronRight size={16} />
}

export function EvaluationsPage() {
  const [filter, setFilter] = useState('All')
  const records = [
    { student: 'Ayaan Mohamed', area: 'Memorization', score: 'Excellent', date: '20 Sep 2026', teacher: 'Ustadh Abdullahi Hassan', note: 'Confident recitation and strong ayah sequence.' },
    { student: 'Abdirahman Ali', area: 'Revision', score: 'Very Good', date: '20 Sep 2026', teacher: 'Ustadh Abdullahi Hassan', note: 'Review verses 15–20 before the next lesson.' },
    { student: 'Maryan Hassan', area: 'Tajweed', score: 'Needs Improvement', date: '19 Sep 2026', teacher: 'Ustadha Maryan Ahmed', note: 'Practice makharij and stopping rules.' },
  ]
  const visible = filter === 'All' ? records : records.filter((item) => item.score === filter)
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">ACADEMIC</p><h1>Evaluations</h1><p>Review memorization and recitation evaluations.</p></div><button className="primary-button"><Plus size={17} /> Add Evaluation</button></div><article className="panel management-panel"><div className="management-toolbar"><strong>Evaluation records</strong><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option><option>Excellent</option><option>Very Good</option><option>Good</option><option>Needs Improvement</option></select></div><div className="table-wrap"><table className="management-table"><thead><tr><th>Student</th><th>Area</th><th>Evaluation</th><th>Date</th><th>Teacher</th><th>Notes</th></tr></thead><tbody>{visible.map((item) => <tr key={`${item.student}-${item.area}`}><td><strong>{item.student}</strong></td><td>{item.area}</td><td><span className={`badge ${item.score === 'Needs Improvement' ? 'amber' : 'green'}`}>{item.score}</span></td><td>{item.date}</td><td>{item.teacher}</td><td>{item.note}</td></tr>)}</tbody></table></div></article></div>
}

export function ExamsPage() {
  const exams = [
    { student: 'Ayaan Mohamed', exam: 'Juz 30 Memorization', subject: 'Qur’an', score: 92, grade: 'A', date: '18 Sep 2026' },
    { student: 'Abdirahman Ali', exam: 'Tajweed Midterm', subject: 'Tajweed', score: 84, grade: 'B+', date: '18 Sep 2026' },
    { student: 'Maryan Hassan', exam: 'Juz 29 Revision', subject: 'Qur’an', score: 76, grade: 'B', date: '17 Sep 2026' },
    { student: 'Yusuf Ahmed', exam: 'Arabic Reading', subject: 'Arabic', score: 88, grade: 'A-', date: '16 Sep 2026' },
  ]
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">ACADEMIC</p><h1>Exams & Results</h1><p>View Qur’an, Tajweed, Arabic, and Islamic Studies results.</p></div><button className="primary-button"><Plus size={17} /> Create Exam</button></div><article className="panel management-panel"><div className="management-toolbar"><strong>Recent results</strong><select aria-label="Filter by subject"><option>All subjects</option><option>Qur’an</option><option>Tajweed</option><option>Arabic</option><option>Islamic Studies</option></select></div><div className="table-wrap"><table className="management-table"><thead><tr><th>Student</th><th>Exam</th><th>Subject</th><th>Score</th><th>Grade</th><th>Date</th></tr></thead><tbody>{exams.map((item) => <tr key={`${item.student}-${item.exam}`}><td><strong>{item.student}</strong></td><td>{item.exam}</td><td>{item.subject}</td><td><div className="table-progress"><span><i style={{ width: `${item.score}%` }} /></span><b>{item.score}%</b></div></td><td><span className="badge green">{item.grade}</span></td><td>{item.date}</td></tr>)}</tbody></table></div></article></div>
}

export function ParentsPage() {
  const parents = [
    { name: 'Hodan Ibrahim', phone: '+252 61 221 4301', children: 'Ayaan Mohamed, Hodan Ibrahim', relationship: 'Mother', status: 'Active', initials: 'HI' },
    { name: 'Ahmed Hassan', phone: '+252 61 553 1188', children: 'Maryan Hassan', relationship: 'Father', status: 'Active', initials: 'AH' },
    { name: 'Mohamed Ahmed', phone: '+252 61 440 7102', children: 'Yusuf Ahmed', relationship: 'Father', status: 'Active', initials: 'MA' },
  ]
  const [search, setSearch] = useState('')
  const visible = parents.filter((item) => `${item.name} ${item.children}`.toLowerCase().includes(search.toLowerCase()))
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">COMMUNITY</p><h1>Parents</h1><p>Manage parent accounts and student relationships.</p></div><button className="primary-button"><Plus size={17} /> Add Parent</button></div><article className="panel management-panel"><div className="management-toolbar"><label className="table-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search parents or children..." /></label></div><div className="table-wrap"><table className="management-table"><thead><tr><th>Parent</th><th>Phone</th><th>Children</th><th>Relationship</th><th>Status</th></tr></thead><tbody>{visible.map((item) => <tr key={item.name}><td><div className="student-cell"><span className="avatar avatar-blue">{item.initials}</span><strong>{item.name}</strong></div></td><td>{item.phone}</td><td>{item.children}</td><td>{item.relationship}</td><td><span className="badge green">{item.status}</span></td></tr>)}</tbody></table></div></article></div>
}

export function AnnouncementsPage() {
  const [items, setItems] = useState([
    { title: 'Midterm Examination Week', message: 'Exams begin on Monday, 27 September. Please review schedules.', audience: 'All', date: '20 Sep 2026', status: 'Published' },
    { title: 'Parent Progress Meeting', message: 'Parent meetings will be held after Asr prayer on Thursday.', audience: 'Parents', date: '22 Sep 2026', status: 'Scheduled' },
  ])
  const [modal, setModal] = useState(false)
  const [title, setTitle] = useState('')
  const publish = () => {
    if (!title.trim()) return
    setItems((current) => [{ title: title.trim(), message: 'Announcement details will be shared with the selected audience.', audience: 'All', date: '20 Sep 2026', status: 'Published' }, ...current])
    setTitle('')
    setModal(false)
  }
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">COMMUNITY</p><h1>Announcements</h1><p>Publish updates for students, teachers, and parents.</p></div><button className="primary-button" onClick={() => setModal(true)}><Plus size={17} /> New Announcement</button></div><section className="announcement-list">{items.map((item) => <article className="panel announcement-card" key={item.title}><div className="announcement-icon"><Users size={18} /></div><div><div className="announcement-heading"><h2>{item.title}</h2><span className={`badge ${item.status === 'Published' ? 'green' : 'blue'}`}>{item.status}</span></div><p>{item.message}</p><small>{item.audience} · {item.date}</small></div></article>)}</section>{modal && <div className="modal-backdrop" onMouseDown={() => setModal(false)}><div className="modal form-modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-heading"><div><p className="eyebrow">NEW ANNOUNCEMENT</p><h2>Create Announcement</h2></div><button className="icon-button small" onClick={() => setModal(false)}>×</button></div><div className="form-content"><label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Announcement title" /></label><label>Message<textarea placeholder="Write the announcement..." /></label><label>Audience<select><option>All</option><option>Teachers</option><option>Parents</option><option>Students</option></select></label><div className="form-actions"><button className="secondary-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" disabled={!title.trim()} onClick={publish}>Publish</button></div></div></div></div>}</div>
}

export function FeesPage() {
  const fees = [
    { student: 'Ayaan Mohamed', fee: 'September Tuition', amount: '$120', due: '30 Sep 2026', paid: '$120', status: 'Paid' },
    { student: 'Abdirahman Ali', fee: 'September Tuition', amount: '$120', due: '30 Sep 2026', paid: '$60', status: 'Partial' },
    { student: 'Maryan Hassan', fee: 'September Tuition', amount: '$120', due: '30 Sep 2026', paid: '$0', status: 'Outstanding' },
  ]
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">FINANCE</p><h1>Fees & Payments</h1><p>Review balances and record madrasa payments.</p></div><button className="primary-button"><Plus size={17} /> Add Payment</button></div><section className="kpi-grid finance-kpis"><article className="kpi-card"><div className="kpi-icon green"><span>$</span></div><div><p>Collected</p><strong>$8,420</strong><span>This month</span></div></article><article className="kpi-card"><div className="kpi-icon orange"><span>$</span></div><div><p>Outstanding</p><strong>$4,820</strong><span>Across 38 students</span></div></article><article className="kpi-card"><div className="kpi-icon blue"><span>$</span></div><div><p>Monthly Target</p><strong>$13,240</strong><span>64% collected</span></div></article></section><article className="panel management-panel"><div className="management-toolbar"><strong>Student balances</strong><select><option>All statuses</option><option>Paid</option><option>Partial</option><option>Outstanding</option></select></div><div className="table-wrap"><table className="management-table"><thead><tr><th>Student</th><th>Fee</th><th>Amount</th><th>Paid</th><th>Due Date</th><th>Status</th></tr></thead><tbody>{fees.map((item) => <tr key={item.student}><td><strong>{item.student}</strong></td><td>{item.fee}</td><td>{item.amount}</td><td>{item.paid}</td><td>{item.due}</td><td><span className={`badge ${item.status === 'Paid' ? 'green' : item.status === 'Partial' ? 'amber' : 'red'}`}>{item.status}</span></td></tr>)}</tbody></table></div></article></div>
}

export function ReportsPage() {
  const reports = [
    ['Student Report', 'Individual student overview'],
    ['Attendance Report', 'Daily and monthly attendance'],
    ['Qur’an Progress Report', 'Memorization and revision'],
    ['Teacher Report', 'Teaching activity and evaluations'],
    ['Class Report', 'Enrollment and attendance'],
    ['Exam Report', 'Assessment performance'],
    ['Fee Report', 'Collections and balances'],
  ]
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">REPORTS</p><h1>Reports</h1><p>Generate useful madrasa reports.</p></div></div><section className="cards-grid report-grid">{reports.map(([title, description]) => <article className="panel report-card" key={title}><div className="report-icon"><BarChartIcon /></div><h2>{title}</h2><p>{description}</p><div className="report-fields"><select aria-label={`${title} class`}><option>All classes</option><option>Juz Amma A</option><option>Surah Al-Baqarah</option></select><button className="primary-button">Generate</button></div></article>)}</section></div>
}

function BarChartIcon() {
  return <BarChart3 size={20} />
}

export function SettingsPage() {
  const [saved, setSaved] = useState(false)
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">SYSTEM</p><h1>Settings</h1><p>Configure your madrasa and platform preferences.</p></div><button className="primary-button" onClick={() => setSaved(true)}>{saved ? 'Saved' : 'Save Changes'}</button></div><div className="settings-layout"><nav className="settings-menu panel"><button className="active">Madrasa Profile</button><button>Users & Roles</button><button>Qur’an Levels</button><button>Academic Year</button><button>Fee Settings</button><button>Notifications</button><button>Security</button></nav><article className="panel settings-form"><h2>Madrasa Profile</h2><p>Basic information shown across IqraHub.</p><div className="form-content"><div className="settings-grid"><label>Madrasa name<input defaultValue="IqraHub Qur’an Madrasa" /></label><label>Domain<input defaultValue="Iqrahub.so" /></label><label>Phone<input defaultValue="+252 61 000 0000" /></label><label>City<input defaultValue="Mogadishu" /></label></div><label>Address<textarea defaultValue="Qur’an learning center, Mogadishu" /></label></div></article></div></div>
}

export function StudentProfilePage({ studentId }: { studentId?: string } = {}) {
  const params = useParams<{ id?: string }>()
  const resolvedStudentId = studentId || params.id || 'IQH-1001'
  const [tab, setTab] = useState('Overview')
  const student = initialStudents.find((item) => item.id === resolvedStudentId) || initialStudents[0]
  const tabs = ['Overview', 'Attendance', 'Qur’an Progress', 'Memorization', 'Revision', 'Evaluations', 'Exams', 'Fees', 'Notes']
  return <div className="content"><div className="page-heading"><div><p className="eyebrow">STUDENT PROFILE · {student.id}</p><h1>{student.name}</h1><p>{student.className} · {student.teacher} · {student.status}</p></div><button className="primary-button">Edit Student</button></div>
    <section className="profile-header panel"><span className="profile-avatar avatar-blue">{student.initials}</span><div><span>Class</span><strong>{student.className}</strong></div><div><span>Qur’an Level</span><strong>{student.level}</strong></div><div><span>Parent</span><strong>{student.parent}</strong></div><div><span>Status</span><strong className="metric">{student.status}</strong></div></section>
    <nav className="profile-tabs" aria-label="Student profile sections">{tabs.map((item) => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav>
    <section className="profile-content"><article className="panel profile-summary"><h2>{tab}</h2>{tab === 'Overview' ? <div className="profile-overview"><div><span>Attendance</span><strong>{student.attendance}%</strong></div><div><span>Qur’an Progress</span><strong>{student.progress}%</strong></div><div><span>Latest Evaluation</span><strong>Very Good</strong></div><div><span>Outstanding Fee</span><strong>$0</strong></div></div> : tab === 'Qur’an Progress' ? <div className="quran-profile-progress"><div><span>Current Juz</span><strong>30</strong></div><div><span>Current Surah</span><strong>Al-Mulk</strong></div><div><span>Memorization</span><strong>{student.progress}%</strong></div><div className="table-progress wide"><span><i style={{ width: `${student.progress}%` }} /></span></div></div> : <div className="empty-state profile-empty"><BookOpen size={26} /><h2>No {tab.toLowerCase()} details yet</h2><p>Records will appear here when they are added.</p></div>}</article><aside className="panel profile-note"><h2>Latest Teacher Note</h2><p>“Good memorization. Continue daily revision and review verses 15–20.”</p><small>Ustadh Abdullahi Hassan · Today</small></aside></section>
  </div>
}
