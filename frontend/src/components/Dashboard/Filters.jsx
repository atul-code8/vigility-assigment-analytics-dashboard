import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import api from "../../services/api";

const Filters = ({ filters, setDateRange, setAgeGroup, setGender, reset }) => {
  const handleTrack = async (feature) => {
    try {
      await api.post("/track", { feature_name: feature });
    } catch (err) {
      console.error("Failed to track filter change");
    }
  };

  return (
    <div className="relative bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-gray-100 shadow-sm mb-8">
      <div className="flex flex-wrap items-end gap-6">
        {/* Date Range */}
        <div className="flex-1 min-w-[300px]">
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Date Range
          </label>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <DatePicker
                selected={filters.dateStart}
                onChange={(date) => {
                  setDateRange(date, filters.dateEnd);
                  handleTrack("filter_date");
                }}
                selectsStart
                startDate={filters.dateStart}
                endDate={filters.dateEnd}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                placeholderText="Start Date"
                portalId="root"
              />
            </div>
            <span className="text-gray-400">to</span>
            <div className="relative flex-1">
              <DatePicker
                selected={filters.dateEnd}
                onChange={(date) => {
                  setDateRange(filters.dateStart, date);
                  handleTrack("filter_date");
                }}
                selectsEnd
                startDate={filters.dateStart}
                endDate={filters.dateEnd}
                minDate={filters.dateStart}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                placeholderText="End Date"
                portalId="root"
              />
            </div>
          </div>
        </div>

        {/* Age Group */}
        <div className="w-48">
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Age Group
          </label>
          <select
            value={filters.ageGroup}
            onChange={(e) => {
              setAgeGroup(e.target.value);
              handleTrack("filter_age");
            }}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
          >
            <option value="All">All Ages</option>
            <option value="<18">&lt; 18</option>
            <option value="18-40">18 - 40</option>
            <option value=">40">&gt; 40</option>
          </select>
        </div>

        {/* Gender */}
        <div className="w-48">
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Gender
          </label>
          <select
            value={filters.gender}
            onChange={(e) => {
              setGender(e.target.value);
              handleTrack("filter_gender");
            }}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
          >
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Reset */}
        <button
          onClick={reset}
          className="px-6 py-2.5 text-sm font-bold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Filters;
