import React, { useState } from "react";
import {
  LayoutDashboard,
  User,
  BookOpen,
  FileText,
  ClipboardList,
  GraduationCap,
  CalendarDays,
  Bell,
  LogOut,
  Menu,
  Search,
  Upload,
  Clock,
  TrendingUp,
  Download,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("campusUser") || "{}");

  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "React.js Project",
      subject: "Web Development",
      teacher: "Soban Ashraf",
      deadline: "22 Nov 2026",
      status: "Pending",
      marks: null,
      file: null,
    },
    {
      id: 2,
      title: "Java OOP Assignment",
      subject: "Core Java",
      teacher: "Farhan Hussain",
      deadline: "24 Nov 2026",
      status: "Submitted",
      marks: null,
      file: "Java_Assignment.pdf",
    },
    {
      id: 3,
      title: "Database Design",
      subject: "DBMS",
      teacher: "Souryojyoti Parida",
      deadline: "18 Nov 2026",
      status: "Evaluated",
      marks: "18/20",
      file: "DBMS_Assignment.pdf",
    },
  ]);

  const subjects = [
    { name: "Web Development", code: "MCA301", teacher: "Amit Sharma", marks: 88 },
    { name: "Core Java", code: "MCA302", teacher: "Priya Singh", marks: 76 },
    { name: "Database Management", code: "MCA303", teacher: "Rahul Verma", marks: 82 },
    { name: "Computer Networks", code: "MCA304", teacher: "Neha Gupta", marks: 91 },
  ];

  const results = [
    { subject: "Web Development", internal: 42, external: 46, total: 88, grade: "A" },
    { subject: "Core Java", internal: 38, external: 38, total: 76, grade: "B+" },
    { subject: "Database Management", internal: 40, external: 42, total: 82, grade: "A" },
    { subject: "Computer Networks", internal: 44, external: 47, total: 91, grade: "A+" },
  ];

  const attendance = [
    { subject: "Web Development", present: 28, total: 30 },
    { subject: "Core Java", present: 25, total: 30 },
    { subject: "Database Management", present: 27, total: 30 },
    { subject: "Computer Networks", present: 29, total: 30 },
  ];

  const timetable = [
    { time: "09:00 AM - 10:00 AM", subject: "Web Development", room: "Room 201" },
    { time: "10:00 AM - 11:00 AM", subject: "Core Java", room: "Room 104" },
    { time: "11:30 AM - 12:30 PM", subject: "DBMS", room: "Lab 02" },
    { time: "01:00 PM - 02:00 PM", subject: "Computer Networks", room: "Room 301" },
  ];

  const announcements = [
    {
      title: "Internal Examination Schedule",
      description: "The internal examination schedule has been published.",
      date: "18 Nov 2026",
    },
    {
      title: "Assignment Submission Reminder",
      description: "Submit all pending assignments before their deadlines.",
      date: "17 Nov 2026",
    },
    {
      title: "College Notice",
      description: "Check the notice board for upcoming academic activities.",
      date: "15 Nov 2026",
    },
  ];

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Profile", icon: User },
    { name: "My Subjects", icon: BookOpen },
    { name: "Assignments", icon: FileText },
    { name: "My Results", icon: GraduationCap },
    { name: "Attendance", icon: ClipboardList },
    { name: "Academic Progress", icon: TrendingUp },
    { name: "Timetable", icon: CalendarDays },
    { name: "Announcements", icon: Bell },
  ];

  const cardStyle =
    "bg-white border border-[#E5E5E5] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300";

  const logout = () => {
    localStorage.removeItem("campusUser");
    navigate("/login");
  };

  const submitAssignment = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      alert("Please select an assignment file.");
      return;
    }

    setAssignments((previous) =>
      previous.map((assignment) =>
        assignment.id === selectedAssignment.id
          ? {
              ...assignment,
              status: "Submitted",
              file: selectedFile.name,
            }
          : assignment
      )
    );

    setSelectedAssignment(null);
    setSelectedFile(null);

    alert("Assignment submitted successfully!");
  };

  const averageMarks = Math.round(
    results.reduce((sum, result) => sum + result.total, 0) / results.length
  );

  const totalPresent = attendance.reduce((sum, item) => sum + item.present, 0);
  const totalClasses = attendance.reduce((sum, item) => sum + item.total, 0);

  const attendancePercentage = Math.round(
    (totalPresent / totalClasses) * 100
  );

  const pendingAssignments = assignments.filter(
    (item) => item.status === "Pending"
  ).length;

  const renderDashboard = () => (
    <>
      <div className="mb-8">
        <p className="text-sm text-[#888888] mb-2">
          Thursday, November 19, 2026
        </p>

        <h1 className="text-2xl md:text-3xl font-bold text-[#171717]">
          Welcome back,{" "}
          <span className="text-[#525252]">
            {user.name || "Student"}
          </span>
        </h1>

        <p className="text-[#737373] mt-2 text-sm">
          Here's your academic overview.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {[
          { title: "My Subjects", value: "04", icon: BookOpen },
          { title: "Attendance", value: `${attendancePercentage}%`, icon: ClipboardList },
          { title: "Average Marks", value: `${averageMarks}%`, icon: GraduationCap },
          { title: "Pending Assignments", value: pendingAssignments, icon: FileText },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={index} className={cardStyle}>
              <div className="flex justify-between items-center">
                <p className="text-sm text-[#737373]">{item.title}</p>
                <Icon className="text-[#171717]" size={22} />
              </div>

              <h2 className="text-3xl font-bold text-[#171717] mt-5">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className={cardStyle}>
          <h2 className="text-lg font-semibold text-[#171717] mb-5">
            Academic Performance
          </h2>

          <div className="flex items-center justify-between mb-3">
            <span className="text-[#737373] text-sm">Overall Average</span>
            <span className="text-[#171717] font-bold">{averageMarks}%</span>
          </div>

          <div className="w-full bg-[#EEEEEE] h-3 rounded-full overflow-hidden">
            <div
              className="bg-[#171717] h-full rounded-full"
              style={{ width: `${averageMarks}%` }}
            />
          </div>

          <p className="text-xs text-[#888888] mt-4">
            Based on your available subject results.
          </p>
        </div>

        <div className={cardStyle}>
          <h2 className="text-lg font-semibold text-[#171717] mb-5">
            Assignment Summary
          </h2>

          {[
            {
              label: "Submitted",
              value: assignments.filter((a) => a.status !== "Pending").length,
            },
            { label: "Pending", value: pendingAssignments },
            {
              label: "Evaluated",
              value: assignments.filter((a) => a.status === "Evaluated").length,
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex justify-between py-3 border-b border-[#EEEEEE] last:border-0"
            >
              <span className="text-sm text-[#737373]">{item.label}</span>
              <span className="font-semibold text-[#171717]">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={cardStyle}>
        <h2 className="text-lg font-semibold text-[#171717] mb-5">
          Upcoming Classes
        </h2>

        {timetable.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:justify-between gap-2 py-4 border-b border-[#EEEEEE] last:border-0"
          >
            <div>
              <h3 className="text-sm font-medium text-[#171717]">
                {item.subject}
              </h3>
              <p className="text-xs text-[#888888] mt-1">{item.room}</p>
            </div>

            <p className="text-xs text-[#525252] font-medium">{item.time}</p>
          </div>
        ))}
      </div>
    </>
  );

  const renderAssignments = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-2">
        My Assignments
      </h1>

      <p className="text-[#737373] text-sm mb-7">
        View assignment details and upload your completed work.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
        {[
          { label: "Total", value: assignments.length },
          { label: "Pending", value: pendingAssignments },
          {
            label: "Submitted",
            value: assignments.filter((a) => a.status !== "Pending").length,
          },
        ].map((item, index) => (
          <div key={index} className={cardStyle}>
            <p className="text-sm text-[#737373]">{item.label}</p>
            <h2 className="text-2xl font-bold text-[#171717] mt-2">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {assignments.map((assignment) => (
          <div key={assignment.id} className={cardStyle}>
            <div className="flex flex-col md:flex-row md:justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[#171717]">
                  {assignment.title}
                </h3>

                <p className="text-sm text-[#737373] mt-2">
                  {assignment.subject} · {assignment.teacher}
                </p>

                <p className="text-xs text-[#888888] mt-3">
                  <Clock size={14} className="inline mr-1" />
                  Deadline: {assignment.deadline}
                </p>

                {assignment.file && (
                  <p className="text-xs text-[#737373] mt-2">
                    Uploaded file: {assignment.file}
                  </p>
                )}

                {assignment.marks && (
                  <p className="text-sm text-[#171717] font-medium mt-2">
                    Marks awarded: {assignment.marks}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-start md:items-end gap-3">
                <span
                  className={`text-xs px-3 py-2 rounded-full font-medium ${
                    assignment.status === "Pending"
                      ? "bg-[#F5F5F5] text-[#525252]"
                      : assignment.status === "Evaluated"
                      ? "bg-[#E5E5E5] text-[#171717]"
                      : "bg-[#EEEEEE] text-[#525252]"
                  }`}
                >
                  {assignment.status}
                </span>

                {assignment.status === "Pending" && (
                  <button
                    onClick={() => setSelectedAssignment(assignment)}
                    className="bg-[#171717] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#333333] transition"
                  >
                    <Upload size={15} className="inline mr-2" />
                    Upload Assignment
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderResults = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-2">My Results</h1>

      <p className="text-sm text-[#737373] mb-7">
        Your subject-wise academic results.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
        <div className={cardStyle}>
          <p className="text-sm text-[#737373]">Average Marks</p>
          <h2 className="text-3xl font-bold mt-2 text-[#171717]">
            {averageMarks}%
          </h2>
        </div>

        <div className={cardStyle}>
          <p className="text-sm text-[#737373]">Subjects</p>
          <h2 className="text-3xl font-bold text-[#171717] mt-2">
            {results.length}
          </h2>
        </div>

        <div className={cardStyle}>
          <p className="text-sm text-[#737373]">Result Status</p>
          <h2 className="text-2xl font-bold mt-2 text-[#171717]">
            Available
          </h2>
        </div>
      </div>

      <div className={`${cardStyle} overflow-x-auto`}>
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="text-xs text-[#737373] border-b border-[#E5E5E5]">
              <th className="py-4">Subject</th>
              <th>Internal / 50</th>
              <th>External / 50</th>
              <th>Total / 100</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody>
            {results.map((result, index) => (
              <tr
                key={index}
                className="border-b border-[#EEEEEE] last:border-0 text-sm text-[#525252]"
              >
                <td className="py-4 font-medium text-[#171717]">
                  {result.subject}
                </td>
                <td>{result.internal}</td>
                <td>{result.external}</td>
                <td className="font-semibold text-[#171717]">{result.total}</td>
                <td className="font-semibold text-[#171717]">{result.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={() => window.print()}
          className="mt-5 bg-[#171717] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#333333] transition"
        >
          <Download size={15} className="inline mr-2" />
          Print / Save Results
        </button>
      </div>
    </section>
  );

  const renderAttendance = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-2">
        My Attendance
      </h1>

      <p className="text-sm text-[#737373] mb-7">
        Track your attendance in every subject.
      </p>

      <div className={`${cardStyle} mb-6`}>
        <p className="text-sm text-[#737373]">Overall Attendance</p>

        <h2 className="text-4xl font-bold text-[#171717] mt-3">
          {attendancePercentage}%
        </h2>

        <p className="text-xs text-[#888888] mt-2">
          {totalPresent} classes attended out of {totalClasses}
        </p>
      </div>

      <div className="space-y-4">
        {attendance.map((item, index) => {
          const percentage = Math.round((item.present / item.total) * 100);

          return (
            <div key={index} className={cardStyle}>
              <div className="flex justify-between gap-3 mb-3">
                <h3 className="font-medium text-[#171717]">{item.subject}</h3>

                <span className="text-[#171717] font-semibold">
                  {percentage}%
                </span>
              </div>

              <div className="w-full bg-[#EEEEEE] h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#171717] rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="text-xs text-[#888888] mt-3">
                {item.present} Present · {item.total - item.present} Absent ·{" "}
                {item.total} Total
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderSubjects = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-2">My Subjects</h1>

      <p className="text-sm text-[#737373] mb-7">
        Your enrolled subjects and teachers.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {subjects.map((subject, index) => (
          <div key={index} className={cardStyle}>
            <div className="w-11 h-11 rounded-xl bg-[#F0F0F0] text-[#171717] flex items-center justify-center mb-4">
              <BookOpen size={22} />
            </div>

            <h3 className="font-semibold text-lg text-[#171717]">
              {subject.name}
            </h3>

            <p className="text-xs text-[#888888] mt-2">{subject.code}</p>

            <p className="text-sm text-[#737373] mt-4">
              Teacher: {subject.teacher}
            </p>

            <p className="text-sm text-[#171717] font-semibold mt-3">
              Current Marks: {subject.marks}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );

  const renderProgress = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-2">
        Academic Progress
      </h1>

      <p className="text-sm text-[#737373] mb-7">
        Your overall academic performance.
      </p>

      <div className={cardStyle}>
        <h2 className="font-semibold text-[#171717] mb-6">
          Subject Performance
        </h2>

        {subjects.map((subject, index) => (
          <div key={index} className="mb-6 last:mb-0">
            <div className="flex justify-between mb-2 text-sm">
              <span className="text-[#525252]">{subject.name}</span>
              <span className="text-[#171717] font-semibold">
                {subject.marks}%
              </span>
            </div>

            <div className="w-full bg-[#EEEEEE] h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#171717] rounded-full"
                style={{ width: `${subject.marks}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderTimetable = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-2">
        My Timetable
      </h1>

      <p className="text-sm text-[#737373] mb-7">
        Your scheduled classes.
      </p>

      <div className={cardStyle}>
        {timetable.map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:justify-between gap-2 py-5 border-b border-[#EEEEEE] last:border-0"
          >
            <div>
              <h3 className="font-medium text-[#171717]">{item.subject}</h3>
              <p className="text-xs text-[#888888] mt-1">{item.room}</p>
            </div>

            <span className="text-sm text-[#525252] font-medium">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </section>
  );

  const renderAnnouncements = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-2">
        Announcements
      </h1>

      <p className="text-sm text-[#737373] mb-7">
        Latest academic notices and updates.
      </p>

      <div className="space-y-4">
        {announcements.map((item, index) => (
          <div key={index} className={cardStyle}>
            <div className="flex justify-between gap-3">
              <h3 className="font-semibold text-[#171717]">{item.title}</h3>
              <Bell size={18} className="text-[#171717] shrink-0" />
            </div>

            <p className="text-sm text-[#737373] mt-3">
              {item.description}
            </p>

            <p className="text-xs text-[#999999] mt-3">{item.date}</p>
          </div>
        ))}
      </div>
    </section>
  );

  const renderProfile = () => (
    <section>
      <h1 className="text-2xl font-bold text-[#171717] mb-7">My Profile</h1>

      <div className={cardStyle}>
        <div className="flex items-center gap-4 mb-7">
          <div className="w-16 h-16 rounded-full bg-[#171717] text-white flex items-center justify-center text-2xl font-bold">
            {(user.name || "S").charAt(0)}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              {user.name || "Student"}
            </h2>

            <p className="text-sm text-[#737373]">Student · MCA</p>
          </div>
        </div>

        {[
          ["Full Name", user.name || "Student"],
          ["Email Address", user.email || "Not available"],
          ["Student ID", "STU001"],
          ["Course", "Master of Computer Applications"],
          ["Semester", "Semester 3"],
          ["Department", "Computer Applications"],
        ].map(([label, value], index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 py-4 border-b border-[#EEEEEE] last:border-0"
          >
            <span className="text-sm text-[#737373]">{label}</span>
            <span className="text-sm text-[#171717] font-medium">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );

  const pageContent = {
    Dashboard: renderDashboard,
    "My Profile": renderProfile,
    "My Subjects": renderSubjects,
    Assignments: renderAssignments,
    "My Results": renderResults,
    Attendance: renderAttendance,
    "Academic Progress": renderProgress,
    Timetable: renderTimetable,
    Announcements: renderAnnouncements,
  };

  const handlePageChange = (page) => {
    setActivePage(page);
    setMobileMenu(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#171717] flex">

      {/* Mobile Sidebar Overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:sticky top-0 left-0 z-50 w-64 h-screen bg-white border-r border-[#E5E5E5] flex flex-col transition-transform duration-300`}
      >
        <div className="px-6 py-7 border-b border-[#E5E5E5] flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#171717]">
              Campus<span className="text-[#737373]">Cloud</span>
            </h1>

            <p className="text-xs text-[#888888] mt-1">Student Portal</p>
          </div>

          <button
            className="lg:hidden text-[#525252]"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <p className="text-xs text-[#999999] uppercase tracking-widest px-3 mb-4">
            Student Workspace
          </p>

          <div className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  key={index}
                  onClick={() => handlePageChange(item.name)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                    activePage === item.name
                      ? "bg-[#171717] text-white font-semibold"
                      : "text-[#737373] hover:bg-[#F0F0F0] hover:text-[#171717]"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-[#E5E5E5]">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-[#171717] text-white flex items-center justify-center font-bold">
              {(user.name || "S").charAt(0)}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#171717] truncate">
                {user.name || "Student"}
              </p>

              <p className="text-xs text-[#888888]">Student</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#737373] hover:bg-[#F5F5F5] hover:text-[#171717] rounded-xl transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        <header className="h-20 bg-white border-b border-[#E5E5E5] flex items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-[#171717]"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="font-semibold text-[#171717]">{activePage}</h2>
              <p className="text-xs text-[#888888]">
                CampusCloud Student Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-[#F5F5F5] border border-[#E5E5E5] rounded-xl px-3 py-2">
              <Search size={17} className="text-[#888888]" />

              <input
                placeholder="Search..."
                className="bg-transparent outline-none text-sm w-28 text-[#171717] placeholder:text-[#999999]"
              />
            </div>

            <button
              onClick={() => handlePageChange("Announcements")}
              className="relative p-2 bg-[#F5F5F5] border border-[#E5E5E5] rounded-xl text-[#171717] hover:bg-[#EEEEEE] transition"
            >
              <Bell size={19} />

              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#171717]" />
            </button>
          </div>
        </header>

        <div className="p-5 md:p-8">
          {pageContent[activePage]?.()}

          <footer className="text-center text-xs text-[#999999] mt-10">
            © 2026 CampusCloud. Student Portal.
          </footer>
        </div>
      </main>

      {/* Assignment Upload Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#E5E5E5] rounded-2xl p-6 shadow-xl">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-semibold text-[#171717]">
                Submit Assignment
              </h2>

              <button
                className="text-[#737373] hover:text-[#171717]"
                onClick={() => {
                  setSelectedAssignment(null);
                  setSelectedFile(null);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-[#737373] mb-5">
              {selectedAssignment.title} · {selectedAssignment.subject}
            </p>

            <form onSubmit={submitAssignment}>
              <label className="block text-sm text-[#525252] mb-2">
                Upload your assignment
              </label>

              <input
                type="file"
                accept=".pdf,.doc,.docx,.zip"
                onChange={(e) => setSelectedFile(e.target.files[0] || null)}
                className="w-full text-sm text-[#737373] bg-[#F5F5F5] border border-[#E5E5E5] rounded-xl p-3 file:bg-[#171717] file:text-white file:border-0 file:rounded-lg file:px-3 file:py-2 file:mr-3"
                required
              />

              <p className="text-xs text-[#888888] mt-2">
                Accepted formats: PDF, DOC, DOCX and ZIP.
              </p>

              {selectedFile && (
                <p className="text-sm text-[#171717] mt-3">
                  Selected: {selectedFile.name}
                </p>
              )}

              <div className="flex gap-3 mt-7">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAssignment(null);
                    setSelectedFile(null);
                  }}
                  className="flex-1 py-3 rounded-xl bg-[#F0F0F0] text-[#171717] text-sm font-medium hover:bg-[#E5E5E5] transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-[#171717] text-white font-semibold text-sm hover:bg-[#333333] transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
