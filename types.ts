
export enum UserRole {
  GOVERNOR = 'governor',
  DEPUTY_GOVERNOR = 'deputy_governor',
  HEAD_OF_SERVICE = 'head_of_service',
  COMMISSIONER = 'commissioner',
  PER_SEC = 'permanent_secretary',
  STAFF_OFFICER = 'staff_officer',
  DESK_OFFICER = 'hr_desk_officer',
  HEAD_OF_DEPARTMENT = 'head_of_department',
  MINISTRY_ADMIN = 'ministry_admin',
  AGENCY_ADMIN = 'agency_admin',
  DIRECTOR = 'director',
  VERIFICATION_OFFICER = 'verification_officer',
  INTERNAL_AUDITOR = 'internal_auditor',
  FINANCE_AUDITOR = 'finance_auditor',
  PAYROLL_INTEL_OFFICER = 'payroll_intel_officer',
  ATTENDANCE_OFFICER = 'attendance_officer',
  ACCOUNTANT_GENERAL = 'accountant_general',
  CIVIL_SERVANT = 'civil_servant',
  ADMIN = 'admin'
}

export type IdentityStatus = 'NOT_FOUND' | 'ENROLLED' | 'VERIFIED' | 'PENDING_REVIEW' | 'FLAGGED' | 'REJECTED';

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other'
}

export enum MaritalStatus {
  SINGLE = 'Single',
  MARRIED = 'Married',
  DIVORCED = 'Divorced',
  WIDOWED = 'Widowed'
}

export enum GovtLevel {
  STATE = 'State',
  LOCAL = 'Local'
}

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  identityStatus: IdentityStatus;
  gradeLevel?: number;
  ministryId?: string;
  agencyId?: string;
  departmentId?: string;
  avatarUrl?: string;
  publicKey?: string;
}

export interface ForensicAnomaly {
    type: 'FEDERAL_DUPLICATION' | 'WITHDRAWAL_MISMATCH' | 'VELOCITY_FLAG' | 'COLLUSION_RISK';
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
    description: string;
    evidence: string;
}

export interface Employee {
  id: string;
  controlNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nin: string;
  bvn: string;
  ministry: string;
  agency?: string;
  department: string;
  functionalUnit?: 'ICT' | 'HRM' | 'Accounts' | 'Legal' | 'Procurement' | 'None';
  gradeLevel: number;
  step: number;
  dob: string;
  dateOfFirstAppointment: string;
  gender: Gender;
  maritalStatus: MaritalStatus;
  govtLevel: GovtLevel;
  stateOrigin: string;
  lgaOrigin: string;
  workAreaId: string;
  status: 'ACTIVE' | 'RETIRED' | 'SUSPENDED' | 'FLAGGED';
  identityStatus: IdentityStatus;
  verificationStatus?: 'PENDING' | 'VERIFIED' | 'REJECTED' | 'NEEDS_CORRECTION';
  flagReason?: string;
  passportUrl?: string;
  ndprConsent: boolean;
  biometricHash?: string;
  digitalSignature?: string;
  lastBvnVerification?: string;
  lastNinVerification?: string;
  biometricStatus?: 'PENDING' | 'CAPTURED';
  verificationHistory?: { id: string, date: string, action: string, officerName: string }[];
  lastVerificationDate?: string;
  // Dynamic Resolution Fields
  localGovernment?: string;
  lga?: string;
  postingLocalGovernment?: string;
}

export interface Agency {
  id: string;
  name: string;
  status: 'ACTIVE' | 'INACTIVE';
  staffCount?: number;
  localGovernment?: string;
}

export interface Unit {
  id: string;
  name: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Department {
  id: string;
  name: string;
  status: 'ACTIVE' | 'INACTIVE';
  units?: Unit[];
  localGovernment?: string;
}

export interface Directorate {
  id: string;
  name: string;
  status: 'ACTIVE' | 'INACTIVE';
  departments: Department[];
}

export interface MinistryDef {
  id: string;
  name: string;
  status: 'ACTIVE' | 'INACTIVE';
  permSec?: string;
  code?: string;
  agencies: Agency[];
  directorates: Directorate[];
}

export interface HierarchyAuditEntry {
    id: string;
    action: 'CREATE' | 'UPDATE' | 'SOFT_DELETE' | 'RESET';
    type: 'MINISTRY' | 'AGENCY' | 'DIRECTORATE' | 'DEPARTMENT' | 'UNIT';
    targetName: string;
    actor: string;
    timestamp: string;
    details: string;
}

export interface WorkArea {
  id: string;
  name: string;
  code: string;
  ministry: string;
  lga: string;
  gpsLat: number;
  gpsLng: number;
  status?: 'ACTIVE' | 'ARCHIVED' | 'INACTIVE';
}

export type AttendanceStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'FAILED' | 'GEOFENCE_VIOLATION' | 'REVIEWED' | 'FLAGGED';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  timestamp: string;
  workAreaId: string;
  type: 'CLOCK_IN' | 'CLOCK_OUT';
  status: AttendanceStatus;
  method: 'FACE' | 'FINGERPRINT' | 'QR';
  gpsCoords?: { lat: number; lng: number };
  failureReason?: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  gradeLevel: number;
  step: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netPay: number;
  month: string;
  status: 'PAID' | 'HELD' | 'REMOVED' | 'PENDING' | 'QUARANTINED';
  maskedBVN?: string;
  verifiedBy?: string;
  anomalyReason?: string;
}

export interface Investigation {
  id: string;
  caseType: string;
  source: string;
  staffId: string;
  staffName: string;
  ministry: string;
  status: 'OPEN' | 'CLOSED' | 'IN_PROGRESS';
  assignedTo: string;
  openedBy: string;
  openedAt: string;
  notes: { id: string, author: string, text: string, date: string }[];
  evidence: { id: string, name: string, date: string, type: string, size: string }[];
}

export interface EagleEyeAnalysis {
  targetId: string;
  targetName: string;
  overallRisk: 'CLEAN' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  riskScore: number;
  timestamp: string;
  factors: string[];
  recommendation: string;
  analystRole: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reason?: string;
}

export interface VerificationCase {
  id: string;
  employeeId: string;
  employeeName: string;
  reason: string;
  openedBy: string;
  status: string;
}

export enum RetirementStatus {
  ACTIVE = 'ACTIVE',
  DUE_SOON = 'DUE_SOON',
  OVERDUE = 'OVERDUE',
  RETIRED = 'RETIRED'
}

export interface RetirementCase {
  id: string;
  employeeId: string;
  employeeName: string;
  controlNumber: string;
  retirementDate: string;
  stage: 'DETECTED' | 'HR_REVIEW' | 'CLEARANCE_PENDING' | 'SO_APPROVAL' | 'COMPLETED';
}

export interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  workAreaId: string;
  assignedCount: number;
}

export interface AttendanceCorrection {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface HRTransaction {
  id: string;
  type: string;
  employeeId: string;
  employeeName: string;
  timestamp: string;
  effectiveDate: string;
  details: string;
  actor: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  digitalSignature?: string;
}

export interface SystemHealth {
  biometricSync: 'OK' | 'ERROR';
  payrollSync: 'OK' | 'ERROR';
  dbIntegrity: 'OK' | 'ERROR';
  backupStatus: 'OK' | 'ERROR';
  lastBackup: string;
  serverUptime: string;
}

export interface LoginAudit {
  id: string;
  userId: string;
  username: string;
  timestamp: string;
  ipAddress: string;
  status: 'SUCCESS' | 'FAILED';
  device: string;
}

export const MOCK_USERS: User[] = [
  // --- EXECUTIVE COMMAND CENTER ---
  { 
    id: 'u12', 
    username: 'niger_governor', 
    fullName: 'Mohammed Bago', 
    role: UserRole.GOVERNOR, 
    identityStatus: 'VERIFIED',
    gradeLevel: 17, 
    ministryId: 'Government House' 
  },
  { 
    id: 'u17', 
    username: 'deputy_gov_niger', 
    fullName: 'Yakubu Garba', 
    role: UserRole.DEPUTY_GOVERNOR, 
    identityStatus: 'VERIFIED',
    gradeLevel: 17, 
    ministryId: 'Government House' 
  },
  { 
    id: 'u16', 
    username: 'hos_niger', 
    fullName: 'Abubakar Usman', 
    role: UserRole.HEAD_OF_SERVICE, 
    identityStatus: 'VERIFIED',
    gradeLevel: 17, 
    ministryId: 'Office of the Head of Service'
  },

  // --- BUREAU LEADERS ---
  { 
    id: 'u8', 
    username: 'audit_lead', 
    fullName: 'Sadiq Mohammed', 
    role: UserRole.INTERNAL_AUDITOR, 
    identityStatus: 'VERIFIED',
    gradeLevel: 15, 
    ministryId: 'Office of the Auditor General',
    departmentId: 'Investigation Unit'
  },
  { 
    id: 'u9', 
    username: 'payroll_intel', 
    fullName: 'Victor Eze', 
    role: UserRole.PAYROLL_INTEL_OFFICER, 
    identityStatus: 'VERIFIED',
    gradeLevel: 14, 
    ministryId: 'Ministry of Finance',
    departmentId: 'Payroll Monitoring Unit'
  },
  { 
    id: 'u15', 
    username: 'AG_NIGER', 
    fullName: 'Alhaji Bello Sani', 
    role: UserRole.ACCOUNTANT_GENERAL, 
    identityStatus: 'VERIFIED',
    gradeLevel: 17, 
    ministryId: 'Ministry of Finance'
  },

  // --- NEW: LEADERSHIP & ADMIN ROLES ---
  { 
    id: 'u18', 
    username: 'comm_health', 
    fullName: 'Dr. Ibrahim Bello', 
    role: UserRole.COMMISSIONER, 
    identityStatus: 'VERIFIED',
    gradeLevel: 17, 
    ministryId: 'Ministry of Health' 
  },
  { 
    id: 'u19', 
    username: 'ps_works', 
    fullName: 'Engr. Musa Kontagora', 
    role: UserRole.PER_SEC, 
    identityStatus: 'VERIFIED',
    gradeLevel: 17, 
    ministryId: 'Ministry of Works & Infrastructural Development' 
  },
  { 
    id: 'u20', 
    username: 'dir_legal', 
    fullName: 'Barr. Aisha Yusuf', 
    role: UserRole.DIRECTOR, 
    identityStatus: 'VERIFIED',
    gradeLevel: 16, 
    ministryId: 'Ministry of Justice',
    departmentId: 'Legal Drafting'
  },
  { 
    id: 'u21', 
    username: 'min_admin_niger', 
    fullName: 'Admin User', 
    role: UserRole.MINISTRY_ADMIN, 
    identityStatus: 'VERIFIED',
    gradeLevel: 15, 
    ministryId: 'Ministry of Finance' 
  },
  { 
    id: 'u22', 
    username: 'admin_agency', 
    fullName: 'Agency Controller', 
    role: UserRole.AGENCY_ADMIN, 
    identityStatus: 'VERIFIED',
    gradeLevel: 15, 
    agencyId: 'Universal Basic Education Board (UBEB)',
    ministryId: 'Ministry of Basic & Secondary Education'
  },

  // --- MINISTRY ADMINISTRATORS ---
  { 
    id: 'u3', 
    username: 'so_health', 
    fullName: 'Halima Sadiq', 
    role: UserRole.STAFF_OFFICER, 
    identityStatus: 'VERIFIED',
    gradeLevel: 15, 
    ministryId: 'Ministry of Health',
    departmentId: 'Minister’s Office'
  },
  { 
    id: 'u2', 
    username: 'hr_health_personnel', 
    fullName: 'Fatima Lawal', 
    role: UserRole.DESK_OFFICER, 
    identityStatus: 'VERIFIED',
    gradeLevel: 10, 
    ministryId: 'Ministry of Health',
    departmentId: 'Personnel'
  },

  // --- SYSTEM ADMIN ---
  { 
    id: 'u13', 
    username: 'superadmin', 
    fullName: 'System Administrator', 
    role: UserRole.ADMIN, 
    identityStatus: 'VERIFIED',
    gradeLevel: 0, 
    ministryId: 'ALL' 
  },

  // --- REGULAR STAFF ---
  { 
    id: 'u1', 
    username: 'musa05', 
    fullName: 'Musa Abdullahi', 
    role: UserRole.CIVIL_SERVANT, 
    identityStatus: 'VERIFIED',
    gradeLevel: 5, 
    ministryId: 'Ministry of Works & Infrastructural Development',
    departmentId: 'General Services'
  }
];
