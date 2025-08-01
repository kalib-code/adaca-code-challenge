import { gql } from '@apollo/client';

export const GET_PATIENTS = gql`
  query GetPatients($page: Int, $limit: Int, $search: String, $status: String, $gender: String) {
    patients(page: $page, limit: $limit, search: $search, status: $status, gender: $gender) {
      patients {
        id
        firstName
        lastName
        email
        phone
        dateOfBirth
        gender
        address {
          street
          city
          state
          zipCode
          country
        }
        emergencyContact {
          name
          relationship
          phone
        }
        medicalHistory
        status
        createdAt
        updatedAt
      }
      pagination {
        currentPage
        totalPages
        totalItems
        itemsPerPage
      }
    }
  }
`;

export const ADD_PATIENT = gql`
  mutation AddPatient($input: AddPatientInput!) {
    addPatient(input: $input) {
      id
      firstName
      lastName
      email
      phone
      dateOfBirth
      gender
      address {
        street
        city
        state
        zipCode
        country
      }
      emergencyContact {
        name
        relationship
        phone
      }
      medicalHistory
      status
      createdAt
      updatedAt
    }
  }
`;