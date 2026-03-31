import { BsListUl, BsPlus } from "solid-icons/bs";
import { useNavigate } from "@solidjs/router";

export const StudentsHubPage = () => {
  const navigate = useNavigate();

  return (
    <div class="space-y-8">
      {/* Header */}
      <div>
        <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Students</h1>
        <p class="text-gray-500 mt-1">Manage student records and admissions</p>
      </div>

      {/* Options */}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {/* View Students */}
        <button
          onClick={() => navigate("/students/list")}
          class="group text-left bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <div class="h-2 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
          <div class="p-8">
            <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 mb-5 group-hover:scale-110 transition-transform duration-300">
              <BsListUl class="w-7 h-7 text-white" />
            </div>
            <h2 class="text-xl font-bold text-gray-800 mb-2">View Students</h2>
            <p class="text-sm text-gray-500 mb-4">Browse, search, filter and manage all student records. View in grid or table format.</p>
            <div class="flex items-center space-x-2 text-blue-600 font-medium text-sm group-hover:space-x-3 transition-all">
              <span>Open Students List</span>
              <span>→</span>
            </div>
          </div>
        </button>

        {/* Add Student */}
        <button
          onClick={() => navigate("/students/add")}
          class="group text-left bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <div class="h-2 bg-gradient-to-r from-green-500 to-emerald-500"></div>
          <div class="p-8">
            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25 mb-5 group-hover:scale-110 transition-transform duration-300">
              <BsPlus class="w-7 h-7 text-white" />
            </div>
            <h2 class="text-xl font-bold text-gray-800 mb-2">Add Student</h2>
            <p class="text-sm text-gray-500 mb-4">Register a new student with complete information including personal, parent, and address details.</p>
            <div class="flex items-center space-x-2 text-green-600 font-medium text-sm group-hover:space-x-3 transition-all">
              <span>Open Registration Form</span>
              <span>→</span>
            </div>
          </div>
        </button>
      </div>

      {/* Quick Stats */}
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Students</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">1,245</p>
        </div>
        <div class="bg-green-50/80 backdrop-blur-xl rounded-2xl border border-green-100 shadow-sm p-4">
          <p class="text-xs font-medium text-green-500 uppercase tracking-wider">Active</p>
          <p class="text-2xl font-bold text-green-600 mt-1">1,180</p>
        </div>
        <div class="bg-blue-50/80 backdrop-blur-xl rounded-2xl border border-blue-100 shadow-sm p-4">
          <p class="text-xs font-medium text-blue-500 uppercase tracking-wider">Male</p>
          <p class="text-2xl font-bold text-blue-600 mt-1">680</p>
        </div>
        <div class="bg-pink-50/80 backdrop-blur-xl rounded-2xl border border-pink-100 shadow-sm p-4">
          <p class="text-xs font-medium text-pink-500 uppercase tracking-wider">Female</p>
          <p class="text-2xl font-bold text-pink-600 mt-1">565</p>
        </div>
      </div>
    </div>
  );
};
