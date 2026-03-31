import { BsPlus, BsTrash, BsPencil, BsSearch, BsBook, BsPeople, BsPerson, BsEye } from "solid-icons/bs";
import { createSignal } from "solid-js";

type ClassItem = {
  id: number;
  name: string;
  grade: string;
  section: string;
  teacher: string;
  studentCount: number;
  status: "active" | "inactive";
};

const mockClasses: ClassItem[] = [
  { id: 1, name: "Mathematics", grade: "10", section: "A", teacher: "Mr. Johnson", studentCount: 25, status: "active" },
  { id: 2, name: "Physics", grade: "11", section: "B", teacher: "Dr. Smith", studentCount: 22, status: "active" },
  { id: 3, name: "Chemistry", grade: "10", section: "B", teacher: "Ms. Davis", studentCount: 24, status: "active" },
  { id: 4, name: "English Literature", grade: "9", section: "A", teacher: "Mr. Wilson", studentCount: 28, status: "active" },
  { id: 5, name: "History", grade: "12", section: "A", teacher: "Ms. Anderson", studentCount: 20, status: "inactive" },
  { id: 6, name: "Biology", grade: "11", section: "A", teacher: "Dr. Brown", studentCount: 26, status: "active" },
  { id: 7, name: "Computer Science", grade: "10", section: "A", teacher: "Mr. Lee", studentCount: 30, status: "active" },
  { id: 8, name: "Art & Design", grade: "9", section: "B", teacher: "Ms. Taylor", studentCount: 18, status: "active" },
];

const gradients = [
  "from-blue-500 to-indigo-500",
  "from-green-500 to-emerald-500",
  "from-purple-500 to-violet-500",
  "from-orange-500 to-amber-500",
  "from-pink-500 to-rose-500",
  "from-cyan-500 to-teal-500",
  "from-indigo-500 to-blue-500",
  "from-red-500 to-pink-500",
];

const shadowColors = [
  "shadow-blue-500/20",
  "shadow-green-500/20",
  "shadow-purple-500/20",
  "shadow-orange-500/20",
  "shadow-pink-500/20",
  "shadow-cyan-500/20",
  "shadow-indigo-500/20",
  "shadow-red-500/20",
];

export const ClassesPage = () => {
  const [classes, setClasses] = createSignal(mockClasses);
  const [searchTerm, setSearchTerm] = createSignal("");
  const [viewMode, setViewMode] = createSignal<"grid" | "table">("grid");

  const filteredClasses = () =>
    classes().filter(
      (cls) =>
        cls.name.toLowerCase().includes(searchTerm().toLowerCase()) ||
        cls.teacher.toLowerCase().includes(searchTerm().toLowerCase()) ||
        cls.grade.includes(searchTerm())
    );

  return (
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Classes</h1>
          <p class="text-gray-500 mt-1">{filteredClasses().length} classes total</p>
        </div>
        <div class="flex items-center space-x-3">
          <div class="flex items-center bg-white/80 backdrop-blur-xl rounded-xl border border-white/50 shadow-sm overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              class={`p-2.5 transition-colors ${viewMode() === "grid" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-gray-600"}`}
            >
              <BsBook class="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              class={`p-2.5 transition-colors ${viewMode() === "table" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-gray-600"}`}
            >
              <BsEye class="w-5 h-5" />
            </button>
          </div>
          <button class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 text-sm font-medium">
            <BsPlus class="w-5 h-5" />
            <span>Add Class</span>
          </button>
        </div>
      </div>

      <div class="relative">
        <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search classes by name, teacher, or grade..."
          class="clay-input w-full pl-12 pr-4 py-3 text-sm focus:outline-none bg-white/80 backdrop-blur-xl"
          onInput={(e) => setSearchTerm(e.currentTarget.value)}
        />
      </div>

      {viewMode() === "grid" ? (
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredClasses().map((cls, index) => (
            <div class="group bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
              <div class={`h-2 bg-gradient-to-r ${gradients[index % gradients.length]}`}></div>
              <div class="p-6">
                <div class="flex items-start justify-between mb-4">
                  <div class={`w-12 h-12 bg-gradient-to-br ${gradients[index % gradients.length]} rounded-2xl flex items-center justify-center shadow-lg ${shadowColors[index % shadowColors.length]}`}>
                    <BsBook class="w-6 h-6 text-white" />
                  </div>
                  <span class={`px-3 py-1 rounded-full text-xs font-semibold ${cls.status === "active" ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
                    {cls.status === "active" ? "Active" : "Inactive"}
                  </span>
                </div>
                <h3 class="text-lg font-bold text-gray-800 mb-1">{cls.name}</h3>
                <p class="text-sm text-gray-500 mb-4">Grade {cls.grade} - Section {cls.section}</p>
                <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div class="flex items-center space-x-2">
                    <div class="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                      <BsPerson class="w-4 h-4 text-gray-500" />
                    </div>
                    <div>
                      <p class="text-sm font-medium text-gray-700">{cls.teacher}</p>
                      <p class="text-xs text-gray-400">Class Teacher</p>
                    </div>
                  </div>
                  <div class="flex items-center space-x-2">
                    <BsPeople class="w-4 h-4 text-gray-400" />
                    <span class="text-sm font-semibold text-gray-600">{cls.studentCount}</span>
                  </div>
                </div>
                <div class="flex items-center space-x-2 mt-4 pt-4 border-t border-gray-100">
                  <button class="flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                    <BsPencil class="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                  <button class="flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                    <BsTrash class="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-100">
              <thead>
                <tr class="bg-gray-50/50">
                  {["Class Name", "Grade", "Section", "Teacher", "Students", "Status", "Actions"].map((h) => (
                    <th key={h} class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                {filteredClasses().length === 0 ? (
                  <tr><td class="px-6 py-12 text-center text-gray-400" colspan="7">No classes found</td></tr>
                ) : (
                  filteredClasses().map((cls) => (
                    <tr key={cls.id} class="hover:bg-gray-50/50 transition-colors">
                      <td class="px-6 py-4 font-semibold text-gray-800">{cls.name}</td>
                      <td class="px-6 py-4 text-gray-500">{cls.grade}</td>
                      <td class="px-6 py-4 text-gray-500">{cls.section}</td>
                      <td class="px-6 py-4">
                        <div class="flex items-center space-x-2">
                          <div class="w-7 h-7 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                            <BsPerson class="w-3.5 h-3.5 text-gray-500" />
                          </div>
                          <span class="text-sm text-gray-600">{cls.teacher}</span>
                        </div>
                      </td>
                      <td class="px-6 py-4">
                        <div class="flex items-center space-x-1.5">
                          <BsPeople class="w-4 h-4 text-gray-400" />
                          <span class="text-sm font-medium text-gray-600">{cls.studentCount}</span>
                        </div>
                      </td>
                      <td class="px-6 py-4">
                        <span class={`px-3 py-1 rounded-full text-xs font-semibold ${cls.status === "active" ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
                          {cls.status === "active" ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td class="px-6 py-4">
                        <div class="flex items-center space-x-1">
                          <button class="p-2 hover:bg-blue-50 rounded-xl transition-colors text-blue-600"><BsPencil class="w-4 h-4" /></button>
                          <button class="p-2 hover:bg-red-50 rounded-xl transition-colors text-red-600"><BsTrash class="w-4 h-4" /></button>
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
    </div>
  );
};
