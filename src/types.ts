export interface Student {
  id: string;
  name: string;
  fatherName: string;
  classId: string;
  rollNo: number;
  gender: 'Male' | 'Female';
  dob: string;
  phone: string;
  address: string;
  admissionDate: string;
  status: 'Active' | 'Inactive';
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  phone: string;
  email: string;
  qualification: string;
  joiningDate: string;
  assignedClass: string;
  status: 'Active' | 'On Leave' | 'Inactive';
}

export interface SchoolClass {
  id: string;
  name: string;
  section: string;
  teacherId: string;
  capacity: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late' | 'Leave';
  classId: string;
}

export interface ResultRecord {
  id: string;
  studentId: string;
  classId: string;
  examType: string;
  subject: string;
  totalMarks: number;
  obtainedMarks: number;
  date: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  classId: string;
  amount: number;
  month: string;
  status: 'Paid' | 'Unpaid' | 'Partial';
  paidAmount: number;
  date: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  priority: 'High' | 'Medium' | 'Low';
}

export type Page = 'dashboard' | 'students' | 'teachers' | 'classes' | 'attendance' | 'results' | 'fees' | 'announcements';
