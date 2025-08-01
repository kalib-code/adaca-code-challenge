export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: Address;
  emergencyContact: EmergencyContact;
  medicalHistory: string[];
  status: PatientStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export type PatientStatus = 'active' | 'inactive' | 'discharged';

export interface PatientFilters {
  status?: PatientStatus;
  gender?: Patient['gender'];
  search?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface PatientsResponse {
  patients: Patient[];
  pagination: PaginationInfo;
}

export interface AddPatientInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Patient['gender'];
  address: Address;
  emergencyContact: EmergencyContact;
  medicalHistory?: string[];
}