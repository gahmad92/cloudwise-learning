import { BsPlus, BsTrash, BsPencil, BsSearch, BsPerson, BsEnvelope, BsTelephone, BsGeoAlt, BsBuilding, BsBriefcase, BsCalendar3, BsCurrencyDollar, BsEye, BsX, BsGrid, BsListUl } from "solid-icons/bs";
import { createSignal } from "solid-js";

type Employee = {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  employeeId: string;
  gender: "Male" | "Female" | "Other";
  dob: string;
  address: string;
  joinDate: string;
  salary: string;
  status: "active" | "inactive" | "on-leave";
};

const mockEmployees: Employee[] = [
  { id: 1, name: "Rajesh Kumar", email: "rajesh.kumar@school.com", phone: "+91 98765 10001", department: "Administration", designation: "Principal", employeeId: "EMP-001", gender: "Male", dob: "1975-06-15", address: "45 Civil Lines, Delhi", joinDate: "2010-04-01", salary: "120,000", status: "active" },
  { id: 2, name: "Sunita Devi", email: "sunita.devi@school.com", phone: "+91 98765 10002", department: "Administration", designation: "Vice Principal", employeeId: "EMP-002", gender: "Female", dob: "1978-03-22", address: "78 Green Park, Delhi", joinDate: "2012-04-01", salary: "95,000", status: "active" },
  { id: 3, name: "Amit Singh", email: "amit.singh@school.com", phone: "+91 98765 10003", department: "IT", designation: "System Administrator", employeeId: "EMP-003", gender: "Male", dob: "1985-11-10", address: "12 Tech Nagar, Bangalore", joinDate: "2018-06-15", salary: "65,000", status: "active" },
  { id: 4, name: "Priya Sharma", email: "priya.sharma@school.com", phone: "+91 98765 10004", department: "Accounts", designation: "Accountant", employeeId: "EMP-004", gender: "Female", dob: "1982-07-25", address: "56 Finance Street, Mumbai", joinDate: "2015-01-10", salary: "55,000", status: "active" },
  { id: 5, name: "Vikram Patel", email: "vikram.patel@school.com", phone: "+91 98765 10005", department: "Maintenance", designation: "Facility Manager", employeeId: "EMP-005", gender: "Male", dob: "1980-02-14", address: "89 Service Road, Pune", joinDate: "2016-08-20", salary: "45,000", status: "on-leave" },
  { id: 6, name: "Lakshmi Nair", email: "lakshmi.nair@school.com", phone: "+91 98765 10006", department: "Library", designation: "Librarian", employeeId: "EMP-006", gender: "Female", dob: "1988-09-30", address: "34 Book Lane, Kochi", joinDate: "2019-03-01", salary: "40,000", status: "active" },
  { id: 7, name: "Sanjay Gupta", email: "sanjay.gupta@school.com", phone: "+91 98765 10007", department: "Transport", designation: "Transport Coordinator", employeeId: "EMP-007", gender: "Male", dob: "1976-12-05", address: "67 Bus Depot, Jaipur", joinDate: "2014-07-15", salary: "38,000", status: "active" },
  { id: 8, name: "Meera Reddy", email: "meera.reddy@school.com", phone: "+91 98765 10008", department: "HR", designation: "HR Manager", employeeId: "EMP-008", gender: "Female", dob: "1983-04-18", address: "23 Park Avenue, Hyderabad", joinDate: "2017-02-01", salary: "70,000", status: "active" },
];

const departments = ["Administration", "IT", "Accounts", "Maintenance", "Library", "Transport", "HR", "Security", "Canteen"];
const designations = ["Principal", "Vice Principal", "Manager", "Coordinator", "Administrator", "Accountant", "Librarian", "Assistant", "Clerk", "Staff"];

const avatarColors = [
  "from-blue-400 to-indigo-500", "from-emerald-400 to-teal-500", "from-violet-400 to-purple-500",
  "from-rose-400 to-pink-500", "from-amber-400 to-orange-500", "from-cyan-400 to-blue-500",
  "from-fuchsia-400 to-pink-500", "from-lime-400 to-green-500",
];

const statusConfig = {
  active: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200", label: "Active" },
  inactive: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200", label: "Inactive" },
  "on-leave": { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200", label: "On Leave" },
};

export const EmployeesPage = () => {
  const [employees, setEmployees] = createSignal(mockEmployees);
  const [searchTerm, setSearchTerm] = createSignal("");
  const [filterDepartment, setFilterDepartment] = createSignal("all");
  const [filterStatus, setFilterStatus] = createSignal("all");
  const [viewMode, setViewMode] = createSignal<"grid" | "table">("grid");
  const [showModal, setShowModal] = createSignal(false);
  const [editingEmployee, setEditingEmployee] = createSignal<Employee | null>(null);
  const [showDetail, setShowDetail] = createSignal<Employee | null>(null);

  const filteredEmployees = () =>
    employees().filter((e) => {
      const matchesSearch =
        e.name.toLowerCase().includes(searchTerm().toLowerCase()) ||
        e.email.toLowerCase().includes(searchTerm().toLowerCase()) ||
        e.employeeId.toLowerCase().includes(searchTerm().toLowerCase());
      const matchesDept = filterDepartment() === "all" || e.department === filterDepartment();
      const matchesStatus = filterStatus() === "all" || e.status === filterStatus();
      return matchesSearch && matchesDept && matchesStatus;
    });

  const stats = {
    total: employees().length,
    active: employees().filter(e => e.status === "active").length,
    onLeave: employees().filter(e => e.status === "on-leave").length,
    inactive: employees().filter(e => e.status === "inactive").length,
    departments: new Set(employees().map(e => e.department)).size,
  };

  const emptyForm = {
    name: "", email: "", phone: "", department: "Administration", designation: "Staff",
    employeeId: "", gender: "Male" as const, dob: "", address: "", joinDate: "", salary: "", status: "active" as const,
  };
  const [form, setForm] = createSignal({ ...emptyForm });

  const openAdd = () => {
    setEditingEmployee(null);
    setForm({ ...emptyForm, employeeId: `EMP-${String(employees().length + 1).padStart(3, "0")}` });
    setShowModal(true);
  };

  const openEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setForm({
      name: employee.name, email: employee.email, phone: employee.phone,
      department: employee.department, designation: employee.designation, employeeId: employee.employeeId,
      gender: employee.gender, dob: employee.dob, address: employee.address,
      joinDate: employee.joinDate, salary: employee.salary, status: employee.status,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    const f = form();
    if (!f.name || !f.email || !f.employeeId) return;

    if (editingEmployee()) {
      setEmployees(employees().map(e => e.id === editingEmployee()!.id ? { ...e, ...f } : e));
    } else {
      setEmployees([...employees(), { ...f, id: Math.max(...employees().map(e => e.id)) + 1 }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    setEmployees(employees().filter(e => e.id !== id));
  };

  const updateField = (field: string, value: string) => setForm({ ...form(), [field]: value });

  return (
    <div class="space-y-6">
      {/* Header */}
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Employees</h1>
          <p class="text-gray-500 mt-1">Manage staff and employee records</p>
        </div>
        <button onClick={openAdd} class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 text-sm font-medium">
          <BsPlus class="w-5 h-5" />
          <span>Add Employee</span>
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
        <div class="bg-amber-50/80 backdrop-blur-xl rounded-2xl border border-amber-100 shadow-sm p-4">
          <p class="text-xs font-medium text-amber-500 uppercase tracking-wider">On Leave</p>
          <p class="text-2xl font-bold text-amber-600 mt-1">{stats.onLeave}</p>
        </div>
        <div class="bg-red-50/80 backdrop-blur-xl rounded-2xl border border-red-100 shadow-sm p-4">
          <p class="text-xs font-medium text-red-500 uppercase tracking-wider">Inactive</p>
          <p class="text-2xl font-bold text-red-600 mt-1">{stats.inactive}</p>
        </div>
        <div class="bg-blue-50/80 backdrop-blur-xl rounded-2xl border border-blue-100 shadow-sm p-4">
          <p class="text-xs font-medium text-blue-500 uppercase tracking-wider">Departments</p>
          <p class="text-2xl font-bold text-blue-600 mt-1">{stats.departments}</p>
        </div>
      </div>

      {/* Filters */}
      <div class="flex flex-wrap items-center gap-3">
        <div class="relative flex-1 min-w-[250px]">
          <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or employee ID..."
            class="clay-input w-full pl-10 pr-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl"
            onInput={(e) => setSearchTerm(e.currentTarget.value)}
          />
        </div>
        <select class="clay-input px-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[140px]" onChange={(e) => setFilterDepartment(e.currentTarget.value)}>
          <option value="all">All Departments</option>
          {departments.map(d => <option value={d}>{d}</option>)}
        </select>
        <select class="clay-input px-4 py-2.5 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[130px]" onChange={(e) => setFilterStatus(e.currentTarget.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="on-leave">On Leave</option>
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
          {filteredEmployees().map((employee, index) => {
            const status = statusConfig[employee.status];
            return (
              <div class="group bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">
                <div class="p-5">
                  <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center space-x-3">
                      <div class={`w-12 h-12 bg-gradient-to-br ${avatarColors[index % avatarColors.length]} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                        {employee.name.charAt(0)}
                      </div>
                      <div>
                        <h3 class="font-semibold text-gray-800">{employee.name}</h3>
                        <p class="text-xs text-gray-500">{employee.employeeId}</p>
                      </div>
                    </div>
                    <span class={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${status.bg} ${status.text} border ${status.border}`}>
                      {status.label}
                    </span>
                  </div>

                  <div class="space-y-2 text-sm text-gray-500">
                    <div class="flex items-center space-x-2">
                      <BsBriefcase class="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      <span>{employee.designation}</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <BsBuilding class="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      <span>{employee.department}</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <BsEnvelope class="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      <span class="truncate">{employee.email}</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <BsCurrencyDollar class="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      <span>₹{employee.salary}/month</span>
                    </div>
                  </div>

                  <div class="flex items-center space-x-1 mt-4 pt-4 border-t border-gray-100">
                    <button onClick={() => setShowDetail(employee)} class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
                      <BsEye class="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                    <button onClick={() => openEdit(employee)} class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                      <BsPencil class="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button onClick={() => handleDelete(employee.id)} class="flex-1 flex items-center justify-center space-x-1.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                      <BsTrash class="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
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
                  {["Employee", "ID", "Department", "Designation", "Contact", "Salary", "Status", "Actions"].map(h => (
                    <th key={h} class="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                {filteredEmployees().length === 0 ? (
                  <tr><td class="px-5 py-12 text-center text-gray-400" colspan="8">No employees found</td></tr>
                ) : (
                  filteredEmployees().map((employee, index) => {
                    const status = statusConfig[employee.status];
                    return (
                      <tr key={employee.id} class="hover:bg-gray-50/50 transition-colors">
                        <td class="px-5 py-3.5">
                          <div class="flex items-center space-x-3">
                            <div class={`w-9 h-9 bg-gradient-to-br ${avatarColors[index % avatarColors.length]} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                              {employee.name.charAt(0)}
                            </div>
                            <div>
                              <p class="font-semibold text-gray-800 text-sm">{employee.name}</p>
                              <p class="text-xs text-gray-500">{employee.gender}</p>
                            </div>
                          </div>
                        </td>
                        <td class="px-5 py-3.5 text-sm font-mono text-gray-600">{employee.employeeId}</td>
                        <td class="px-5 py-3.5 text-sm text-gray-600">{employee.department}</td>
                        <td class="px-5 py-3.5 text-sm text-gray-600">{employee.designation}</td>
                        <td class="px-5 py-3.5">
                          <p class="text-xs text-gray-600">{employee.email}</p>
                          <p class="text-xs text-gray-400">{employee.phone}</p>
                        </td>
                        <td class="px-5 py-3.5 text-sm text-gray-600">₹{employee.salary}</td>
                        <td class="px-5 py-3.5">
                          <span class={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${status.bg} ${status.text} border ${status.border}`}>
                            {status.label}
                          </span>
                        </td>
                        <td class="px-5 py-3.5">
                          <div class="flex items-center space-x-1">
                            <button onClick={() => setShowDetail(employee)} class="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"><BsEye class="w-3.5 h-3.5" /></button>
                            <button onClick={() => openEdit(employee)} class="p-2 hover:bg-blue-50 rounded-lg transition-colors text-gray-400 hover:text-blue-600"><BsPencil class="w-3.5 h-3.5" /></button>
                            <button onClick={() => handleDelete(employee.id)} class="p-2 hover:bg-red-50 rounded-lg transition-colors text-gray-400 hover:text-red-600"><BsTrash class="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal() && (
        <div class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl animate-scale-in max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div class="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white rounded-t-3xl z-10">
              <h3 class="text-lg font-bold text-gray-800">{editingEmployee() ? "Edit Employee" : "Add New Employee"}</h3>
              <button onClick={() => setShowModal(false)} class="p-2 hover:bg-gray-100 rounded-xl transition-colors"><BsX class="w-5 h-5 text-gray-400" /></button>
            </div>
            <div class="p-6 space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div class="col-span-2">
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input type="text" value={form().name} onInput={e => updateField("name", e.currentTarget.value)} placeholder="Enter full name" class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                  <input type="email" value={form().email} onInput={e => updateField("email", e.currentTarget.value)} placeholder="employee@school.com" class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Phone</label>
                  <input type="tel" value={form().phone} onInput={e => updateField("phone", e.currentTarget.value)} placeholder="+91 XXXXX XXXXX" class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Employee ID *</label>
                  <input type="text" value={form().employeeId} onInput={e => updateField("employeeId", e.currentTarget.value)} placeholder="EMP-XXX" class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Department</label>
                  <select value={form().department} onChange={e => updateField("department", e.currentTarget.value)} class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none bg-white">
                    {departments.map(d => <option value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Designation</label>
                  <select value={form().designation} onChange={e => updateField("designation", e.currentTarget.value)} class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none bg-white">
                    {designations.map(d => <option value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Gender</label>
                  <select value={form().gender} onChange={e => updateField("gender", e.currentTarget.value)} class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none bg-white">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Date of Birth</label>
                  <input type="date" value={form().dob} onInput={e => updateField("dob", e.currentTarget.value)} class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Join Date</label>
                  <input type="date" value={form().joinDate} onInput={e => updateField("joinDate", e.currentTarget.value)} class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Monthly Salary (₹)</label>
                  <input type="text" value={form().salary} onInput={e => updateField("salary", e.currentTarget.value)} placeholder="e.g. 50,000" class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div class="col-span-2">
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Address</label>
                  <input type="text" value={form().address} onInput={e => updateField("address", e.currentTarget.value)} placeholder="Enter address" class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                  <select value={form().status} onChange={e => updateField("status", e.currentTarget.value)} class="clay-input w-full px-4 py-2.5 text-sm focus:outline-none bg-white">
                    <option value="active">Active</option>
                    <option value="on-leave">On Leave</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="p-6 border-t border-gray-100 flex items-center justify-end space-x-3 sticky bottom-0 bg-white rounded-b-3xl">
              <button onClick={() => setShowModal(false)} class="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} class="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 text-sm font-medium hover:shadow-xl transition-all duration-200">
                {editingEmployee() ? "Update Employee" : "Add Employee"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetail() && (() => {
        const e = showDetail()!;
        const idx = employees().findIndex(emp => emp.id === e.id);
        const status = statusConfig[e.status];
        return (
          <div class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowDetail(null)}>
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg animate-scale-in" onClick={ev => ev.stopPropagation()}>
              <div class={`h-24 bg-gradient-to-r ${avatarColors[idx % avatarColors.length]} rounded-t-3xl relative`}>
                <button onClick={() => setShowDetail(null)} class="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors"><BsX class="w-5 h-5 text-white" /></button>
              </div>
              <div class="px-6 pb-6 -mt-10">
                <div class={`w-20 h-20 bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl border-4 border-white`}>
                  {e.name.charAt(0)}
                </div>
                <div class="mt-4">
                  <h2 class="text-xl font-bold text-gray-800">{e.name}</h2>
                  <p class="text-sm text-gray-500">{e.designation} • {e.department}</p>
                  <span class={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${status.bg} ${status.text} border ${status.border}`}>
                    {status.label}
                  </span>
                </div>
                <div class="mt-6 space-y-3">
                  {[
                    { icon: BsBriefcase, label: "Employee ID", value: e.employeeId },
                    { icon: BsEnvelope, label: "Email", value: e.email },
                    { icon: BsTelephone, label: "Phone", value: e.phone },
                    { icon: BsBuilding, label: "Department", value: e.department },
                    { icon: BsCurrencyDollar, label: "Salary", value: `₹${e.salary}/month` },
                    { icon: BsCalendar3, label: "Join Date", value: new Date(e.joinDate).toLocaleDateString() },
                    { icon: BsGeoAlt, label: "Address", value: e.address },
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
                  <button onClick={() => { setShowDetail(null); openEdit(e); }} class="flex-1 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors">Edit</button>
                  <button onClick={() => { setShowDetail(null); handleDelete(e.id); }} class="flex-1 py-2.5 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors">Delete</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
