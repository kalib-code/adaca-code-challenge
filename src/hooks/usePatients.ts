import { useState, useEffect, useCallback, useMemo } from 'react';
import { Patient, PatientFilters, PatientsResponse } from '../types/patient';
import { mockPatientService } from '../mocks/mockResolvers';

interface UsePatientsResult {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
  filters: PatientFilters;
  setFilters: (filters: PatientFilters) => void;
  setPage: (page: number) => void;
  refetch: () => void;
}

export const usePatients = (initialItemsPerPage: number = 6): UsePatientsResult => {
  const [data, setData] = useState<PatientsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<PatientFilters>({});

  const fetchPatients = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await mockPatientService.getPatients(
        currentPage,
        initialItemsPerPage,
        filters.search,
        filters.status,
        filters.gender
      );
      
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching patients');
    } finally {
      setLoading(false);
    }
  }, [currentPage, initialItemsPerPage, filters]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleSetFilters = useCallback((newFilters: PatientFilters) => {
    setFilters(newFilters);
  }, []);

  const handleSetPage = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const result = useMemo((): UsePatientsResult => ({
    patients: data?.patients || [],
    loading,
    error,
    pagination: data?.pagination || {
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      itemsPerPage: initialItemsPerPage
    },
    filters,
    setFilters: handleSetFilters,
    setPage: handleSetPage,
    refetch: fetchPatients
  }), [data, loading, error, filters, handleSetFilters, handleSetPage, fetchPatients, initialItemsPerPage]);

  return result;
};