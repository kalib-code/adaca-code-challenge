import React, { memo } from 'react';
import { Patient } from '../types/patient';

interface PatientCardProps {
  patient: Patient;
  className?: string;
}

const getStatusColor = (status: Patient['status']) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'inactive':
      return 'bg-yellow-100 text-yellow-800';
    case 'discharged':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const calculateAge = (dateOfBirth: string) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

export const PatientCard = memo<PatientCardProps>(({ patient, className = "" }) => {
  const age = calculateAge(patient.dateOfBirth);

  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow ${className}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {patient.firstName} {patient.lastName}
          </h3>
          <p className="text-sm text-gray-600">ID: {patient.id}</p>
        </div>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
          {patient.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm font-medium text-gray-700">Contact</p>
          <p className="text-sm text-gray-600">{patient.email}</p>
          <p className="text-sm text-gray-600">{patient.phone}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700">Demographics</p>
          <p className="text-sm text-gray-600">
            {age} years old • {patient.gender}
          </p>
          <p className="text-sm text-gray-600">
            DOB: {formatDate(patient.dateOfBirth)}
          </p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700">Address</p>
        <p className="text-sm text-gray-600">
          {patient.address.street}, {patient.address.city}, {patient.address.state} {patient.address.zipCode}
        </p>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700">Emergency Contact</p>
        <p className="text-sm text-gray-600">
          {patient.emergencyContact.name} ({patient.emergencyContact.relationship})
        </p>
        <p className="text-sm text-gray-600">{patient.emergencyContact.phone}</p>
      </div>

      {patient.medicalHistory.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Medical History</p>
          <div className="flex flex-wrap gap-2">
            {patient.medicalHistory.map((condition, index) => (
              <span 
                key={index}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {condition}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});