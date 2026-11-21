import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  CalendarDays, Bell, Settings, LogOut, Search, Menu, X, UserPlus,
  FileText, Building2, MessageSquare, Activity, ChevronRight, Plus,
  Pencil, Trash2, Save, TrendingUp, ArrowUpRight, MoreHorizontal,
  ShieldCheck, CircleHelp, CheckCircle, Clock
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "Students", icon: Users },
      { name: "Teachers", icon: GraduationCap },
      { name: "Courses", icon: BookOpen },
      { name: "Departments", icon: Building2 }
    ]
  },
  {
    title: "ACADEMIC",
    items: [
      { name: "Attendance", icon: ClipboardList },
      { name: "Timetable", icon: CalendarDays },
      { name: "Assignments", icon: FileText },
      { name: "Announcements", icon: Bell }
    ]
  },
  {
    title: "SYSTEM",
    items: [
      { name: "Activity Logs", icon: Activity },
      { name: "Messages", icon: MessageSquare },
      { name: "Settings", icon: Settings }
    ]
  }
];

const sectionFields = {
  Students: [
    { key: "name", label: "Full name", type: "text" },
    { key: "email", label: "Email address", type: "email" },
    { key: "roll", label: "Roll number", type: "text" },
    { key: "department", label: "Department", type: "text" },
    { key: "status", label: "Status", type: "select", options: ["Active", "Inactive"] }
  ],
  Teachers: [
    { key: "name", label: "Full name", type: "text" },
    { key: "email", label: "Email address", type: "email" },
    { key: "department", label: "Department", type: "text" },
    { key: "subject", label: "Subject", type: "text" },
    { key: "status", label: "Status", type: "select", options: ["Active", "Inactive"] }
  ],
  Courses: [
    { key: "name", label: "Course name", type: "text" },
    { key: "code", label: "Course code", type: "text" },
    { key: "department", label: "Department", type: "text" },
    { key: "duration", label: "Duration", type: "text" }
  ],
  Departments: [
    { key: "name", label: "Department name", type: "text" },
    { key: "head", label: "Department head", type: "text" },
    { key: "students", label: "Number of students", type: "number" }
  ],
  Attendance: [
    { key: "student", label: "Student name", type: "text" },
    { key: "roll", label: "Roll number", type: "text" },
    { key: "date", label: "Date", type: "date" },
    { key: "status", label: "Attendance", type: "select", options: ["Present", "Absent", "Late"] }
  ],
  Timetable: [
    { key: "day", label: "Day", type: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
    { key: "time", label: "Time", type: "text" },
    { key: "course", label: "Course", type: "text" },
    { key: "subject", label: "Subject", type: "text" },
    { key: "room", label: "Room", type: "text" }
  ],
  Assignments: [
    { key: "title", label: "Assignment title", type: "text" },
    { key: "course", label: "Course", type: "text" },
    { key: "dueDate", label: "Due date", type: "date" },
    { key: "status", label: "Status", type: "select", options: ["Draft", "Published", "Closed"] }
  ],
  Announcements: [
    { key: "title", label: "Announcement title", type: "text" },
    { key: "message", label: "Message", type: "textarea" },
    { key: "date", label: "Date", type: "date" }
  ]
};

const initialData = {
  Students: [
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com", roll: "CC001", department: "Computer Science", status: "Active" },
    { id: 2, name: "Priya Verma", email: "priya@example.com", roll: "CC002", department: "Management", status: "Active" },
    { id: 3, name: "Aman Khan", email: "aman@example.com", roll: "CC003", department: "Information Technology", status: "Active" }
  ],
  Teachers: [
    { id: 1, name: "Dr. Anjali Verma", email: "anjali@example.com", department: "Mathematics", subject: "Mathematics", status: "Active" },
    { id: 2, name: "Mr. Rohit Singh", email: "rohit@example.com", department: "Computer Science", subject: "Java", status: "Active" }
  ],
  Courses: [
    { id: 1, name: "Bachelor of Computer Applications", code: "BCA", department: "Computer Science", duration: "3 Years" },
    { id: 2, name: "Master of Computer Applications", code: "MCA", department: "Computer Science", duration: "2 Years" }
  ],
  Departments: [
    { id: 1, name: "Computer Science", head: "Dr. Anjali Verma", students: "850" },
    { id: 2, name: "Management", head: "Dr. Amit Kumar", students: "620" },
    { id: 3, name: "Information Technology", head: "Mr. Rohit Singh", students: "480" }
  ],
  Attendance: [
    { id: 1, student: "Rahul Sharma", roll: "CC001", date: "2026-11-21", status: "Present" },
    { id: 2, student: "Priya Verma", roll: "CC002", date: "2026-11-21", status: "Absent" },
    { id: 3, student: "Aman Khan", roll: "CC003", date: "2026-11-21", status: "Late" }
  ],
  Timetable: [
    { id: 1, day: "Monday", time: "09:00 - 10:00", course: "BCA", subject: "Database Management", room: "Room 101" },
    { id: 2, day: "Tuesday", time: "10:00 - 11:00", course: "MCA", subject: "Java Programming", room: "Room 204" }
  ],
  Assignments: [
    { id: 1, title: "Database Management Assignment", course: "BCA", dueDate: "2026-11-28", status: "Published" },
    { id: 2, title: "Java OOP Task", course: "MCA", dueDate: "2026-12-02", status: "Draft" }
  ],
  Announcements: [
    { id: 1, title: "Semester Examination", message: "The examination schedule will be shared soon.", date: "2026-11-21" }
  ],
  Messages: [
    { id: 1, sender: "Rahul Sharma", subject: "Attendance query", message: "Please check my attendance record.", status: "Unread" },
    { id: 2, sender: "Priya Verma", subject: "Assignment question", message: "I need clarification about the assignment.", status: "Read" }
  ]
};

function Dashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // All data is kept only in React state. Nothing is saved to LocalStorage or a database.
  const [records, setRecords] = useState(initialData);
  const [activityLogs, setActivityLogs] = useState([
    "Admin dashboard opened",
    "Sample student records loaded",
    "Sample timetable loaded"
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const [adminName, setAdminName] = useState("Administrator");
  const [adminEmail, setAdminEmail] = useState("admin@campuscloud.com");

  const cardClass = "bg-[#111111] border border-white/[0.08] rounded-2xl";
  const inputClass = "w-full bg-[#171717] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-white/40 placeholder:text-gray-600";
  const primaryButton = "inline-flex items-center justify-center gap-2 bg-white text-black px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-200 transition";

  const addLog = (text) => {
    setActivityLogs((oldLogs) => [`${new Date().toLocaleString()} — ${text}`, ...oldLogs]);
  };

  const selectSection = (name) => {
    setActive(name);
    setSearch("");
    setMessage("");
    setShowForm(false);
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    // Clear the demo login session, then return to the login screen.
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/login", { replace: true });
  };

  const openAddForm = () => {
    const emptyForm = {};
    sectionFields[active].forEach((field) => {
      emptyForm[field.key] = "";
    });
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setMessage("");
  };

  const openEditForm = (record) => {
    const editForm = {};
    sectionFields[active].forEach((field) => {
      editForm[field.key] = record[field.key] || "";
    });
    setForm(editForm);
    setEditingId(record.id);
    setShowForm(true);
    setMessage("");
  };

  const handleFormChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSaveRecord = (event) => {
    event.preventDefault();
    const allFilled = sectionFields[active].every((field) =>
      String(form[field.key] || "").trim() !== ""
    );

    if (!allFilled) {
      setMessage("Please complete all fields before saving.");
      return;
    }

    if (editingId !== null) {
      setRecords({
        ...records,
        [active]: records[active].map((item) =>
          item.id === editingId ? { ...form, id: editingId } : item
        )
      });
      addLog(`${active} record updated`);
      setMessage("Record updated successfully.");
    } else {
      const newRecord = { ...form, id: Date.now() };
      setRecords({
        ...records,
        [active]: [...records[active], newRecord]
      });
      addLog(`New ${active.toLowerCase()} record added`);
      setMessage("Record added successfully.");
    }

    setShowForm(false);
    setForm({});
    setEditingId(null);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this record?");
    if (!confirmed) return;

    setRecords({
      ...records,
      [active]: records[active].filter((item) => item.id !== id)
    });
    addLog(`${active} record deleted`);
    setMessage("Record deleted.");
  };

  const markMessageRead = (id) => {
    setRecords({
      ...records,
      Messages: records.Messages.map((item) =>
        item.id === id ? { ...item, status: "Read" } : item
      )
    });
    addLog("A message was marked as read");
  };

  const renderDashboard = () => {
    const stats = [
      { title: "Total Students", value: records.Students.length, icon: Users, change: "+12.5%" },
      { title: "Total Teachers", value: records.Teachers.length, icon: GraduationCap, change: "+4.2%" },
      { title: "Total Courses", value: records.Courses.length, icon: BookOpen, change: "+2.8%" },
      { title: "Assignments", value: records.Assignments.length, icon: FileText, change: "Current" }
    ];

    return (
      <>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-sm text-gray-500 mb-2">Welcome back, {adminName}</p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Dashboard<span className="text-gray-600">.</span></h1>
            <p className="text-sm text-gray-500 mt-2">Here's what's happening across your institution.</p>
          </div>
          <button onClick={() => selectSection("Students")} className={primaryButton}>
            <UserPlus size={17} /> Manage Students
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className={`${cardClass} p-5`}>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.07] flex items-center justify-center"><Icon size={21} /></div>
                  <span className="text-xs text-gray-500">{stat.change}</span>
                </div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <h2 className="text-3xl font-bold mt-2">{stat.value}</h2>
                <p className="text-xs text-gray-600 mt-3">Current sample data</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <div className={`${cardClass} p-5 md:p-6`}>
            <h3 className="font-semibold text-lg mb-1">Quick Actions</h3>
            <p className="text-xs text-gray-500 mb-5">Open a management section</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: "Students", icon: UserPlus },
                { name: "Teachers", icon: GraduationCap },
                { name: "Courses", icon: BookOpen },
                { name: "Announcements", icon: Bell }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.name} onClick={() => selectSection(item.name)} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.04] border border-white/[0.05] hover:bg-white/[0.09] transition">
                    <span className="flex items-center gap-3 text-sm"><Icon size={18} />{item.name}</span>
                    <ArrowUpRight size={16} className="text-gray-500" />
                  </button>
                );
              })}
            </div>
          </div>
          <div className={`${cardClass} p-5 md:p-6`}>
            <div className="flex justify-between items-center mb-5">
              <div><h3 className="font-semibold text-lg">Recent Activities</h3><p className="text-xs text-gray-500 mt-1">Actions in this session</p></div>
              <button onClick={() => selectSection("Activity Logs")} className="text-xs text-gray-400 hover:text-white">View all</button>
            </div>
            <div className="space-y-4">
              {activityLogs.slice(0, 5).map((item, index) => (
                <div key={index} className="flex gap-3 text-sm text-gray-400">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0"><Activity size={15} /></div>
                  <p className="pt-1">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`${cardClass} p-5 md:p-6 mt-5`}>
          <h3 className="font-semibold text-lg mb-4">Department Overview</h3>
          <div className="space-y-5">
            {records.Departments.map((department) => {
              const total = Number(department.students) || 0;
              const percentage = Math.min((total / 1000) * 100, 100);
              return (
                <div key={department.id}>
                  <div className="flex justify-between gap-3 text-sm mb-2">
                    <span className="text-gray-300">{department.name}</span>
                    <span className="text-gray-500">{department.students} students</span>
                  </div>
                  <div className="h-2 bg-[#252525] rounded-full overflow-hidden"><div className="h-full bg-white rounded-full" style={{ width: `${percentage}%` }} /></div>
                </div>
              );
            })}
            {records.Departments.length === 0 && <p className="text-sm text-gray-500">No departments added yet.</p>}
          </div>
        </div>
      </>
    );
  };

  const renderTableSection = () => {
    const currentFields = sectionFields[active] || [];
    const rows = records[active] || [];
    const filteredRows = rows.filter((row) =>
      Object.values(row).some((value) => String(value).toLowerCase().includes(search.toLowerCase()))
    );

    return (
      <>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold">{active}</h1>
            <p className="text-sm text-gray-500 mt-2">Manage and update {active.toLowerCase()} records.</p>
          </div>
          <button onClick={openAddForm} className={primaryButton}><Plus size={17} /> Add New</button>
        </div>

        {message && <div className="mb-4 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-gray-300">{message}</div>}

        <div className={`${cardClass} p-4 mb-5`}>
          <div className="flex items-center gap-3 bg-[#171717] border border-white/10 rounded-xl px-4">
            <Search size={18} className="text-gray-500" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${active.toLowerCase()}...`} className="w-full py-3 bg-transparent outline-none text-sm text-white placeholder:text-gray-600" />
            {search && <button onClick={() => setSearch("")} className="text-xs text-gray-400 hover:text-white">Clear</button>}
          </div>
        </div>

        <div className={`${cardClass} overflow-hidden`}>
          {filteredRows.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-medium text-gray-300">No records found</p>
              <p className="text-sm text-gray-500 mt-2">Try another search or add a new record.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    {currentFields.map((field) => <th key={field.key} className="px-5 py-4 font-medium">{field.label}</th>)}
                    <th className="px-5 py-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((row) => (
                    <tr key={row.id} className="border-t border-white/[0.07] hover:bg-white/[0.025]">
                      {currentFields.map((field) => (
                        <td key={field.key} className="px-5 py-4 text-sm text-gray-300 max-w-[280px] truncate">{row[field.key]}</td>
                      ))}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => openEditForm(row)} title="Edit record" className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"><Pencil size={16} /></button>
                          <button onClick={() => handleDelete(row.id)} title="Delete record" className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-white/10"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="border-t border-white/[0.07] px-5 py-3 text-xs text-gray-500">Showing {filteredRows.length} of {rows.length} records</div>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-[80] bg-black/80 flex items-center justify-center p-4">
            <div className={`${cardClass} w-full max-w-xl max-h-[90vh] overflow-y-auto p-6`}>
              <div className="flex items-center justify-between mb-6">
                <div><h2 className="text-xl font-bold">{editingId ? "Edit" : "Add"} {active} Record</h2><p className="text-xs text-gray-500 mt-1">Complete the form below.</p></div>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white"><X size={21} /></button>
              </div>
              <form onSubmit={handleSaveRecord} className="space-y-4">
                {currentFields.map((field) => (
                  <label key={field.key} className="block">
                    <span className="block text-sm text-gray-400 mb-2">{field.label}</span>
                    {field.type === "textarea" ? (
                      <textarea required value={form[field.key] || ""} onChange={(event) => handleFormChange(field.key, event.target.value)} className={`${inputClass} min-h-28 resize-y`} placeholder={field.label} />
                    ) : field.type === "select" ? (
                      <select required value={form[field.key] || ""} onChange={(event) => handleFormChange(field.key, event.target.value)} className={inputClass}>
                        <option value="" className="bg-[#171717]">Select {field.label}</option>
                        {field.options.map((option) => <option key={option} value={option} className="bg-[#171717]">{option}</option>)}
                      </select>
                    ) : (
                      <input required type={field.type} value={form[field.key] || ""} onChange={(event) => handleFormChange(field.key, event.target.value)} className={inputClass} placeholder={field.label} />
                    )}
                  </label>
                ))}
                <div className="flex justify-end gap-3 pt-3">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 rounded-xl border border-white/10 text-sm text-gray-300 hover:bg-white/5">Cancel</button>
                  <button type="submit" className={primaryButton}><Save size={16} /> Save Record</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </>
    );
  };

  const renderMessages = () => (
    <>
      <div className="mb-6"><h1 className="text-3xl font-bold">Messages</h1><p className="text-sm text-gray-500 mt-2">View messages received from students and teachers.</p></div>
      <div className="space-y-4">
        {records.Messages.map((item) => (
          <div key={item.id} className={`${cardClass} p-5`}>
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div><div className="flex items-center gap-2"><h3 className="font-semibold">{item.subject}</h3><span className={`text-[10px] px-2 py-1 rounded-full ${item.status === "Unread" ? "bg-white text-black" : "bg-white/10 text-gray-400"}`}>{item.status}</span></div><p className="text-xs text-gray-500 mt-2">From: {item.sender}</p><p className="text-sm text-gray-300 mt-4">{item.message}</p></div>
              {item.status === "Unread" && <button onClick={() => markMessageRead(item.id)} className="text-xs border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10">Mark as read</button>}
            </div>
          </div>
        ))}
        {records.Messages.length === 0 && <div className={`${cardClass} p-8 text-center text-sm text-gray-500`}>No messages available.</div>}
      </div>
    </>
  );

  const renderActivityLogs = () => (
    <div>
      <div className="mb-6"><h1 className="text-3xl font-bold">Activity Logs</h1><p className="text-sm text-gray-500 mt-2">Actions performed during this browser session.</p></div>
      <div className={`${cardClass} p-5`}>
        {activityLogs.map((log, index) => <div key={index} className="flex gap-3 py-4 border-b border-white/[0.06] last:border-0"><div className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center"><Clock size={17} /></div><p className="text-sm text-gray-300 pt-2">{log}</p></div>)}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="max-w-2xl">
      <div className="mb-6"><h1 className="text-3xl font-bold">Settings</h1><p className="text-sm text-gray-500 mt-2">Edit the administrator profile for this session.</p></div>
      <form onSubmit={(event) => { event.preventDefault(); addLog("Administrator profile updated"); setMessage("Profile updated for this session."); }} className={`${cardClass} p-6 space-y-5`}>
        <label className="block"><span className="block text-sm text-gray-400 mb-2">Administrator name</span><input required value={adminName} onChange={(event) => setAdminName(event.target.value)} className={inputClass} /></label>
        <label className="block"><span className="block text-sm text-gray-400 mb-2">Email address</span><input required type="email" value={adminEmail} onChange={(event) => setAdminEmail(event.target.value)} className={inputClass} /></label>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4 text-xs text-gray-500">Frontend demo only: profile changes are kept in React state and reset when the page reloads.</div>
        <button type="submit" className={primaryButton}><Save size={16} /> Save Changes</button>
        {message && <p className="text-sm text-gray-400">{message}</p>}
      </form>
    </div>
  );

  const renderContent = () => {
    if (active === "Dashboard") return renderDashboard();
    if (active === "Activity Logs") return renderActivityLogs();
    if (active === "Settings") return renderSettings();
    if (active === "Messages") return renderMessages();
    return renderTableSection();
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex font-sans">
      {sidebarOpen && <button aria-label="Close menu" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/70 lg:hidden" />}

      <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[260px] bg-[#0D0D0D] border-r border-white/[0.08] flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-[85px] px-6 flex items-center justify-between border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center"><GraduationCap size={24} className="text-black" /></div>
            <div><h1 className="text-xl font-bold tracking-tight">Campus<span className="text-gray-500">Cloud</span></h1><p className="text-[10px] tracking-[3px] text-gray-500">ADMIN PANEL</p></div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400"><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.title} className="mb-8">
              <p className="text-[10px] font-semibold tracking-[2px] text-gray-600 px-3 mb-3">{group.title}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const selected = active === item.name;
                  return (
                    <button key={item.name} onClick={() => selectSection(item.name)} className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${selected ? "bg-white text-black font-semibold" : "text-gray-400 hover:text-white hover:bg-white/[0.06]"}`}>
                      <Icon size={19} /><span>{item.name}</span>{selected && <ChevronRight size={16} className="ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-white/[0.08]">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04]">
            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold">A</div>
            <div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">{adminName}</p><p className="text-xs text-gray-500">Super Admin</p></div>
            <MoreHorizontal size={20} className="text-gray-500" />
          </div>
          <button onClick={handleLogout} className="w-full mt-3 flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:text-red-400 transition"><LogOut size={18} /><span className="text-sm">Logout</span></button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="h-[85px] border-b border-white/[0.08] bg-[#0D0D0D]/90 backdrop-blur-xl px-5 md:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-400 hover:text-white"><Menu size={22} /></button>
            <div><h2 className="text-lg font-semibold">{active}</h2><p className="text-xs text-gray-500">CampusCloud / {active}</p></div>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden md:flex items-center gap-2 bg-[#171717] border border-white/[0.08] rounded-xl px-3 py-2 w-60">
              <Search size={17} className="text-gray-500" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search current section..." className="bg-transparent outline-none text-sm w-full text-white placeholder:text-gray-600" />
            </div>
            <div className="hidden sm:flex items-center gap-3 border-l border-white/[0.1] pl-4">
              <div className="text-right"><p className="text-sm font-medium">Admin</p><p className="text-[11px] text-gray-500">Administrator</p></div>
              <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center font-bold">A</div>
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 max-w-[1600px] mx-auto">
          {renderContent()}
          <footer className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row justify-between gap-3 text-xs text-gray-600">
            <p>© 2026 CampusCloud. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-1"><ShieldCheck size={14} /> Frontend Demo</span>
              <span className="flex items-center gap-1"><CircleHelp size={14} /> Help Center</span>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
