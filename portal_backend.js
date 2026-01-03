/**
 * Hypothetical backend service for the SBS Academy Parent Portal.
 * Built with Express to illustrate how portal widgets could be powered.
 *
 * NOTE: This is sample code for reference/testing only.
 */

import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ---------------------------------------------------------------------------
// Mock Data
// ---------------------------------------------------------------------------

const students = [
  {
    admissionNo: 'SBS2025/087',
    name: 'Ananya Pratap',
    class: 'VIII B',
    parents: 'Mr. & Mrs. Pratap',
    contact: '+91 9876543210',
    attendance: 94,
    feesPaidPercent: 75,
    assignmentsPending: 3,
    nextFeeDue: '2025-01-15',
    sessions: [
      { subject: 'Mathematics', time: '10:00 AM', link: 'https://zoom.example/maths' },
      { subject: 'Science', time: '12:30 PM', link: 'https://zoom.example/science' },
    ],
    credentials: {
      password: 'Ananya@123',
    },
  },
  {
    admissionNo: 'SBS2025/102',
    name: 'Devika Singh',
    class: 'VII A',
    parents: 'Mr. & Mrs. Singh',
    contact: '+91 9812345670',
    attendance: 97,
    feesPaidPercent: 100,
    assignmentsPending: 1,
    nextFeeDue: '2025-04-15',
    sessions: [
      { subject: 'English', time: '9:30 AM', link: 'https://zoom.example/english' },
      { subject: 'EVS', time: '11:30 AM', link: 'https://zoom.example/evs' },
    ],
    credentials: {
      password: 'Devika@123',
    },
  },
  {
    admissionNo: 'SBS2025/134',
    name: 'Kabir Sharma',
    class: 'IX C',
    parents: 'Mr. & Mrs. Sharma',
    contact: '+91 9090909090',
    attendance: 90,
    feesPaidPercent: 50,
    assignmentsPending: 5,
    nextFeeDue: '2024-12-31',
    sessions: [
      { subject: 'Physics', time: '8:30 AM', link: 'https://zoom.example/physics' },
      { subject: 'Chemistry', time: '11:00 AM', link: 'https://zoom.example/chemistry' },
    ],
    credentials: {
      password: 'Kabir@123',
    },
  },
  {
    admissionNo: 'SBS2025/135',
    name: 'Aayush Singh',
    class: 'VIII A',
    parents: 'Mr. Saahab Singh',
    contact: '+91 9988776655',
    attendance: 88,
    feesPaidPercent: 60,
    assignmentsPending: 2,
    nextFeeDue: '2025-02-10',
    sessions: [
      { subject: 'Maths', time: '9:00 AM', link: 'https://zoom.example/maths' },
      { subject: 'Science', time: '11:00 AM', link: 'https://zoom.example/science' },
    ],
    credentials: {
      password: 'Aayush@123',
    },
  },
  {
    admissionNo: 'SBS2025/136',
    name: 'Dipanjali Singh',
    class: 'IX B',
    parents: 'Mr. Saahab Singh',
    contact: '+91 9988776655',
    attendance: 92,
    feesPaidPercent: 80,
    assignmentsPending: 0,
    nextFeeDue: '2025-03-15',
    sessions: [
      { subject: 'English', time: '10:00 AM', link: 'https://zoom.example/english' },
      { subject: 'History', time: '12:00 PM', link: 'https://zoom.example/history' },
    ],
    credentials: {
      password: 'Dipanjali@123',
    },
  },
  {
    admissionNo: 'SBS2025/137',
    name: 'Rohan Gupta',
    class: 'VII C',
    parents: 'Mr. & Mrs. Gupta',
    contact: '+91 9123412345',
    attendance: 85,
    feesPaidPercent: 40,
    assignmentsPending: 4,
    nextFeeDue: '2025-01-20',
    sessions: [
      { subject: 'Physics', time: '8:00 AM', link: 'https://zoom.example/physics' },
    ],
    credentials: {
      password: 'Rohan@123',
    },
  },
  {
    admissionNo: 'SBS2025/138',
    name: 'Sneha Verma',
    class: 'X A',
    parents: 'Mr. & Mrs. Verma',
    contact: '+91 9876123456',
    attendance: 98,
    feesPaidPercent: 95,
    assignmentsPending: 0,
    nextFeeDue: '2025-02-28',
    sessions: [
      { subject: 'Chemistry', time: '9:30 AM', link: 'https://zoom.example/chemistry' },
      { subject: 'Maths', time: '11:30 AM', link: 'https://zoom.example/maths' },
    ],
    credentials: {
      password: 'Sneha@123',
    },
  },
  {
    admissionNo: 'SBS2025/139',
    name: 'Vikram Singh',
    class: 'VIII B',
    parents: 'Mr. & Mrs. Singh',
    contact: '+91 8899776655',
    attendance: 78,
    feesPaidPercent: 20,
    assignmentsPending: 6,
    nextFeeDue: '2025-01-10',
    sessions: [
      { subject: 'Biology', time: '10:30 AM', link: 'https://zoom.example/biology' },
    ],
    credentials: {
      password: 'Vikram@123',
    },
  },
];

const feeLedger = {
  'SBS2025/087': [
    { term: 'Q1', amount: 19500, paidOn: '2024-04-12', mode: 'UPI' },
    { term: 'Q2', amount: 19500, paidOn: '2024-07-10', mode: 'NetBanking' },
    { term: 'Q3', amount: 19500, paidOn: null, mode: null },
    { term: 'Q4', amount: 19500, paidOn: null, mode: null },
  ],
  'SBS2025/102': [
    { term: 'Q1', amount: 18000, paidOn: '2024-04-08', mode: 'UPI' },
    { term: 'Q2', amount: 18000, paidOn: '2024-07-05', mode: 'Card' },
    { term: 'Q3', amount: 18000, paidOn: '2024-10-06', mode: 'UPI' },
    { term: 'Q4', amount: 18000, paidOn: '2025-01-03', mode: 'UPI' },
  ],
  'SBS2025/134': [
    { term: 'Q1', amount: 21000, paidOn: '2024-04-20', mode: 'Cash' },
    { term: 'Q2', amount: 21000, paidOn: null, mode: null },
    { term: 'Q3', amount: 21000, paidOn: null, mode: null },
    { term: 'Q4', amount: 21000, paidOn: null, mode: null },
  ],
  'SBS2025/135': [
    { term: 'Q1', amount: 20000, paidOn: '2024-04-15', mode: 'UPI' },
    { term: 'Q2', amount: 20000, paidOn: '2024-07-20', mode: 'Cash' },
  ],
  'SBS2025/136': [
    { term: 'Q1', amount: 22000, paidOn: '2024-04-10', mode: 'NetBanking' },
    { term: 'Q2', amount: 22000, paidOn: '2024-07-15', mode: 'UPI' },
    { term: 'Q3', amount: 22000, paidOn: '2024-10-10', mode: 'Card' },
  ],
  'SBS2025/137': [
    { term: 'Q1', amount: 18000, paidOn: '2024-04-05', mode: 'Cash' },
  ],
  'SBS2025/138': [
    { term: 'Q1', amount: 23000, paidOn: '2024-04-02', mode: 'UPI' },
    { term: 'Q2', amount: 23000, paidOn: '2024-07-02', mode: 'UPI' },
    { term: 'Q3', amount: 23000, paidOn: '2024-10-02', mode: 'UPI' },
  ],
  'SBS2025/139': [
    { term: 'Q1', amount: 19000, paidOn: '2024-04-25', mode: 'Cash' },
  ],
};

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

app.get('/', (_, res) => {
  res.json({
    status: 'ok',
    message: 'SBS Academy Portal backend is running.',
  });
});

app.get('/api/students', (_, res) => {
  res.json(students);
});

app.get('/api/students/:admissionNo', (req, res) => {
  const student = students.find(
    (item) => item.admissionNo.toLowerCase() === req.params.admissionNo.toLowerCase(),
  );
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  return res.json(student);
});

app.get('/api/students/:admissionNo/fees', (req, res) => {
  const ledger = feeLedger[req.params.admissionNo];
  if (!ledger) {
    return res.status(404).json({ error: 'Fee records not found' });
  }
  return res.json(ledger);
});

app.post('/api/login', (req, res) => {
  const { admissionNo, password } = req.body || {};

  if (!admissionNo || !password) {
    return res.status(400).json({ error: 'Missing admission number or password' });
  }

  const student = students.find(
    (item) => item.admissionNo.toLowerCase() === (admissionNo || '').toLowerCase(),
  );
  if (!student) {
    return res.status(401).json({ error: 'Invalid admission number or password' });
  }

  if (student.credentials.password !== password) {
    return res.status(401).json({ error: 'Invalid admission number or password' });
  }

  return res.json({
    token: 'mock-jwt-token',
    student: {
      admissionNo: student.admissionNo,
      name: student.name,
      class: student.class,
      attendance: student.attendance,
      feesPaidPercent: student.feesPaidPercent,
      assignmentsPending: student.assignmentsPending,
    },
    sessions: student.sessions,
  });
});

// ---------------------------------------------------------------------------

app.listen(PORT, () => {
  console.log(`SBS Academy backend running on http://localhost:${PORT}`);
});

