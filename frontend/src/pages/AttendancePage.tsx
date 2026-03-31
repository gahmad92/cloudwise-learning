import { BsSearch, BsCalendar3, BsPeople, BsCheckCircle, BsXCircle, BsQuestionCircle, BsClock, BsChevronLeft, BsChevronRight, BsDownload, BsFilter, BsGrid, BsListUl, BsPersonCheck, BsPersonX, BsPersonDash } from "solid-icons/bs";
import { createSignal } from "solid-js";

type AttendanceRecord = {
  studentId: number;
  name: string;
  rollNo: string;
  grade: string;
  section: string;
  status: "present" | "absent" | "late" | "excused";
  checkIn?: string;
  checkOut?: string;
};

type DailyAttendance = {
  date: string;
  grade: string;
  section: string;
  records: AttendanceRecord[];
};

const mockStudents = [
  { id: 1, name: "Aarav Sharma", rollNo: "10A-001", grade: "10", section: "A" },
  { id: 2, name: "Priya Patel", rollNo: "10A-002", grade: "10", section: "A" },
  { id: 3, name: "Rohan Gupta", rollNo: "10A-003", grade: "10", section: "A" },
  { id: 4, name: "Ananya Singh", rollNo: "10A-004", grade: "10", section: "A" },
  { id: 5, name: "Karan Mehta", rollNo: "10A-005", grade: "10", section: "A" },
  { id: 6, name: "Sneha Reddy", rollNo: "10A-006", grade: "10", section: "A" },
  { id: 7, name: "Arjun Nair", rollNo: "10A-007", grade: "10", section: "A" },
  { id: 8, name: "Diya Kapoor", rollNo: "10A-008", grade: "10", section: "A" },
  { id: 9, name: "Vikram Joshi", rollNo: "10A-009", grade: "10", section: "A" },
  { id: 10, name: "Meera Iyer", rollNo: "10A-010", grade: "10", section: "A" },
];

const avatarColors = [
  "from-blue-400 to-indigo-500", "from-emerald-400 to-teal-500", "from-violet-400 to-purple-500",
  "from-rose-400 to-pink-500", "from-amber-400 to-orange-500", "from-cyan-400 to-blue-500",
  "from-fuchsia-400 to-pink-500", "from-lime-400 to-green-500", "from-sky-400 to-blue-500", "from-pink-400 to-rose-500",
];

const statusConfig = {
  present: { icon: BsCheckCircle, color: "text-green-600", bg: "bg-green-50", border: "border-green-200", label: "Present" },
  absent: { icon: BsXCircle, color: "text-red-600", bg: "bg-red-50", border: "border-red-200", label: "Absent" },
  late: { icon: BsClock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", label: "Late" },
  excused: { icon: BsQuestionCircle, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200", label: "Excused" },
};

export const AttendancePage = () => {
  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = createSignal(today);
  const [selectedGrade, setSelectedGrade] = createSignal("10");
  const [selectedSection, setSelectedSection] = createSignal("A");
  const [searchTerm, setSearchTerm] = createSignal("");
  const [viewMode, setViewMode] = createSignal<"cards" | "table">("cards");
  const [showHistory, setShowHistory] = createSignal(false);

  const [records, setRecords] = createSignal<AttendanceRecord[]>(
    mockStudents.map(s => ({
      studentId: s.id, name: s.name, rollNo: s.rollNo, grade: s.grade, section: s.section,
      status: Math.random() > 0.2 ? "present" : Math.random() > 0.5 ? "late" : "absent",
      checkIn: Math.random() > 0.2 ? `${8 + Math.floor(Math.random() * 1)}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")} AM` : undefined,
    }))
  );

  const filteredRecords = () =>
    records().filter(r => r.name.toLowerCase().includes(searchTerm().toLowerCase()) || r.rollNo.toLowerCase().includes(searchTerm().toLowerCase()));

  const stats = () => {
    const r = filteredRecords();
    return {
      total: r.length,
      present: r.filter(x => x.status === "present").length,
      absent: r.filter(x => x.status === "absent").length,
      late: r.filter(x => x.status === "late").length,
      excused: r.filter(x => x.status === "excused").length,
      percentage: r.length > 0 ? Math.round((r.filter(x => x.status === "present" || x.status === "late").length / r.length) * 100) : 0,
    };
  };

  const updateStatus = (studentId: number, status: AttendanceRecord["status"]) => {
    setRecords(records().map(r => r.studentId === studentId ? { ...r, status, checkIn: status !== "absent" ? r.checkIn || `${8 + Math.floor(Math.random() * 1)}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")} AM` : undefined } : r));
  };

  const markAll = (status: AttendanceRecord["status"]) => {
    setRecords(records().map(r => ({ ...r, status, checkIn: status !== "absent" ? `${8 + Math.floor(Math.random() * 1)}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")} AM` : undefined })));
  };

  const prevDay = () => {
    const d = new Date(selectedDate());
    d.setDate(d.getDate() - 1);
    setSelectedDate(d.toISOString().split("T")[0]);
  };

  const nextDay = () => {
    const d = new Date(selectedDate());
    d.setDate(d.getDate() + 1);
    setSelectedDate(d.toISOString().split("T")[0]);
  };

  const s = stats();

  return (
    <div class="space-y-6">
      {/* Header */}
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Attendance</h1>
          <p class="text-gray-500 mt-1">Track and manage daily attendance</p>
        </div>
        <div class="flex items-center space-x-3">
          <button onClick={() => setShowHistory(!showHistory())} class="px-4 py-2.5 bg-white/80 backdrop-blur-xl rounded-xl border border-white/50 shadow-sm hover:shadow-md transition-all text-sm font-medium text-gray-600">
            History
          </button>
          <button class="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all text-sm font-medium">
            <BsDownload class="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Date & Class Selector */}
      <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex items-center space-x-2">
            <button onClick={prevDay} class="p-2 hover:bg-gray-100 rounded-xl transition-colors"><BsChevronLeft class="w-4 h-4 text-gray-500" /></button>
            <div class="flex items-center space-x-2 px-4 py-2 bg-gray-50 rounded-xl">
              <BsCalendar3 class="w-4 h-4 text-gray-500" />
              <input type="date" value={selectedDate()} onChange={e => setSelectedDate(e.currentTarget.value)} class="bg-transparent text-sm font-medium text-gray-700 focus:outline-none" />
            </div>
            <button onClick={nextDay} class="p-2 hover:bg-gray-100 rounded-xl transition-colors"><BsChevronRight class="w-4 h-4 text-gray-500" /></button>
          </div>
          <div class="h-8 w-px bg-gray-200"></div>
          <div class="flex items-center space-x-3">
            <select value={selectedGrade()} onChange={e => setSelectedGrade(e.currentTarget.value)} class="clay-input px-4 py-2 text-sm focus:outline-none bg-white min-w-[100px]">
              {["9", "10", "11", "12"].map(g => <option value={g}>Grade {g}</option>)}
            </select>
            <select value={selectedSection()} onChange={e => setSelectedSection(e.currentTarget.value)} class="clay-input px-4 py-2 text-sm focus:outline-none bg-white min-w-[100px]">
              {["A", "B", "C", "D"].map(s => <option value={s}>Section {s}</option>)}
            </select>
          </div>
          <div class="flex-1" />
          <div class="flex items-center space-x-2">
            <button onClick={() => setViewMode("cards")} class={`p-2 rounded-xl transition-colors ${viewMode() === "cards" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-gray-600"}`}>
              <BsGrid class="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode("table")} class={`p-2 rounded-xl transition-colors ${viewMode() === "table" ? "bg-blue-500 text-white" : "text-gray-400 hover:text-gray-600"}`}>
              <BsListUl class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">{s.total}</p>
        </div>
        <div class="bg-green-50/80 backdrop-blur-xl rounded-2xl border border-green-100 shadow-sm p-4">
          <p class="text-xs font-medium text-green-500 uppercase tracking-wider">Present</p>
          <p class="text-2xl font-bold text-green-600 mt-1">{s.present}</p>
        </div>
        <div class="bg-red-50/80 backdrop-blur-xl rounded-2xl border border-red-100 shadow-sm p-4">
          <p class="text-xs font-medium text-red-500 uppercase tracking-wider">Absent</p>
          <p class="text-2xl font-bold text-red-600 mt-1">{s.absent}</p>
        </div>
        <div class="bg-amber-50/80 backdrop-blur-xl rounded-2xl border border-amber-100 shadow-sm p-4">
          <p class="text-xs font-medium text-amber-500 uppercase tracking-wider">Late</p>
          <p class="text-2xl font-bold text-amber-600 mt-1">{s.late}</p>
        </div>
        <div class="bg-blue-50/80 backdrop-blur-xl rounded-2xl border border-blue-100 shadow-sm p-4">
          <p class="text-xs font-medium text-blue-500 uppercase tracking-wider">Rate</p>
          <p class="text-2xl font-bold text-blue-600 mt-1">{s.percentage}%</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div class="flex items-center space-x-3">
        <span class="text-sm font-medium text-gray-500">Mark All:</span>
        {(["present", "absent", "late", "excused"] as const).map(status => {
          const config = statusConfig[status];
          const Icon = config.icon;
          return (
            <button onClick={() => markAll(status)} class={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium ${config.bg} ${config.color} border ${config.border} hover:shadow-sm transition-all`}>
              <Icon class="w-3.5 h-3.5" />
              <span>{config.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div class="relative max-w-md">
        <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Search students..." class="clay-input w-full pl-10 pr-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl" onInput={e => setSearchTerm(e.currentTarget.value)} />
      </div>

      {/* Cards View */}
      {viewMode() === "cards" && (
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredRecords().map((record, index) => {
            const config = statusConfig[record.status];
            const Icon = config.icon;
            return (
              <div class={`bg-white/80 backdrop-blur-xl rounded-2xl border-2 ${record.status === "present" ? "border-green-100" : record.status === "absent" ? "border-red-100" : record.status === "late" ? "border-amber-100" : "border-blue-100"} shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden`}>
                <div class="p-5">
                  <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                      <div class={`w-10 h-10 bg-gradient-to-br ${avatarColors[index % avatarColors.length]} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                        {record.name.charAt(0)}
                      </div>
                      <div>
                        <h3 class="font-semibold text-gray-800 text-sm">{record.name}</h3>
                        <p class="text-xs text-gray-500">{record.rollNo}</p>
                      </div>
                    </div>
                    <span class={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${config.bg} ${config.color} border ${config.border}`}>
                      <Icon class="w-3 h-3" />
                      <span>{config.label}</span>
                    </span>
                  </div>

                  {record.checkIn && (
                    <div class="flex items-center space-x-1.5 text-xs text-gray-400 mb-4">
                      <BsClock class="w-3 h-3" />
                      <span>Check-in: {record.checkIn}</span>
                    </div>
                  )}

                  <div class="grid grid-cols-4 gap-1.5">
                    {(["present", "absent", "late", "excused"] as const).map(status => {
                      const c = statusConfig[status];
                      const I = c.icon;
                      const isActive = record.status === status;
                      return (
                        <button
                          onClick={() => updateStatus(record.studentId, status)}
                          class={`flex flex-col items-center justify-center py-2 rounded-xl text-xs font-medium transition-all duration-200
                            ${isActive
                              ? `${c.bg} ${c.color} border ${c.border} shadow-sm`
                              : "text-gray-400 hover:bg-gray-50 border border-transparent"}`}
                        >
                          <I class="w-4 h-4 mb-0.5" />
                          <span class="text-[9px] uppercase tracking-wider">{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Table View */}
      {viewMode() === "table" && (
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-100">
              <thead>
                <tr class="bg-gray-50/50">
                  {["#", "Student", "Roll No", "Status", "Check In", "Actions"].map(h => (
                    <th key={h} class="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                {filteredRecords().map((record, index) => {
                  const config = statusConfig[record.status];
                  const Icon = config.icon;
                  return (
                    <tr key={record.studentId} class="hover:bg-gray-50/50 transition-colors">
                      <td class="px-5 py-3.5 text-sm text-gray-400">{index + 1}</td>
                      <td class="px-5 py-3.5">
                        <div class="flex items-center space-x-3">
                          <div class={`w-8 h-8 bg-gradient-to-br ${avatarColors[index % avatarColors.length]} rounded-lg flex items-center justify-center text-white font-bold text-xs`}>
                            {record.name.charAt(0)}
                          </div>
                          <span class="font-semibold text-gray-800 text-sm">{record.name}</span>
                        </div>
                      </td>
                      <td class="px-5 py-3.5 text-sm font-mono text-gray-600">{record.rollNo}</td>
                      <td class="px-5 py-3.5">
                        <span class={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold w-fit ${config.bg} ${config.color} border ${config.border}`}>
                          <Icon class="w-3 h-3" />
                          <span>{config.label}</span>
                        </span>
                      </td>
                      <td class="px-5 py-3.5 text-sm text-gray-500">{record.checkIn || "—"}</td>
                      <td class="px-5 py-3.5">
                        <div class="flex items-center space-x-1">
                          {(["present", "absent", "late", "excused"] as const).map(status => {
                            const c = statusConfig[status];
                            const I = c.icon;
                            const isActive = record.status === status;
                            return (
                              <button
                                onClick={() => updateStatus(record.studentId, status)}
                                class={`p-1.5 rounded-lg transition-all duration-200 ${isActive ? `${c.bg} ${c.color} border ${c.border}` : "text-gray-300 hover:text-gray-500"}`}
                                title={c.label}
                              >
                                <I class="w-4 h-4" />
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Attendance Summary Bar */}
      <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-5">
        <h3 class="text-sm font-semibold text-gray-700 mb-3">Attendance Breakdown</h3>
        <div class="flex items-center space-x-1 h-4 rounded-full overflow-hidden">
          {s.total > 0 && (
            <>
              <div class="h-full bg-green-500 transition-all duration-300" style={`width: ${(s.present / s.total) * 100}%`} title={`Present: ${s.present}`} />
              <div class="h-full bg-amber-500 transition-all duration-300" style={`width: ${(s.late / s.total) * 100}%`} title={`Late: ${s.late}`} />
              <div class="h-full bg-blue-500 transition-all duration-300" style={`width: ${(s.excused / s.total) * 100}%`} title={`Excused: ${s.excused}`} />
              <div class="h-full bg-red-500 transition-all duration-300" style={`width: ${(s.absent / s.total) * 100}%`} title={`Absent: ${s.absent}`} />
            </>
          )}
        </div>
        <div class="flex items-center justify-between mt-2 text-xs text-gray-500">
          <div class="flex items-center space-x-4">
            <span class="flex items-center space-x-1"><span class="w-2 h-2 bg-green-500 rounded-full"></span><span>Present ({s.present})</span></span>
            <span class="flex items-center space-x-1"><span class="w-2 h-2 bg-amber-500 rounded-full"></span><span>Late ({s.late})</span></span>
            <span class="flex items-center space-x-1"><span class="w-2 h-2 bg-blue-500 rounded-full"></span><span>Excused ({s.excused})</span></span>
            <span class="flex items-center space-x-1"><span class="w-2 h-2 bg-red-500 rounded-full"></span><span>Absent ({s.absent})</span></span>
          </div>
          <span class="font-semibold text-gray-700">{s.percentage}% attendance rate</span>
        </div>
      </div>
    </div>
  );
};
