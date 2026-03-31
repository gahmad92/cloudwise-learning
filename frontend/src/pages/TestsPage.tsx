import { BsPlus, BsTrash, BsPencil, BsSearch, BsBook, BsClock, BsCalendar3, BsPerson, BsCheckCircle, BsXCircle, BsHourglassSplit, BsQuestionCircle } from "solid-icons/bs";
import { createSignal } from "solid-js";

type Test = {
  id: number;
  name: string;
  subject: string;
  grade: string;
  section: string;
  date: string;
  time: string;
  duration: string;
  totalMarks: number;
  passingMarks: number;
  type: "quiz" | "unit-test" | "mid-term" | "final";
  status: "scheduled" | "ongoing" | "completed" | "cancelled";
  totalStudents?: number;
};

const mockTests: Test[] = [
  { id: 1, name: "Mathematics Quiz - Chapter 5", subject: "Mathematics", grade: "10", section: "A", date: "2026-04-05", time: "10:00 AM", duration: "30 mins", totalMarks: 20, passingMarks: 10, type: "quiz", status: "scheduled", totalStudents: 25 },
  { id: 2, name: "Physics Unit Test 2", subject: "Physics", grade: "11", section: "B", date: "2026-04-08", time: "09:00 AM", duration: "1 hour", totalMarks: 50, passingMarks: 20, type: "unit-test", status: "scheduled", totalStudents: 22 },
  { id: 3, name: "Chemistry Quiz - Organic", subject: "Chemistry", grade: "10", section: "A", date: "2026-04-10", time: "11:00 AM", duration: "20 mins", totalMarks: 15, passingMarks: 8, type: "quiz", status: "scheduled", totalStudents: 25 },
  { id: 4, name: "English Unit Test 1", subject: "English", grade: "9", section: "A", date: "2026-03-25", time: "09:00 AM", duration: "45 mins", totalMarks: 40, passingMarks: 16, type: "unit-test", status: "completed", totalStudents: 28 },
  { id: 5, name: "History Mid-Term", subject: "History", grade: "12", section: "A", date: "2026-03-20", time: "10:00 AM", duration: "2 hours", totalMarks: 80, passingMarks: 32, type: "mid-term", status: "completed", totalStudents: 20 },
  { id: 6, name: "Biology Quiz - Cell Structure", subject: "Biology", grade: "11", section: "A", date: "2026-04-12", time: "02:00 PM", duration: "25 mins", totalMarks: 20, passingMarks: 10, type: "quiz", status: "scheduled", totalStudents: 26 },
];

const typeConfig = {
  quiz: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", label: "Quiz" },
  "unit-test": { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200", label: "Unit Test" },
  "mid-term": { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200", label: "Mid-Term" },
  final: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200", label: "Final" },
};

const statusConfig = {
  scheduled: { icon: BsHourglassSplit, bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", label: "Scheduled" },
  ongoing: { icon: BsClock, bg: "bg-green-50", text: "text-green-600", border: "border-green-200", label: "Ongoing" },
  completed: { icon: BsCheckCircle, bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200", label: "Completed" },
  cancelled: { icon: BsXCircle, bg: "bg-red-50", text: "text-red-600", border: "border-red-200", label: "Cancelled" },
};

export const TestsPage = () => {
  const [tests, setTests] = createSignal(mockTests);
  const [searchTerm, setSearchTerm] = createSignal("");
  const [filterType, setFilterType] = createSignal<string>("all");
  const [filterStatus, setFilterStatus] = createSignal<string>("all");

  const filteredTests = () =>
    tests().filter((test) => {
      const matchesSearch = test.name.toLowerCase().includes(searchTerm().toLowerCase()) || test.subject.toLowerCase().includes(searchTerm().toLowerCase());
      const matchesType = filterType() === "all" || test.type === filterType();
      const matchesStatus = filterStatus() === "all" || test.status === filterStatus();
      return matchesSearch && matchesType && matchesStatus;
    });

  const stats = {
    total: tests().length,
    scheduled: tests().filter(t => t.status === "scheduled").length,
    ongoing: tests().filter(t => t.status === "ongoing").length,
    completed: tests().filter(t => t.status === "completed").length,
  };

  return (
    <div class="space-y-6">
      {/* Header */}
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Tests</h1>
          <p class="text-gray-500 mt-1">Manage quizzes, unit tests, and assessments</p>
        </div>
        <button class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 text-sm font-medium">
          <BsPlus class="w-5 h-5" />
          <span>Add Test</span>
        </button>
      </div>

      {/* Stats */}
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
        </div>
        <div class="bg-blue-50/80 backdrop-blur-xl rounded-2xl border border-blue-100 shadow-sm p-4">
          <p class="text-xs font-medium text-blue-500 uppercase tracking-wider">Scheduled</p>
          <p class="text-2xl font-bold text-blue-600 mt-1">{stats.scheduled}</p>
        </div>
        <div class="bg-green-50/80 backdrop-blur-xl rounded-2xl border border-green-100 shadow-sm p-4">
          <p class="text-xs font-medium text-green-500 uppercase tracking-wider">Ongoing</p>
          <p class="text-2xl font-bold text-green-600 mt-1">{stats.ongoing}</p>
        </div>
        <div class="bg-gray-50/80 backdrop-blur-xl rounded-2xl border border-gray-100 shadow-sm p-4">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Completed</p>
          <p class="text-2xl font-bold text-gray-600 mt-1">{stats.completed}</p>
        </div>
      </div>

      {/* Filters */}
      <div class="flex flex-wrap items-center gap-3">
        <div class="relative flex-1 min-w-[250px]">
          <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search tests..."
            class="clay-input w-full pl-10 pr-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl"
            onInput={(e) => setSearchTerm(e.currentTarget.value)}
          />
        </div>
        <select class="clay-input px-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[130px]" onChange={(e) => setFilterType(e.currentTarget.value)}>
          <option value="all">All Types</option>
          <option value="quiz">Quiz</option>
          <option value="unit-test">Unit Test</option>
          <option value="mid-term">Mid-Term</option>
          <option value="final">Final</option>
        </select>
        <select class="clay-input px-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[130px]" onChange={(e) => setFilterStatus(e.currentTarget.value)}>
          <option value="all">All Status</option>
          <option value="scheduled">Scheduled</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Tests List */}
      <div class="space-y-4">
        {filteredTests().length === 0 ? (
          <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg p-12 text-center">
            <BsQuestionCircle class="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p class="text-gray-500 font-medium">No tests found</p>
          </div>
        ) : (
          filteredTests().map((test) => {
            const type = typeConfig[test.type];
            const status = statusConfig[test.status];
            const StatusIcon = status.icon;
            return (
              <div class="group bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">
                <div class="flex items-stretch">
                  <div class={`w-1.5 ${test.status === "scheduled" ? "bg-blue-500" : test.status === "ongoing" ? "bg-green-500" : test.status === "completed" ? "bg-gray-400" : "bg-red-500"}`}></div>
                  <div class="flex-1 p-5">
                    <div class="flex items-start justify-between">
                      <div class="flex-1">
                        <div class="flex items-center space-x-3 mb-2 flex-wrap">
                          <h3 class="text-base font-bold text-gray-800">{test.name}</h3>
                          <span class={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${type.bg} ${type.text} border ${type.border}`}>
                            {type.label}
                          </span>
                          <span class={`flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${status.bg} ${status.text} border ${status.border}`}>
                            <StatusIcon class="w-3 h-3" />
                            <span>{status.label}</span>
                          </span>
                        </div>
                        <div class="flex items-center flex-wrap gap-4 text-sm text-gray-500">
                          <div class="flex items-center space-x-1.5">
                            <BsBook class="w-4 h-4 text-gray-400" />
                            <span>{test.subject}</span>
                          </div>
                          <div class="flex items-center space-x-1.5">
                            <BsPerson class="w-4 h-4 text-gray-400" />
                            <span>Grade {test.grade}-{test.section}</span>
                          </div>
                          <div class="flex items-center space-x-1.5">
                            <BsCalendar3 class="w-4 h-4 text-gray-400" />
                            <span>{new Date(test.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                          <div class="flex items-center space-x-1.5">
                            <BsClock class="w-4 h-4 text-gray-400" />
                            <span>{test.time} ({test.duration})</span>
                          </div>
                          <div class="flex items-center space-x-1.5">
                            <span class="text-xs font-medium text-gray-600">{test.totalMarks} marks</span>
                            <span class="text-xs text-gray-400">• Pass: {test.passingMarks}</span>
                          </div>
                          {test.totalStudents && (
                            <div class="flex items-center space-x-1.5">
                              <BsPerson class="w-4 h-4 text-gray-400" />
                              <span>{test.totalStudents} students</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div class="flex items-center space-x-1 ml-4">
                        <button class="p-2 hover:bg-blue-50 rounded-xl transition-colors text-blue-600"><BsPencil class="w-4 h-4" /></button>
                        <button class="p-2 hover:bg-red-50 rounded-xl transition-colors text-red-600"><BsTrash class="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
