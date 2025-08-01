import { Patient } from '../types/patient';

export const mockPatients: Patient[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0123',
    dateOfBirth: '1985-05-15',
    gender: 'male',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Spouse',
      phone: '+1-555-0124'
    },
    medicalHistory: ['Hypertension', 'Diabetes Type 2'],
    status: 'active',
    createdAt: '2024-01-15T08:30:00Z',
    updatedAt: '2024-01-15T08:30:00Z'
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+1-555-0125',
    dateOfBirth: '1990-08-22',
    gender: 'female',
    address: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    },
    emergencyContact: {
      name: 'Mike Johnson',
      relationship: 'Brother',
      phone: '+1-555-0126'
    },
    medicalHistory: ['Asthma'],
    status: 'active',
    createdAt: '2024-01-16T10:15:00Z',
    updatedAt: '2024-01-16T10:15:00Z'
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@example.com',
    phone: '+1-555-0127',
    dateOfBirth: '1978-12-03',
    gender: 'male',
    address: {
      street: '789 Pine St',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'USA'
    },
    emergencyContact: {
      name: 'Lisa Brown',
      relationship: 'Wife',
      phone: '+1-555-0128'
    },
    medicalHistory: ['Heart Disease', 'High Cholesterol'],
    status: 'inactive',
    createdAt: '2024-01-17T14:20:00Z',
    updatedAt: '2024-01-17T14:20:00Z'
  },
  {
    id: '4',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@example.com',
    phone: '+1-555-0129',
    dateOfBirth: '1995-03-18',
    gender: 'female',
    address: {
      street: '321 Elm Dr',
      city: 'Houston',
      state: 'TX',
      zipCode: '77001',
      country: 'USA'
    },
    emergencyContact: {
      name: 'Robert Davis',
      relationship: 'Father',
      phone: '+1-555-0130'
    },
    medicalHistory: [],
    status: 'active',
    createdAt: '2024-01-18T16:45:00Z',
    updatedAt: '2024-01-18T16:45:00Z'
  },
  {
    id: '5',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'david.wilson@example.com',
    phone: '+1-555-0131',
    dateOfBirth: '1982-07-11',
    gender: 'male',
    address: {
      street: '654 Maple Ln',
      city: 'Phoenix',
      state: 'AZ',
      zipCode: '85001',
      country: 'USA'
    },
    emergencyContact: {
      name: 'Jennifer Wilson',
      relationship: 'Sister',
      phone: '+1-555-0132'
    },
    medicalHistory: ['Allergies', 'Migraine'],
    status: 'discharged',
    createdAt: '2024-01-19T09:10:00Z',
    updatedAt: '2024-01-19T09:10:00Z'
  },
  {
    id: '6',
    firstName: 'Jessica',
    lastName: 'Miller',
    email: 'jessica.miller@example.com',
    phone: '+1-555-0133',
    dateOfBirth: '1988-11-27',
    gender: 'female',
    address: {
      street: '987 Cedar Blvd',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19101',
      country: 'USA'
    },
    emergencyContact: {
      name: 'Mark Miller',
      relationship: 'Husband',
      phone: '+1-555-0134'
    },
    medicalHistory: ['Pregnancy', 'Gestational Diabetes'],
    status: 'active',
    createdAt: '2024-01-20T11:30:00Z',
    updatedAt: '2024-01-20T11:30:00Z'
  }
];