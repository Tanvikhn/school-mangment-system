import { Student, Teacher, SchoolClass, AttendanceRecord, ResultRecord, FeeRecord, Announcement } from './types';

const generateId = () => Math.random().toString(36).substr(2, 9);

// --- Default Data ---
const defaultClasses: SchoolClass[] = [
  { id: 'c1', name: 'Class 1', section: 'A', teacherId: 't1', capacity: 40 },
  { id: 'c2', name: 'Class 2', section: 'A', teacherId: 't2', capacity: 40 },
  { id: 'c3', name: 'Class 3', section: 'A', teacherId: 't3', capacity: 35 },
  { id: 'c4', name: 'Class 4', section: 'A', teacherId: 't4', capacity: 35 },
  { id: 'c5', name: 'Class 5', section: 'A', teacherId: 't5', capacity: 30 },
];

const defaultTeachers: Teacher[] = [
  { id: 't1', name: 'Muhammad Aslam', subject: 'Urdu', phone: '0301-1234567', email: 'aslam@gps.edu', qualification: 'B.Ed', joiningDate: '2015-03-15', assignedClass: 'c1', status: 'Active' },
  { id: 't2', name: 'Fatima Bibi', subject: 'Mathematics', phone: '0302-2345678', email: 'fatima@gps.edu', qualification: 'M.Ed', joiningDate: '2016-08-20', assignedClass: 'c2', status: 'Active' },
  { id: 't3', name: 'Ahmad Khan', subject: 'English', phone: '0303-3456789', email: 'ahmad@gps.edu', qualification: 'B.Ed', joiningDate: '2018-01-10', assignedClass: 'c3', status: 'Active' },
  { id: 't4', name: 'Sadia Noor', subject: 'Science', phone: '0304-4567890', email: 'sadia@gps.edu', qualification: 'M.Sc, B.Ed', joiningDate: '2019-06-01', assignedClass: 'c4', status: 'Active' },
  { id: 't5', name: 'Imran Ali', subject: 'Islamiat', phone: '0305-5678901', email: 'imran@gps.edu', qualification: 'M.A, B.Ed', joiningDate: '2020-02-15', assignedClass: 'c5', status: 'Active' },
];

const defaultStudents: Student[] = [
  { id: 's1', name: 'Ali Hassan', fatherName: 'Hassan Ali', classId: 'c1', rollNo: 1, gender: 'Male', dob: '2017-05-12', phone: '0311-1111111', address: 'Mian Kalli, Village', admissionDate: '2023-04-01', status: 'Active' },
  { id: 's2', name: 'Ayesha Bibi', fatherName: 'Muhammad Akram', classId: 'c1', rollNo: 2, gender: 'Female', dob: '2017-08-20', phone: '0312-2222222', address: 'Mian Kalli, Village', admissionDate: '2023-04-01', status: 'Active' },
  { id: 's3', name: 'Bilal Ahmed', fatherName: 'Ahmed Khan', classId: 'c2', rollNo: 1, gender: 'Male', dob: '2016-03-15', phone: '0313-3333333', address: 'Mian Kalli, Village', admissionDate: '2022-04-01', status: 'Active' },
  { id: 's4', name: 'Zainab Fatima', fatherName: 'Fateh Muhammad', classId: 'c2', rollNo: 2, gender: 'Female', dob: '2016-11-08', phone: '0314-4444444', address: 'Mian Kalli, Village', admissionDate: '2022-04-01', status: 'Active' },
  { id: 's5', name: 'Usman Tariq', fatherName: 'Tariq Mehmood', classId: 'c3', rollNo: 1, gender: 'Male', dob: '2015-07-25', phone: '0315-5555555', address: 'Mian Kalli, Village', admissionDate: '2021-04-01', status: 'Active' },
  { id: 's6', name: 'Hira Nawaz', fatherName: 'Nawaz Sharif', classId: 'c3', rollNo: 2, gender: 'Female', dob: '2015-01-30', phone: '0316-6666666', address: 'Mian Kalli, Village', admissionDate: '2021-04-01', status: 'Active' },
  { id: 's7', name: 'Hamza Iqbal', fatherName: 'Iqbal Shah', classId: 'c4', rollNo: 1, gender: 'Male', dob: '2014-09-14', phone: '0317-7777777', address: 'Mian Kalli, Village', admissionDate: '2020-04-01', status: 'Active' },
  { id: 's8', name: 'Sana Maryam', fatherName: 'Maryam Dad', classId: 'c4', rollNo: 2, gender: 'Female', dob: '2014-04-05', phone: '0318-8888888', address: 'Mian Kalli, Village', admissionDate: '2020-04-01', status: 'Active' },
  { id: 's9', name: 'Faisal Rehman', fatherName: 'Abdur Rehman', classId: 'c5', rollNo: 1, gender: 'Male', dob: '2013-12-20', phone: '0319-9999999', address: 'Mian Kalli, Village', admissionDate: '2019-04-01', status: 'Active' },
  { id: 's10', name: 'Amina Khatoon', fatherName: 'Ghulam Rasool', classId: 'c5', rollNo: 2, gender: 'Female', dob: '2013-06-18', phone: '0320-0000000', address: 'Mian Kalli, Village', admissionDate: '2019-04-01', status: 'Active' },
];

const defaultAnnouncements: Announcement[] = [
  { id: 'a1', title: 'Summer Vacations', message: 'Summer vacations will start from June 1st and school will reopen on August 15th.', date: '2025-05-20', priority: 'High' },
  { id: 'a2', title: 'Annual Sports Day', message: 'Annual sports day will be held on March 23rd. All students are encouraged to participate.', date: '2025-03-10', priority: 'Medium' },
  { id: 'a3', title: 'Parent-Teacher Meeting', message: 'PTM will be held on the last Saturday of every month from 9 AM to 12 PM.', date: '2025-01-15', priority: 'Low' },
];

const today = new Date().toISOString().split('T')[0];

const defaultAttendance: AttendanceRecord[] = [
  { id: 'att1', studentId: 's1', date: today, status: 'Present', classId: 'c1' },
  { id: 'att2', studentId: 's2', date: today, status: 'Present', classId: 'c1' },
  { id: 'att3', studentId: 's3', date: today, status: 'Absent', classId: 'c2' },
  { id: 'att4', studentId: 's4', date: today, status: 'Present', classId: 'c2' },
  { id: 'att5', studentId: 's5', date: today, status: 'Late', classId: 'c3' },
  { id: 'att6', studentId: 's6', date: today, status: 'Present', classId: 'c3' },
  { id: 'att7', studentId: 's7', date: today, status: 'Present', classId: 'c4' },
  { id: 'att8', studentId: 's8', date: today, status: 'Leave', classId: 'c4' },
  { id: 'att9', studentId: 's9', date: today, status: 'Present', classId: 'c5' },
  { id: 'att10', studentId: 's10', date: today, status: 'Present', classId: 'c5' },
];

const defaultResults: ResultRecord[] = [
  { id: 'r1', studentId: 's1', classId: 'c1', examType: 'Mid Term', subject: 'Urdu', totalMarks: 100, obtainedMarks: 85, date: '2025-04-15' },
  { id: 'r2', studentId: 's1', classId: 'c1', examType: 'Mid Term', subject: 'Math', totalMarks: 100, obtainedMarks: 78, date: '2025-04-15' },
  { id: 'r3', studentId: 's1', classId: 'c1', examType: 'Mid Term', subject: 'English', totalMarks: 100, obtainedMarks: 72, date: '2025-04-15' },
  { id: 'r4', studentId: 's3', classId: 'c2', examType: 'Mid Term', subject: 'Urdu', totalMarks: 100, obtainedMarks: 90, date: '2025-04-15' },
  { id: 'r5', studentId: 's3', classId: 'c2', examType: 'Mid Term', subject: 'Math', totalMarks: 100, obtainedMarks: 88, date: '2025-04-15' },
  { id: 'r6', studentId: 's5', classId: 'c3', examType: 'Mid Term', subject: 'Urdu', totalMarks: 100, obtainedMarks: 65, date: '2025-04-15' },
  { id: 'r7', studentId: 's5', classId: 'c3', examType: 'Mid Term', subject: 'Science', totalMarks: 100, obtainedMarks: 70, date: '2025-04-15' },
  { id: 'r8', studentId: 's7', classId: 'c4', examType: 'Final', subject: 'Urdu', totalMarks: 100, obtainedMarks: 92, date: '2025-03-15' },
  { id: 'r9', studentId: 's9', classId: 'c5', examType: 'Final', subject: 'Math', totalMarks: 100, obtainedMarks: 95, date: '2025-03-15' },
];

const defaultFees: FeeRecord[] = [
  { id: 'f1', studentId: 's1', classId: 'c1', amount: 500, month: '2025-01', status: 'Paid', paidAmount: 500, date: '2025-01-10' },
  { id: 'f2', studentId: 's1', classId: 'c1', amount: 500, month: '2025-02', status: 'Paid', paidAmount: 500, date: '2025-02-08' },
  { id: 'f3', studentId: 's2', classId: 'c1', amount: 500, month: '2025-01', status: 'Paid', paidAmount: 500, date: '2025-01-12' },
  { id: 'f4', studentId: 's3', classId: 'c2', amount: 500, month: '2025-01', status: 'Unpaid', paidAmount: 0, date: '' },
  { id: 'f5', studentId: 's4', classId: 'c2', amount: 500, month: '2025-01', status: 'Partial', paidAmount: 300, date: '2025-01-20' },
  { id: 'f6', studentId: 's5', classId: 'c3', amount: 600, month: '2025-01', status: 'Paid', paidAmount: 600, date: '2025-01-05' },
  { id: 'f7', studentId: 's7', classId: 'c4', amount: 600, month: '2025-01', status: 'Paid', paidAmount: 600, date: '2025-01-15' },
  { id: 'f8', studentId: 's9', classId: 'c5', amount: 700, month: '2025-01', status: 'Unpaid', paidAmount: 0, date: '' },
];

// --- LocalStorage Helpers ---
function loadData<T>(key: string, defaults: T[]): T[] {
  try {
    const stored = localStorage.getItem(`gps_mk_${key}`);
    if (stored) return JSON.parse(stored);
  } catch {}
  return defaults;
}

function saveData<T>(key: string, data: T[]) {
  localStorage.setItem(`gps_mk_${key}`, JSON.stringify(data));
}

// --- Store ---
export const store = {
  getStudents: (): Student[] => loadData('students', defaultStudents),
  saveStudents: (data: Student[]) => saveData('students', data),

  getTeachers: (): Teacher[] => loadData('teachers', defaultTeachers),
  saveTeachers: (data: Teacher[]) => saveData('teachers', data),

  getClasses: (): SchoolClass[] => loadData('classes', defaultClasses),
  saveClasses: (data: SchoolClass[]) => saveData('classes', data),

  getAttendance: (): AttendanceRecord[] => loadData('attendance', defaultAttendance),
  saveAttendance: (data: AttendanceRecord[]) => saveData('attendance', data),

  getResults: (): ResultRecord[] => loadData('results', defaultResults),
  saveResults: (data: ResultRecord[]) => saveData('results', data),

  getFees: (): FeeRecord[] => loadData('fees', defaultFees),
  saveFees: (data: FeeRecord[]) => saveData('fees', data),

  getAnnouncements: (): Announcement[] => loadData('announcements', defaultAnnouncements),
  saveAnnouncements: (data: Announcement[]) => saveData('announcements', data),

  generateId,
};
