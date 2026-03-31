import { BsArrowLeft, BsCamera, BsPerson, BsInfoCircle, BsPeople, BsHouse, BsCheckCircle, BsX } from "solid-icons/bs";
import { useNavigate, useParams } from "@solidjs/router";
import { createSignal, createEffect } from "solid-js";

export const StudentFormPage = () => {
  const navigate = useNavigate();
  const params = useParams();
  const isEdit = params.id !== undefined;

  const [activeSection, setActiveSection] = createSignal(0);
  const [photoPreview, setPhotoPreview] = createSignal<string | null>(null);

  const sections = [
    { title: "Basic Information", icon: BsPerson },
    { title: "Personal Details", icon: BsInfoCircle },
    { title: "Father Information", icon: BsPeople },
    { title: "Mother Information", icon: BsPeople },
    { title: "Address & Additional", icon: BsHouse },
  ];

  const [form, setForm] = createSignal({
    // Basic
    name: "", registrationNo: "", admissionDate: "", classId: "", section: "",
    feeDiscount: "", contactNumber: "",
    // Personal
    dob: "", gender: "", identityMark: "", bloodGroup: "",
    disease: "", cnic: "", caste: "", previousSchool: "",
    additionalInfo: "", isOrphan: "no", religion: "", siblings: "",
    // Father
    fatherName: "", fatherEducation: "", fatherIdCard: "", fatherMobile: "",
    fatherOccupation: "", fatherIncome: "",
    // Mother
    motherName: "", motherEducation: "", motherIdCard: "", motherMobile: "",
    motherOccupation: "", motherIncome: "",
    // Address
    address: "", city: "", state: "", country: "", zipCode: "",
  });

  const updateField = (field: string, value: string) => setForm({ ...form(), [field]: value });

  const handlePhotoUpload = (e: Event) => {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
      reader.readAsDataURL(input.files[0]);
    }
  };

  const handleSubmit = () => {
    console.log("Form data:", form());
    navigate("/students");
  };

  const nextSection = () => {
    if (activeSection() < sections.length - 1) setActiveSection(activeSection() + 1);
  };

  const prevSection = () => {
    if (activeSection() > 0) setActiveSection(activeSection() - 1);
  };

  const inputClass = "clay-input w-full px-4 py-2.5 text-sm focus:outline-none bg-white/80";
  const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
  const selectClass = "clay-input w-full px-4 py-2.5 text-sm focus:outline-none bg-white/80";

  return (
    <div class="space-y-6">
      {/* Header */}
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <button onClick={() => navigate("/students")} class="p-2.5 hover:bg-white/80 rounded-xl transition-colors text-gray-500 hover:text-gray-700">
            <BsArrowLeft class="w-5 h-5" />
          </button>
          <div>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              {isEdit ? "Edit Student" : "Add New Student"}
            </h1>
            <p class="text-gray-500 mt-0.5">Fill in all required information</p>
          </div>
        </div>
        <div class="flex items-center space-x-3">
          <button onClick={() => navigate("/students")} class="px-5 py-2.5 text-sm font-medium text-gray-600 bg-white/80 backdrop-blur-xl rounded-xl border border-white/50 shadow-sm hover:shadow-md transition-all">
            Cancel
          </button>
          <button onClick={handleSubmit} class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 text-sm font-medium">
            <BsCheckCircle class="w-4 h-4" />
            <span>{isEdit ? "Update Student" : "Add Student"}</span>
          </button>
        </div>
      </div>

      {/* Progress Steps */}
      <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
        <div class="flex items-center justify-between">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isActive = activeSection() === index;
            const isCompleted = activeSection() > index;
            return (
              <div class="flex items-center flex-1 last:flex-none">
                <button
                  onClick={() => setActiveSection(index)}
                  class={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-200 flex-1 justify-center
                    ${isActive ? "bg-blue-50 text-blue-600 border border-blue-200" : isCompleted ? "bg-green-50 text-green-600 border border-green-200" : "text-gray-400 hover:bg-gray-50"}`}
                >
                  <div class={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0
                    ${isActive ? "bg-blue-500 text-white" : isCompleted ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"}`}>
                    {isCompleted ? <BsCheckCircle class="w-4 h-4" /> : <Icon class="w-4 h-4" />}
                  </div>
                  <span class="text-xs font-medium hidden md:block">{section.title}</span>
                </button>
                {index < sections.length - 1 && (
                  <div class={`w-8 h-0.5 mx-2 flex-shrink-0 ${activeSection() > index ? "bg-green-300" : "bg-gray-200"}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm overflow-hidden">
        {/* Section 0: Basic Information */}
        {activeSection() === 0 && (
          <div class="p-6 space-y-6">
            <div class="flex items-center space-x-3 mb-2">
              <div class="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <BsPerson class="w-4 h-4 text-white" />
              </div>
              <h2 class="text-lg font-bold text-gray-800">Basic Information</h2>
            </div>

            {/* Photo Upload */}
            <div class="flex items-center space-x-6 p-4 bg-gray-50/50 rounded-xl">
              <div class="relative">
                <div class={`w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden border-2 border-dashed ${photoPreview() ? "border-blue-300" : "border-gray-300"}`}>
                  {photoPreview() ? (
                    <img src={photoPreview()!} alt="Student" class="w-full h-full object-cover" />
                  ) : (
                    <BsPerson class="w-10 h-10 text-gray-300" />
                  )}
                </div>
                <label class="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center cursor-pointer shadow-lg hover:bg-blue-600 transition-colors">
                  <BsCamera class="w-4 h-4 text-white" />
                  <input type="file" accept="image/*" class="hidden" onChange={handlePhotoUpload} />
                </label>
              </div>
              <div>
                <p class="text-sm font-semibold text-gray-700">Student Photo</p>
                <p class="text-xs text-gray-500 mt-0.5">Upload a recent passport size photo (JPG, PNG)</p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div class="lg:col-span-2">
                <label class={labelClass}>Full Name *</label>
                <input type="text" value={form().name} onInput={e => updateField("name", e.currentTarget.value)} placeholder="Enter student's full name" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Registration No *</label>
                <input type="text" value={form().registrationNo} onInput={e => updateField("registrationNo", e.currentTarget.value)} placeholder="e.g. REG-2026-001" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Admission Date *</label>
                <input type="date" value={form().admissionDate} onInput={e => updateField("admissionDate", e.currentTarget.value)} class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Select Class *</label>
                <select value={form().classId} onChange={e => updateField("classId", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Class</option>
                  <option value="1">Class 1</option>
                  <option value="2">Class 2</option>
                  <option value="3">Class 3</option>
                  <option value="4">Class 4</option>
                  <option value="5">Class 5</option>
                  <option value="6">Class 6</option>
                  <option value="7">Class 7</option>
                  <option value="8">Class 8</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10</option>
                  <option value="11">Class 11</option>
                  <option value="12">Class 12</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>Section</label>
                <select value={form().section} onChange={e => updateField("section", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Section</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>Fee Discount (%)</label>
                <input type="number" min="0" max="100" value={form().feeDiscount} onInput={e => updateField("feeDiscount", e.currentTarget.value)} placeholder="0" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Contact Number *</label>
                <input type="tel" value={form().contactNumber} onInput={e => updateField("contactNumber", e.currentTarget.value)} placeholder="+91 XXXXX XXXXX" class={inputClass} />
              </div>
            </div>
          </div>
        )}

        {/* Section 1: Personal Details */}
        {activeSection() === 1 && (
          <div class="p-6 space-y-6">
            <div class="flex items-center space-x-3 mb-2">
              <div class="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">
                <BsInfoCircle class="w-4 h-4 text-white" />
              </div>
              <h2 class="text-lg font-bold text-gray-800">Personal Details</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label class={labelClass}>Date of Birth *</label>
                <input type="date" value={form().dob} onInput={e => updateField("dob", e.currentTarget.value)} class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Gender *</label>
                <select value={form().gender} onChange={e => updateField("gender", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>Blood Group</label>
                <select value={form().bloodGroup} onChange={e => updateField("bloodGroup", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>CNIC / B-Form No</label>
                <input type="text" value={form().cnic} onInput={e => updateField("cnic", e.currentTarget.value)} placeholder="XXXXX-XXXXXXX-X" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Caste</label>
                <input type="text" value={form().caste} onInput={e => updateField("caste", e.currentTarget.value)} placeholder="Enter caste" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Religion</label>
                <select value={form().religion} onChange={e => updateField("religion", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Religion</option>
                  <option value="Islam">Islam</option>
                  <option value="Hinduism">Hinduism</option>
                  <option value="Christianity">Christianity</option>
                  <option value="Sikhism">Sikhism</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>Identity Mark</label>
                <input type="text" value={form().identityMark} onInput={e => updateField("identityMark", e.currentTarget.value)} placeholder="e.g. Mole on left cheek" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Siblings</label>
                <input type="text" value={form().siblings} onInput={e => updateField("siblings", e.currentTarget.value)} placeholder="Number of siblings" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Orphan Student</label>
                <select value={form().isOrphan} onChange={e => updateField("isOrphan", e.currentTarget.value)} class={selectClass}>
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
              </div>
              <div class="lg:col-span-2">
                <label class={labelClass}>Previous School</label>
                <input type="text" value={form().previousSchool} onInput={e => updateField("previousSchool", e.currentTarget.value)} placeholder="Enter previous school name" class={inputClass} />
              </div>
              <div class="lg:col-span-2">
                <label class={labelClass}>Any Disease / Medical Condition</label>
                <input type="text" value={form().disease} onInput={e => updateField("disease", e.currentTarget.value)} placeholder="e.g. Asthma, Diabetes (leave blank if none)" class={inputClass} />
              </div>
              <div class="lg:col-span-3">
                <label class={labelClass}>Additional Information</label>
                <textarea value={form().additionalInfo} onInput={e => updateField("additionalInfo", e.currentTarget.value)} placeholder="Any additional notes about the student..." rows="3" class={`${inputClass} resize-none`} />
              </div>
            </div>
          </div>
        )}

        {/* Section 2: Father Information */}
        {activeSection() === 2 && (
          <div class="p-6 space-y-6">
            <div class="flex items-center space-x-3 mb-2">
              <div class="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <BsPeople class="w-4 h-4 text-white" />
              </div>
              <h2 class="text-lg font-bold text-gray-800">Father Information</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div class="lg:col-span-2">
                <label class={labelClass}>Father's Name *</label>
                <input type="text" value={form().fatherName} onInput={e => updateField("fatherName", e.currentTarget.value)} placeholder="Enter father's full name" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Education</label>
                <select value={form().fatherEducation} onChange={e => updateField("fatherEducation", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Education</option>
                  <option value="Primary">Primary</option>
                  <option value="Middle">Middle</option>
                  <option value="Matric">Matric</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Post Graduate">Post Graduate</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>ID Card No (CNIC)</label>
                <input type="text" value={form().fatherIdCard} onInput={e => updateField("fatherIdCard", e.currentTarget.value)} placeholder="XXXXX-XXXXXXX-X" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Mobile No *</label>
                <input type="tel" value={form().fatherMobile} onInput={e => updateField("fatherMobile", e.currentTarget.value)} placeholder="+91 XXXXX XXXXX" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Occupation</label>
                <select value={form().fatherOccupation} onChange={e => updateField("fatherOccupation", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Occupation</option>
                  <option value="Government Service">Government Service</option>
                  <option value="Private Service">Private Service</option>
                  <option value="Business">Business</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Daily Wage">Daily Wage</option>
                  <option value="Unemployed">Unemployed</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>Monthly Income</label>
                <select value={form().fatherIncome} onChange={e => updateField("fatherIncome", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Income Range</option>
                  <option value="Below 15000">Below ₹15,000</option>
                  <option value="15000-30000">₹15,000 - ₹30,000</option>
                  <option value="30000-50000">₹30,000 - ₹50,000</option>
                  <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                  <option value="Above 100000">Above ₹1,00,000</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Mother Information */}
        {activeSection() === 3 && (
          <div class="p-6 space-y-6">
            <div class="flex items-center space-x-3 mb-2">
              <div class="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
                <BsPeople class="w-4 h-4 text-white" />
              </div>
              <h2 class="text-lg font-bold text-gray-800">Mother Information</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div class="lg:col-span-2">
                <label class={labelClass}>Mother's Name *</label>
                <input type="text" value={form().motherName} onInput={e => updateField("motherName", e.currentTarget.value)} placeholder="Enter mother's full name" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Education</label>
                <select value={form().motherEducation} onChange={e => updateField("motherEducation", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Education</option>
                  <option value="Primary">Primary</option>
                  <option value="Middle">Middle</option>
                  <option value="Matric">Matric</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Post Graduate">Post Graduate</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>ID Card No (CNIC)</label>
                <input type="text" value={form().motherIdCard} onInput={e => updateField("motherIdCard", e.currentTarget.value)} placeholder="XXXXX-XXXXXXX-X" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Mobile No</label>
                <input type="tel" value={form().motherMobile} onInput={e => updateField("motherMobile", e.currentTarget.value)} placeholder="+91 XXXXX XXXXX" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Occupation</label>
                <select value={form().motherOccupation} onChange={e => updateField("motherOccupation", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Occupation</option>
                  <option value="Government Service">Government Service</option>
                  <option value="Private Service">Private Service</option>
                  <option value="Business">Business</option>
                  <option value="Housewife">Housewife</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class={labelClass}>Monthly Income</label>
                <select value={form().motherIncome} onChange={e => updateField("motherIncome", e.currentTarget.value)} class={selectClass}>
                  <option value="">Select Income Range</option>
                  <option value="Below 15000">Below ₹15,000</option>
                  <option value="15000-30000">₹15,000 - ₹30,000</option>
                  <option value="30000-50000">₹30,000 - ₹50,000</option>
                  <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                  <option value="Above 100000">Above ₹1,00,000</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Section 4: Address & Additional */}
        {activeSection() === 4 && (
          <div class="p-6 space-y-6">
            <div class="flex items-center space-x-3 mb-2">
              <div class="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <BsHouse class="w-4 h-4 text-white" />
              </div>
              <h2 class="text-lg font-bold text-gray-800">Address & Additional Info</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div class="lg:col-span-3">
                <label class={labelClass}>Full Address *</label>
                <textarea value={form().address} onInput={e => updateField("address", e.currentTarget.value)} placeholder="Enter complete address with street, area, landmark..." rows="3" class={`${inputClass} resize-none`} />
              </div>
              <div>
                <label class={labelClass}>City *</label>
                <input type="text" value={form().city} onInput={e => updateField("city", e.currentTarget.value)} placeholder="Enter city" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>State / Province</label>
                <input type="text" value={form().state} onInput={e => updateField("state", e.currentTarget.value)} placeholder="Enter state" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>Country</label>
                <input type="text" value={form().country} onInput={e => updateField("country", e.currentTarget.value)} placeholder="Enter country" class={inputClass} />
              </div>
              <div>
                <label class={labelClass}>ZIP / Postal Code</label>
                <input type="text" value={form().zipCode} onInput={e => updateField("zipCode", e.currentTarget.value)} placeholder="Enter ZIP code" class={inputClass} />
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div class="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
          <button
            onClick={prevSection}
            disabled={activeSection() === 0}
            class={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
              ${activeSection() === 0 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:shadow-sm"}`}
          >
            Previous
          </button>
          <span class="text-sm text-gray-500">
            Step {activeSection() + 1} of {sections.length}
          </span>
          {activeSection() < sections.length - 1 ? (
            <button onClick={nextSection} class="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 text-sm font-medium hover:shadow-xl transition-all duration-200">
              Next Step
            </button>
          ) : (
            <button onClick={handleSubmit} class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg shadow-green-500/25 text-sm font-medium hover:shadow-xl transition-all duration-200">
              <BsCheckCircle class="w-4 h-4" />
              <span>{isEdit ? "Update Student" : "Submit"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
