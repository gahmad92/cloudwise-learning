import { BsPlus, BsTrash, BsPencil, BsSearch, BsBook, BsPerson } from "solid-icons/bs";
import { createSignal } from "solid-js";

type Subject = {
  id: number;
  name: string;
  code: string;
  teacher: string;
  grade: string;
  status: "active" | "inactive";
  students?: number;
};

const mockSubjects: Subject[] = [
  { id: 1, name: "Mathematics", code: "MATH101", teacher: "Mr. Johnson", grade: "10", status: "active", students: 25 },
  { id: 2, name: "Physics", code: "PHY101", teacher: "Dr. Smith", grade: "11", status: "active", students: 22 },
  { id: 3, name: "Chemistry", code: "CHEM101", teacher: "Ms. Davis", grade: "10", status: "active", students: 24 },
  { id: 4, name: "English Literature", code: "ENG101", teacher: "Mr. Wilson", grade: "9", status: "active", students: 28 },
  { id: 5, name: "History", code: "HIST101", teacher: "Ms. Anderson", grade: "12", status: "inactive", students: 20 },
  { id: 6, name: "Biology", code: "BIO101", teacher: "Dr. Brown", grade: "11", status: "active", students: 26 },
  { id: 7, name: "Computer Science", code: "CS101", teacher: "Mr. Lee", grade: "10", status: "active", students: 30 },
  { id: 8, name: "Art & Design", code: "ART101", teacher: "Ms. Taylor", grade: "9", status: "active", students: 18 },
];

const subjectIcons = ["📐", "⚛️", "🧪", "📚", "🏛️", "🧬", "💻", "🎨"];

export const SubjectsPage = () => {
  const [subjects, setSubjects] = createSignal(mockSubjects);
  const [searchTerm, setSearchTerm] = createSignal("");

  const filteredSubjects = () =>
    subjects().filter(
      (sub) =>
        sub.name.toLowerCase().includes(searchTerm().toLowerCase()) ||
        sub.code.toLowerCase().includes(searchTerm().toLowerCase()) ||
        sub.teacher.toLowerCase().includes(searchTerm().toLowerCase())
    );

  return (
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Subjects</h1>
          <p class="text-gray-500 mt-1">{filteredSubjects().length} subjects available</p>
        </div>
        <button class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 text-sm font-medium">
          <BsPlus class="w-5 h-5" />
          <span>Add Subject</span>
        </button>
      </div>

      <div class="relative">
        <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search subjects by name, code, or teacher..."
          class="clay-input w-full pl-12 pr-4 py-3 text-sm focus:outline-none bg-white/80 backdrop-blur-xl"
          onInput={(e) => setSearchTerm(e.currentTarget.value)}
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {filteredSubjects().map((sub, index) => (
          <div class="group bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <div class="text-3xl">{subjectIcons[index % subjectIcons.length]}</div>
                <span class={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${sub.status === "active" ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
                  {sub.status === "active" ? "Active" : "Inactive"}
                </span>
              </div>
              <h3 class="text-base font-bold text-gray-800 mb-1">{sub.name}</h3>
              <p class="text-xs font-mono text-gray-400 mb-4">{sub.code}</p>
              <div class="space-y-2 pt-4 border-t border-gray-100">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <div class="w-6 h-6 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                      <BsPerson class="w-3 h-3 text-gray-500" />
                    </div>
                    <span class="text-xs text-gray-500 truncate max-w-[100px]">{sub.teacher}</span>
                  </div>
                  <span class="text-xs text-gray-400">Grade {sub.grade}</span>
                </div>
                {sub.students && (
                  <div class="flex items-center justify-between">
                    <span class="text-xs text-gray-400">Students enrolled</span>
                    <span class="text-xs font-semibold text-gray-600">{sub.students}</span>
                  </div>
                )}
              </div>
              <div class="flex items-center space-x-2 mt-4 pt-4 border-t border-gray-100">
                <button class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                  <BsPencil class="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                  <BsTrash class="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
