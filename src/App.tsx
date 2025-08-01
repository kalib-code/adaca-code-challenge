import { useCallback, useState } from 'react';
import { AddPatientForm } from './components/AddPatientForm';
import { PatientList } from './components/PatientList';

type ViewMode = 'list' | 'add';

function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('list');

  const handleShowAddForm = useCallback(() => {
    setCurrentView('add');
  }, []);

  const handleShowList = useCallback(() => {
    setCurrentView('list');
  }, []);

  const handlePatientAdded = useCallback(() => {
    setCurrentView('list');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                Healthcare Management
              </h1>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleShowList}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  currentView === 'list'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Patient List
              </button>
              <button
                onClick={handleShowAddForm}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  currentView === 'add'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Add Patient
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-8">
        {currentView === 'list' ? (
          <div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Patients</h2>
                  <p className="text-gray-600">Manage your patient records</p>
                </div>
                <button
                  onClick={handleShowAddForm}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                  Add New Patient
                </button>
              </div>
            </div>
            <PatientList />
          </div>
        ) : (
          <AddPatientForm
            onSuccess={handlePatientAdded}
            onCancel={handleShowList}
          />
        )}
      </main>
    </div>
  );
}

export default App;
