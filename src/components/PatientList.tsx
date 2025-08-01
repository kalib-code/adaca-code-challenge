import React, { memo, useCallback, useMemo } from 'react';
import { usePatients } from '../hooks/usePatients';
import { PatientCard } from './PatientCard';
import { SearchInput, FilterDropdown, LoadingSpinner, ErrorMessage, Pagination } from './ui';
import { PatientFilters } from '../types/patient';

export const PatientList = memo(() => {
  const { 
    patients, 
    loading, 
    error, 
    pagination, 
    filters, 
    setFilters, 
    setPage, 
    refetch 
  } = usePatients(6);

  const statusOptions = useMemo(() => [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'discharged', label: 'Discharged' }
  ], []);

  const genderOptions = useMemo(() => [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' }
  ], []);

  const handleSearchChange = useCallback((search: string) => {
    setFilters({ ...filters, search: search.trim() || undefined });
  }, [filters, setFilters]);

  const handleStatusFilter = useCallback((status: string) => {
    setFilters({ ...filters, status: status || undefined });
  }, [filters, setFilters]);

  const handleGenderFilter = useCallback((gender: string) => {
    setFilters({ ...filters, gender: gender || undefined });
  }, [filters, setFilters]);

  const clearFilters = useCallback(() => {
    setFilters({});
  }, [setFilters]);

  const hasActiveFilters = useMemo(() => {
    return !!(filters.search || filters.status || filters.gender);
  }, [filters]);

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorMessage 
          message={error} 
          onRetry={refetch}
          className="mb-6"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Patient Management</h1>
        <p className="text-gray-600">Manage and view patient information</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="md:col-span-2">
            <SearchInput
              value={filters.search || ''}
              onChange={handleSearchChange}
              placeholder="Search by name, email, or phone..."
            />
          </div>
          <FilterDropdown
            value={filters.status || ''}
            onChange={handleStatusFilter}
            options={statusOptions}
            placeholder="Filter by status"
          />
          <FilterDropdown
            value={filters.gender || ''}
            onChange={handleGenderFilter}
            options={genderOptions}
            placeholder="Filter by gender"
          />
        </div>
        
        {hasActiveFilters && (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Active filters:</span>
              {filters.search && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Search: "{filters.search}"
                </span>
              )}
              {filters.status && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Status: {filters.status}
                </span>
              )}
              {filters.gender && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  Gender: {filters.gender}
                </span>
              )}
            </div>
            <button
              onClick={clearFilters}
              className="text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <LoadingSpinner size="lg" className="py-12" />
      ) : patients.length === 0 ? (
        <div className="text-center py-12">
          <svg 
            className="mx-auto h-12 w-12 text-gray-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" 
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No patients found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {hasActiveFilters 
              ? 'Try adjusting your search criteria or filters.' 
              : 'Get started by adding your first patient.'
            }
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
            {patients.map((patient) => (
              <PatientCard 
                key={patient.id} 
                patient={patient} 
              />
            ))}
          </div>

          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
            className="mt-8"
          />

          <div className="mt-4 text-center text-sm text-gray-500">
            Showing {patients.length} of {pagination.totalItems} patients
          </div>
        </>
      )}
    </div>
  );
});