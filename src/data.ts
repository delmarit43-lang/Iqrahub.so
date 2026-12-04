export type StudentStatus = 'Active' | 'Inactive'

export interface Student {
  id: string
  name: string
  initials: string
  className: string
  teacher: string
  level: string
  attendance: number
  progress: number
  status: StudentStatus
  gender: 'Male' | 'Female'
  parent: string
}

export const initialStudents: Student[] = [
  { id: 'IQH-1001', name: 'Ayaan Mohamed', initials: 'AM', className: 'Juz Amma A', teacher: 'Ustadh Ahmed', level: 'Juz 30', attendance: 96, progress: 78, status: 'Active', gender: 'Female', parent: 'Hodan Ibrahim' },
  { id: 'IQH-1002', name: 'Abdirahman Ali', initials: 'AA', className: 'Surah Al-Baqarah', teacher: 'Ustadha Maryan', level: 'Juz 2', attendance: 91, progress: 64, status: 'Active', gender: 'Male', parent: 'Fadumo Hassan' },
  { id: 'IQH-1003', name: 'Maryan Hassan', initials: 'MH', className: 'Juz Amma A', teacher: 'Ustadh Ahmed', level: 'Juz 30', attendance: 82, progress: 71, status: 'Active', gender: 'Female', parent: 'Ahmed Hassan' },
  { id: 'IQH-1004', name: 'Yusuf Ahmed', initials: 'YA', className: 'Tajweed Beginners', teacher: 'Ustadh Yusuf', level: 'Foundation', attendance: 88, progress: 38, status: 'Active', gender: 'Male', parent: 'Mohamed Ahmed' },
  { id: 'IQH-1005', name: 'Hodan Ibrahim', initials: 'HI', className: 'Juz Amma A', teacher: 'Ustadh Ahmed', level: 'Juz 30', attendance: 94, progress: 83, status: 'Active', gender: 'Female', parent: 'Ibrahim Yusuf' },
]

export const teachers = [
  { id: 'TCH-201', name: 'Ustadh Abdullahi Hassan', initials: 'AH', email: 'abdullahi@iqrahub.so', phone: '+252 61 552 1184', classes: 3, students: 74, specialization: 'Qur’an Memorization', status: 'Active' },
  { id: 'TCH-202', name: 'Ustadha Maryan Ahmed', initials: 'MA', email: 'maryan@iqrahub.so', phone: '+252 61 440 2281', classes: 2, students: 43, specialization: 'Tajweed', status: 'Active' },
  { id: 'TCH-203', name: 'Ustadh Yusuf Ali', initials: 'YA', email: 'yusuf@iqrahub.so', phone: '+252 61 777 3102', classes: 2, students: 56, specialization: 'Arabic & Islamic Studies', status: 'Active' },
]

export const classes = [
  { id: 'CLS-301', name: 'Juz Amma A', level: 'Juz Amma', teacher: 'Ustadh Abdullahi Hassan', students: 24, schedule: 'Mon–Thu, 08:00 AM', room: 'Room 1', status: 'Active' },
  { id: 'CLS-302', name: 'Surah Al-Baqarah', level: 'Advanced', teacher: 'Ustadha Maryan Ahmed', students: 18, schedule: 'Mon–Thu, 09:30 AM', room: 'Room 2', status: 'Active' },
  { id: 'CLS-303', name: 'Tajweed Beginners', level: 'Foundation', teacher: 'Ustadh Yusuf Ali', students: 32, schedule: 'Sun–Tue, 11:00 AM', room: 'Room 3', status: 'Active' },
]
