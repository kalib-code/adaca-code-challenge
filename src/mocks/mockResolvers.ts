import { mockPatients } from './mockData';
import { Patient, AddPatientInput, PatientFilters, PatientsResponse } from '../types/patient';

export class MockPatientService {
  private patients: Patient[] = [...mockPatients];
  private nextId = 7;

  async getPatients(
    page: number = 1,
    limit: number = 10,
    search?: string,
    status?: string,
    gender?: string
  ): Promise<PatientsResponse> {
    await new Promise(resolve => setTimeout(resolve, 500));

    let filteredPatients = [...this.patients];

    if (search) {
      const searchLower = search.toLowerCase();
      filteredPatients = filteredPatients.filter(patient =>
        patient.firstName.toLowerCase().includes(searchLower) ||
        patient.lastName.toLowerCase().includes(searchLower) ||
        patient.email.toLowerCase().includes(searchLower) ||
        patient.phone.includes(search)
      );
    }

    if (status) {
      filteredPatients = filteredPatients.filter(patient => patient.status === status);
    }

    if (gender) {
      filteredPatients = filteredPatients.filter(patient => patient.gender === gender);
    }

    const totalItems = filteredPatients.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPatients = filteredPatients.slice(startIndex, endIndex);

    return {
      patients: paginatedPatients,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        itemsPerPage: limit
      }
    };
  }

  async addPatient(input: AddPatientInput): Promise<Patient> {
    await new Promise(resolve => setTimeout(resolve, 800));

    const newPatient: Patient = {
      ...input,
      id: this.nextId.toString(),
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      medicalHistory: input.medicalHistory || []
    };

    this.patients.push(newPatient);
    this.nextId++;

    return newPatient;
  }
}

export const mockPatientService = new MockPatientService();