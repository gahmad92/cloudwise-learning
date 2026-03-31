import { BsPlus, BsTrash, BsPencil, BsSearch, BsPerson, BsEnvelope, BsTelephone, BsGeoAlt, BsBook, BsPeople, BsEye, BsX, BsDownload, BsFilter, BsGrid, BsListUl } from "solid-icons/bs";
import { useNavigate } from "@solidjs/router";
import { createSignal } from "solid-js";

type Student = {
  id: number;
  name: string;
  email: string;
  phone: string;
  grade: string;
  section: string;
  rollNo: string;
  gender: "Male" | "Female" | "Other";
  dob: string;
  address: string;
  parentName: string;
  parentPhone: string;
  status: "active" | "inactive";
  avatar?: string;
  joinDate: string;
};

const mockStudents: Student[] = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@school.com", phone: "+91 98765 43210", grade: "10", section: "A", rollNo: "10A-001", gender: "Male", dob: "2010-03-15", address: "123 MG Road, Delhi", parentName: "Rajesh Sharma", parentPhone: "+91 98765 43211", status: "active", joinDate: "2020-04-01" },
  { id: 2, name: "Priya Patel", email: "priya.patel@school.com", phone: "+91 98765 43220", grade: "10", section: "A", rollNo: "10A-002", gender: "Female", dob: "2010-07-22", address: "45 Park Street, Mumbai", parentName: "Sunita Patel", parentPhone: "+91 98765 43221", status: "active", joinDate: "2020-04-01" },
  { id: 3, name: "Rohan Gupta", email: "rohan.gupta@school.com", phone: "+91 98765 43230", grade: "11", section: "B", rollNo: "11B-001", gender: "Male", dob: "2009-01-10", address: "78 Lake View, Bangalore", parentName: "Amit Gupta", parentPhone: "+91 98765 43231", status: "active", joinDate: "2019-04-01" },
  { id: 4, name: "Ananya Singh", email: "ananya.singh@school.com", phone: "+91 98765 43240", grade: "9", section: "A", rollNo: "09A-001", gender: "Female", dob: "2011-11-05", address: "56 River Side, Kolkata", parentName: "Vikram Singh", parentPhone: "+91 98765 43241", status: "active", joinDate: "2021-04-01" },
  { id: 5, name: "Karan Mehta", email: "karan.mehta@school.com", phone: "+91 98765 43250", grade: "12", section: "A", rollNo: "12A-001", gender: "Male", dob: "2008-05-18", address: "90 Hill Top, Pune", parentName: "Deepa Mehta", parentPhone: "+91 98765 43251", status: "active", joinDate: "2018-04-01" },
  { id: 6, name: "Sneha Reddy", email: "sneha.reddy@school.com", phone: "+91 98765 43260", grade: "10", section: "B", rollNo: "10B-001", gender: "Female", dob: "2010-09-30", address: "34 Green Park, Hyderabad", parentName: "Ravi Reddy", parentPhone: "+91 98765 43261", status: "inactive", joinDate: "2020-04-01" },
  { id: 7, name: "Arjun Nair", email: "arjun.nair@school.com", phone: "+91 98765 43270", grade: "11", section: "A", rollNo: "11A-001", gender: "Male", dob: "2009-02-14", address: "67 Beach Road, Kochi", parentName: "Lakshmi Nair", parentPhone: "+91 98765 43271", status: "active", joinDate: "2019-04-01" },
  { id: 8, name: "Diya Kapoor", email: "diya.kapoor@school.com", phone: "+91 98765 43280", grade: "9", section: "B", rollNo: "09B-001", gender: "Female", dob: "2011-06-25", address: "23 Market Street, Jaipur", parentName: "Sanjay Kapoor", parentPhone: "+91 98765 43281", status: "active", joinDate: "2021-04-01" },
];

const avatarColors = [
  "from-blue-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-violet-400 to-purple-500",
  "from-rose-400 to-pink-500",
  "from-amber-400 to-orange-500",
  "from-cyan-400 to-blue-500",
  "from-fuchsia-400 to-pink-500",
  "from-lime-400 to-green-500",
];

const gradeOptions = ["9", "10", "11", "12"];
const sectionOptions = ["A", "B", "C", "D"];

export const StudentsListPage = () => {
  const navigate = useNavigate();
  const [students, setStudents] = createSignal(mockStudents);
  const [searchTerm, setSearchTerm] = createSignal("");
  const [filterGrade, setFilterGrade] = createSignal("all");
  const [filterStatus, setFilterStatus] = createSignal("all");
  const [viewMode, setViewMode] = createSignal<"grid" | "table">("grid");
  const [showDetail, setShowDetail] = createSignal<Student | null>(null);

  const filteredStudents = () =>
    students().filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchTerm().toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm().toLowerCase()) ||
        s.rollNo.toLowerCase().includes(searchTerm().toLowerCase());
      const matchesGrade = filterGrade() === "all" || s.grade === filterGrade();
      const matchesStatus = filterStatus() === "all" || s.status === filterStatus();
      return matchesSearch && matchesGrade && matchesStatus;
    });

  const stats = {
    total: students().length,
    active: students().filter(s => s.status === "active").length,
    inactive: students().filter(s => s.status === "inactive").length,
    male: students().filter(s => s.gender === "Male").length,
    female: students().filter(s => s.gender === "Female").length,
  };

  const handleDelete = (id: number) => {
    setStudents(students().filter(s => s.id !== id));
  };

  return (
    <div class="space-y-6">
      {/* Header */}
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Students</h1>
          <p class="text-gray-500 mt-1">Manage student records and information</p>
        </div>
        <button onClick={() => navigate("/students/add")} class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 text-sm font-medium">
          <BsPlus class="w-5 h-5" />
          <span>Add Student</span>
        </button>
      </div>

      {/* Stats */}
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
        </div>
        <div class="bg-green-50/80 backdrop-blur-xl rounded-2xl border border-green-100 shadow-sm p-4">
          <p class="text-xs font-medium text-green-500 uppercase tracking-wider">Active</p>
          <p class="text-2xl font-bold text-green-600 mt-1">{stats.active}</p>
        </div>
        <div class="bg-red-50/80 backdrop-blur-xl rounded-2xl border border-red-100 shadow-sm p-4">
          <p class="text-xs font-medium text-red-500 uppercase tracking-wider">Inactive</p>
          <p class="text-2xl font-bold text-red-600 mt-1">{stats.inactive}</p>
        </div>
        <div class="bg-blue-50/80 backdrop-blur-xl rounded-2xl border border-blue-100 shadow-sm p-4">
          <p class="text-xs font-medium text-blue-500 uppercase tracking-wider">Male</p>
          <p class="text-2xl font-bold text-blue-600 mt-1">{stats.male}</p>
        </div>
        <div class="bg-pink-50/80 backdrop-blur-xl rounded-2xl border border-pink-100 shadow-sm p-4">
          <p class="text-xs font-medium text-pink-500 uppercase tracking-wider">Female</p>
          <p class="text-2xl font-bold text-pink-600 mt-1">{stats.female}</p>
        </div>
      </div>

      {/* Filters */}
      <div class="flex flex-wrap items-center gap-3">
        <div class="relative flex-1 min-w-[250px]">
          <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or roll no..."
            class="clay-input w-full pl-10 pr-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl"
            onInput={(e) => setSearchTerm(e.currentTarget.value)}
          />
        </div>
        <select class="clay-input px-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[120px]" onChange={(e) => setFilterGrade(e.currentTarget.value)}>
          <option value="all">All Grades</option>
          {gradeOptions.map(g => <option value={g}>Grade {g}</option>)}
        </select>
        <select class="clay-input px-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[130px]" onChange={(e) => setFilterStatus(e.currentTarget.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <div class="flex items-center bg-white/80 backdrop-blur-xl rounded-xl border border-white/50 shadow-sm overflow-hidden">
          <button onClick={() => setViewMode("grid")} class={`p-2.5 transition-colors ${viewMode() === "grid" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-gray-600"}`}>
            <BsGrid class="w-4 h-4" />
          </button>
          <button onClick={() => setViewMode("table")} class={`p-2.5 transition-colors ${viewMode() === "table" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-gray-600"}`}>
            <BsListUl class="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode() === "grid" && (
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredStudents().map((student, index) => (
            <div class="group bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">
              <div class="p-5">
                <div class="flex items-start justify-between mb-4">
                  <div class="flex items-center space-x-3">
                    <div class={`w-12 h-12 bg-gradient-to-br ${avatarColors[index % avatarColors.length]} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-800">{student.name}</h3>
                      <p class="text-xs text-gray-500">{student.rollNo} • Grade {student.grade}-{student.section}</p>
                    </div>
                  </div>
                  <span class={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${student.status === "active" ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
                    {student.status}
                  </span>
                </div>

                <div class="space-y-2 text-sm text-gray-500">
                  <div class="flex items-center space-x-2">
                    <BsEnvelope class="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span class="truncate">{student.email}</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <BsTelephone class="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span>{student.phone}</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <BsPerson class="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span>Parent: {student.parentName}</span>
                  </div>
                </div>

                <div class="flex items-center space-x-1 mt-4 pt-4 border-t border-gray-100">
                  <button onClick={() => setShowDetail(student)} class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
                    <BsEye class="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                  <button onClick={() => navigate(`/students/edit/${student.id}`)} class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                    <BsPencil class="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button onClick={() => handleDelete(student.id)} class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                    <BsTrash class="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode() === "table" && (
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-100">
              <thead>
                <tr class="bg-gray-50/50">
                  {["Student", "Roll No", "Grade", "Contact", "Parent", "Status", "Actions"].map(h => (
                    <th key={h} class="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                {filteredStudents().length === 0 ? (
                  <tr><td class="px-5 py-12 text-center text-gray-400" colspan="7">No students found</td></tr>
                ) : (
                  filteredStudents().map((student, index) => (
                    <tr key={student.id} class="hover:bg-gray-50/50 transition-colors">
                      <td class="px-5 py-3.5">
                        <div class="flex items-center space-x-3">
                          <div class={`w-9 h-9 bg-gradient-to-br ${avatarColors[index % avatarColors.length]} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <p class="font-semibold text-gray-800 text-sm">{student.name}</p>
                            <p class="text-xs text-gray-500">{student.gender}</p>
                          </div>
                        </div>
                      </td>
                      <td class="px-5 py-3.5 text-sm font-mono text-gray-600">{student.rollNo}</td>
                      <td class="px-5 py-3.5 text-sm text-gray-600">Grade {student.grade}-{student.section}</td>
                      <td class="px-5 py-3.5">
                        <p class="text-xs text-gray-600">{student.email}</p>
                        <p class="text-xs text-gray-400">{student.phone}</p>
                      </td>
                      <td class="px-5 py-3.5">
                        <p class="text-sm text-gray-600">{student.parentName}</p>
                        <p class="text-xs text-gray-400">{student.parentPhone}</p>
                      </td>
                      <td class="px-5 py-3.5">
                        <span class={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${student.status === "active" ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
                          {student.status}
                        </span>
                      </td>
                      <td class="px-5 py-3.5">
                        <div class="flex items-center space-x-1">
                          <button onClick={() => setShowDetail(student)} class="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"><BsEye class="w-3.5 h-3.5" /></button>
                          <button onClick={() => navigate(`/students/edit/${student.id}`)} class="p-2 hover:bg-blue-50 rounded-lg transition-colors text-gray-400 hover:text-blue-600"><BsPencil class="w-3.5 h-3.5" /></button>
                          <button onClick={() => handleDelete(student.id)} class="p-2 hover:bg-red-50 rounded-lg transition-colors text-gray-400 hover:text-red-600"><BsTrash class="w-3.5 h-3.5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetail() && (() => {
        const s = showDetail()!;
        const idx = students().findIndex(st => st.id === s.id);
        return (
          <div class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowDetail(null)}>
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg animate-scale-in" onClick={e => e.stopPropagation()}>
              <div class={`h-24 bg-gradient-to-r ${avatarColors[idx % avatarColors.length]} rounded-t-3xl relative`}>
                <button onClick={() => setShowDetail(null)} class="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors"><BsX class="w-5 h-5 text-white" /></button>
              </div>
              <div class="px-6 pb-6 -mt-10">
                <div class={`w-20 h-20 bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl border-4 border-white`}>
                  {s.name.charAt(0)}
                </div>
                <div class="mt-4">
                  <h2 class="text-xl font-bold text-gray-800">{s.name}</h2>
                  <p class="text-sm text-gray-500">{s.rollNo} • Grade {s.grade}-{s.section} • {s.gender}</p>
                </div>
                <div class="mt-6 space-y-3">
                  {[
                    { icon: BsEnvelope, label: "Email", value: s.email },
                    { icon: BsTelephone, label: "Phone", value: s.phone },
                    { icon: BsGeoAlt, label: "Address", value: s.address },
                    { icon: BsPerson, label: "Parent", value: `${s.parentName} (${s.parentPhone})` },
                    { icon: BsCalendar3, label: "Date of Birth", value: new Date(s.dob).toLocaleDateString() },
                    { icon: BsBook, label: "Join Date", value: new Date(s.joinDate).toLocaleDateString() },
                  ].map(item => (
                    <div class="flex items-center space-x-3">
                      <div class="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon class="w-4 h-4 text-gray-500" />
                      </div>
                      <div>
                        <p class="text-xs text-gray-400">{item.label}</p>
                        <p class="text-sm text-gray-700">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div class="mt-6 flex space-x-3">
                  <button onClick={() => { setShowDetail(null); navigate(`/students/edit/${s.id}`); }} class="flex-1 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors">Edit</button>
                  <button onClick={() => { setShowDetail(null); handleDelete(s.id); }} class="flex-1 py-2.5 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors">Delete</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
