import React, { useState } from 'react';
import useAnalytics from '../hooks/useAnalytics';
import useFilters from '../hooks/useFilters';
import Header from '../components/Common/Header';
import Filters from '../components/Dashboard/Filters';
import BarChart from '../components/Dashboard/Charts/BarChart';
import LineChart from '../components/Dashboard/Charts/LineChart';
import Loader from '../components/Common/Loader';

const DashboardPage = () => {
  const { filters, setDateRange, setAgeGroup, setGender, reset } = useFilters();
  const { data, loading, error } = useAnalytics(filters);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleBarClick = (featureName) => {
    setSelectedFeature(featureName);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-100 text-center max-w-md">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfdfe]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Performance Overview</h1>
            <p className="text-gray-500 font-medium">Real-time engagement metrics across features</p>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-bold border border-indigo-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Live Updates
          </div>
        </div>

        <Filters 
          filters={filters}
          setDateRange={setDateRange}
          setAgeGroup={setAgeGroup}
          setGender={setGender}
          reset={reset}
        />

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <BarChart 
              data={data.totalClicks} 
              onBarClick={handleBarClick}
              selectedFeature={selectedFeature}
            />
            
            <LineChart 
              data={data.clicksDaily}
              selectedFeature={selectedFeature}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
