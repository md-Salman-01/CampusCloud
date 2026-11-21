
import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardList,
  FileText,
  GraduationCap,
  TrendingUp,
  Bell,
  Settings,
  LogOut,
  Menu,
  Search,
  X,
  Clock,
  CalendarDays,
  ChevronRight,
  Download,
  Eye,
  Plus,
  CheckCircle,
  AlertCircle,
  User,
  Award,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("campusUser") || "{}");

  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [marksModal, setMarksModal] = useState(null);
  const [newMarks, setNewMarks] = useState("");

  const [students, setStudents] = useState([
    {
      id: "STU001",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      course: "MCA",
      semester: "Semester 3",
      attendance: 92,
      marks: 88,
      assignments: "8/8",
      status: "Active",
    },
    {
      id: "STU002",
      name: "Priya Verma",
      email: "priya@gmail.com",
      course: "MCA",
      semester: "Semester 3",
      attendance: 85,
      marks: 91,
      assignments: "7/8",
      status: "Active",
    },
    {
      id: "STU003",
      name: "Aman Khan",
      email: "aman@gmail.com",
      course: "MCA",
      semester: "Semester 3",
      attendance: 68,
      marks: 72,
      assignments: "5/8",
      status: "Active",
    },
    {
      id: "STU004",
      name: "Sneha Gupta",
      email: "sneha@gmail.com",
      course: "MCA",
      semester: "Semester 3",
      attendance: 96,
      marks: 95,
      assignments: "8/8",
      status: "Active",
    },
    {
      id: "STU005",
      name: "Arjun Singh",
      email: "arjun@gmail.com",
      course: "MCA",
      semester: "Semester 3",
      attendance: 78,
      marks: 81,
      assignments: "6/8",
      status: "Active",
    },
  ]);

  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "React.js Dashboard Project",
      subject: "Web Development",
      deadline: "22 Nov 2026",
      submitted: 35,
      total: 45,
      status: "Pending Review",
    },
    {
      id: 2,
      title: "Java OOP Concepts",
      subject: "Core Java",
      deadline: "24 Nov 2026",
      submitted: 42,
      total: 45,
      status: "Pending Review",
    },
    {
      id: 3,
      title: "Database Design",
      subject: "DBMS",
      deadline: "18 Nov 2026",
      submitted: 45,
      total: 45,
      status: "Completed",
    },
  ]);

  const [attendance, setAttendance] = useState([
    { id: 1, student: "Rahul Sharma", subject: "Web Development", present: 28, total: 30 },
    { id: 2, student: "Priya Verma", subject: "Web Development", present: 26, total: 30 },
    { id: 3, student: "Aman Khan", subject: "Web Development", present: 20, total: 30 },
    { id: 4, student: "Sneha Gupta", subject: "Web Development", present: 29, total: 30 },
    { id: 5, student: "Arjun Singh", subject: "Web Development", present: 24, total: 30 },
  ]);

  const subjects = [
    { name: "Web Development", code: "MCA301", students: 45, semester: "Semester 3" },
    { name: "Core Java", code: "MCA302", students: 45, semester: "Semester 3" },
    { name: "Database Management", code: "MCA303", students: 42, semester: "Semester 3" },
    { name: "Computer Networks", code: "MCA304", students: 24, semester: "Semester 3" },
  ];

  const announcements = [
    {
      title: "Internal Examination Schedule",
      description: "Internal examinations will begin from 25 November 2026.",
      date: "18 Nov 2026",
    },
    {
      title: "Assignment Evaluation",
      description: "Please evaluate all pending student assignments before the deadline.",
      date: "17 Nov 2026",
    },
    {
      title: "Faculty Meeting",
      description: "A faculty meeting has been scheduled for the upcoming week.",
      date: "15 Nov 2026",
    },
  ];

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Students", icon: Users },
    { name: "My Subjects", icon: BookOpen },
    { name: "Attendance", icon: ClipboardList },
    { name: "Assignments", icon: FileText },
    { name: "Marks & Grades", icon: GraduationCap },
    { name: "Student Progress", icon: TrendingUp },
    { name: "Announcements", icon: Bell },
    { name: "Settings", icon: Settings },
  ];

  const cardStyle =
    "bg-[#171717] border border-[#292929] rounded-2xl p-5 shadow-sm hover:border-[#444444] transition-all duration-300";

  const logout = () => {
  localStorage.removeItem("campusUser");
  navigate("/login", { replace: true });
  };

  const handlePageChange = (page) => {
    setActivePage(page);
    setMobileMenu(false);
    setSearchTerm("");
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const updateAttendance = (id) => {
    setAttendance((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, present: Math.min(item.present + 1, item.total) }
          : item
      )
    );
  };

  const saveMarks = (e) => {
    e.preventDefault();

    const marksValue = Number(newMarks);

    if (newMarks === "" || marksValue < 0 || marksValue > 100) {
      alert("Enter marks between 0 and 100.");
      return;
    }

    setStudents((previous) =>
      previous.map((student) =>
        student.id === marksModal.id
          ? { ...student, marks: marksValue }
          : student
      )
    );

    setMarksModal(null);
    setNewMarks("");
    alert("Student marks updated successfully!");
  };

  const renderDashboard = () => (
    <>
      <div className="mb-8">
        <p className="text-sm text-[#777777] mb-2">
          Thursday, November 19, 2026
        </p>

        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Welcome back,{" "}
          <span className="text-[#AAAAAA]">
            {user.name || "Teacher"}
          </span>
        </h1>

        <p className="text-sm text-[#888888] mt-2">
          Here's what's happening in your classroom today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {[
          { title: "Total Students", value: "156", icon: Users },
          { title: "My Subjects", value: "04", icon: BookOpen },
          { title: "Average Attendance", value: "92%", icon: ClipboardList },
          { title: "Pending Assignments", value: "12", icon: FileText },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={index} className={cardStyle}>
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#999999]">{item.title}</p>
                <Icon size={22} className="text-white" />
              </div>

              <h2 className="text-3xl font-bold text-white mt-5">
                {item.value}
              </h2>

              <p className="text-xs text-[#777777] mt-2">
                Academic overview
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className={cardStyle}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold text-white">Student Performance</h2>
            <button
              onClick={() => handlePageChange("Student Progress")}
              className="text-xs text-[#AAAAAA] hover:text-white"
            >
              View all
            </button>
          </div>

          {students.slice(0, 4).map((student) => (
            <div key={student.id} className="mb-5 last:mb-0">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#CCCCCC]">{student.name}</span>
                <span className="text-white font-semibold">
                  {student.marks}%
                </span>
              </div>

              <div className="w-full bg-[#303030] h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${student.marks}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className={cardStyle}>
          <h2 className="font-semibold text-white mb-5">
            Recent Activities
          </h2>

          {[
            { title: "New assignment submitted", detail: "Rahul Sharma · Web Development", time: "10 min ago" },
            { title: "Assignment evaluated", detail: "Priya Verma · Core Java", time: "1 hour ago" },
            { title: "Attendance updated", detail: "MCA Semester 3", time: "2 hours ago" },
            { title: "New student enrolled", detail: "Computer Applications", time: "Yesterday" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex gap-3 py-4 border-b border-[#292929] last:border-0"
            >
              <div className="w-9 h-9 rounded-xl bg-[#292929] flex items-center justify-center shrink-0">
                <CheckCircle size={17} className="text-white" />
              </div>

              <div className="flex-1">
                <p className="text-sm text-white font-medium">{item.title}</p>
                <p className="text-xs text-[#888888] mt-1">{item.detail}</p>
              </div>

              <span className="text-[11px] text-[#777777] whitespace-nowrap">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={cardStyle}>
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-semibold text-white">Upcoming Deadlines</h2>
          <CalendarDays size={19} className="text-[#999999]" />
        </div>

        {assignments.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4 border-b border-[#292929] last:border-0"
          >
            <div>
              <h3 className="text-sm font-medium text-white">{item.title}</h3>
              <p className="text-xs text-[#888888] mt-1">{item.subject}</p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#AAAAAA]">
              <Clock size={15} />
              {item.deadline}
            </div>
          </div>
        ))}
      </div>
    </>
  );

  const renderStudents = () => (
    <section>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-bold text-white">My Students</h1>
          <p className="text-sm text-[#888888] mt-2">
            View and manage your assigned students.
          </p>
        </div>

        <span className="text-sm text-[#AAAAAA]">
          {students.length} sample records
        </span>
      </div>

      <div className="flex items-center gap-3 bg-[#171717] border border-[#292929] rounded-xl px-4 py-3 mb-6 max-w-md">
        <Search size={18} className="text-[#777777]" />
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search student name or ID..."
          className="bg-transparent outline-none text-sm text-white w-full placeholder:text-[#777777]"
        />
      </div>

      <div className={`${cardStyle} overflow-x-auto`}>
        <table className="w-full min-w-[750px] text-left">
          <thead>
            <tr className="text-xs text-[#888888] border-b border-[#303030]">
              <th className="py-4">Student</th>
              <th>Student ID</th>
              <th>Attendance</th>
              <th>Marks</th>
              <th>Assignments</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr
                key={student.id}
                className="border-b border-[#292929] last:border-0 text-sm"
              >
                <td className="py-4">
                  <p className="font-medium text-white">{student.name}</p>
                  <p className="text-xs text-[#777777] mt-1">{student.email}</p>
                </td>

                <td className="text-[#AAAAAA]">{student.id}</td>

                <td className="text-[#CCCCCC]">{student.attendance}%</td>

                <td className="text-white font-semibold">{student.marks}%</td>

                <td className="text-[#AAAAAA]">{student.assignments}</td>

                <td>
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="text-white hover:text-[#AAAAAA]"
                    title="View student"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="6" className="py-8 text-center text-[#777777]">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderSubjects = () => (
    <section>
      <h1 className="text-2xl font-bold text-white mb-2">My Subjects</h1>
      <p className="text-sm text-[#888888] mb-7">
        Subjects assigned to you by the college.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {subjects.map((subject, index) => (
          <div key={index} className={cardStyle}>
            <div className="w-12 h-12 rounded-xl bg-[#292929] flex items-center justify-center mb-5">
              <BookOpen size={22} className="text-white" />
            </div>

            <h3 className="text-lg font-semibold text-white">
              {subject.name}
            </h3>

            <p className="text-xs text-[#777777] mt-2">
              Subject Code: {subject.code}
            </p>

            <div className="flex justify-between mt-6 pt-5 border-t border-[#292929]">
              <div>
                <p className="text-xs text-[#777777]">Students</p>
                <p className="text-lg font-semibold text-white mt-1">
                  {subject.students}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#777777]">Semester</p>
                <p className="text-sm text-white mt-2">{subject.semester}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderAttendance = () => (
    <section>
      <h1 className="text-2xl font-bold text-white mb-2">Attendance</h1>
      <p className="text-sm text-[#888888] mb-7">
        Monitor and update your students' attendance.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">
        <div className={cardStyle}>
          <p className="text-sm text-[#888888]">Total Students</p>
          <h2 className="text-3xl font-bold text-white mt-3">
            {attendance.length}
          </h2>
        </div>

        <div className={cardStyle}>
          <p className="text-sm text-[#888888]">Present Records</p>
          <h2 className="text-3xl font-bold text-white mt-3">
            {attendance.filter((item) => item.present > 0).length}
          </h2>
        </div>

        <div className={cardStyle}>
          <p className="text-sm text-[#888888]">Below 75%</p>
          <h2 className="text-3xl font-bold text-white mt-3">
            {attendance.filter(
              (item) => (item.present / item.total) * 100 < 75
            ).length}
          </h2>
        </div>
      </div>

      <div className={`${cardStyle} overflow-x-auto`}>
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="text-xs text-[#888888] border-b border-[#303030]">
              <th className="py-4">Student Name</th>
              <th>Subject</th>
              <th>Present</th>
              <th>Attendance</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((item) => {
              const percentage = Math.round(
                (item.present / item.total) * 100
              );

              return (
                <tr
                  key={item.id}
                  className="border-b border-[#292929] last:border-0 text-sm"
                >
                  <td className="py-4 text-white">{item.student}</td>
                  <td className="text-[#AAAAAA]">{item.subject}</td>
                  <td className="text-[#CCCCCC]">
                    {item.present}/{item.total}
                  </td>
                  <td className="text-white">{percentage}%</td>

                  <td>
                    <button
                      onClick={() => updateAttendance(item.id)}
                      className="bg-white text-black px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#DDDDDD] transition"
                    >
                      Mark Present
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderAssignments = () => (
    <section>
      <h1 className="text-2xl font-bold text-white mb-2">Assignments</h1>
      <p className="text-sm text-[#888888] mb-7">
        Manage assignments and review student submissions.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">
        {[
          { label: "Total Assignments", value: assignments.length },
          {
            label: "Pending Review",
            value: assignments.filter((a) => a.status === "Pending Review").length,
          },
          {
            label: "Completed",
            value: assignments.filter((a) => a.status === "Completed").length,
          },
        ].map((item, index) => (
          <div key={index} className={cardStyle}>
            <p className="text-sm text-[#888888]">{item.label}</p>
            <h2 className="text-3xl font-bold text-white mt-3">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {assignments.map((assignment) => (
          <div key={assignment.id} className={cardStyle}>
            <div className="flex flex-col md:flex-row md:justify-between gap-4">
              <div>
                <h3 className="font-semibold text-white">
                  {assignment.title}
                </h3>

                <p className="text-sm text-[#888888] mt-2">
                  {assignment.subject}
                </p>

                <p className="text-xs text-[#777777] mt-3">
                  <Clock size={14} className="inline mr-1" />
                  Deadline: {assignment.deadline}
                </p>

                <p className="text-sm text-[#AAAAAA] mt-3">
                  Submissions: {assignment.submitted}/{assignment.total}
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3">
                <span className="text-xs bg-[#292929] text-white px-3 py-2 rounded-full">
                  {assignment.status}
                </span>

                <button
                  onClick={() => setSelectedAssignment(assignment)}
                  className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#DDDDDD] transition"
                >
                  <Eye size={15} className="inline mr-2" />
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderMarks = () => (
    <section>
      <h1 className="text-2xl font-bold text-white mb-2">Marks & Grades</h1>
      <p className="text-sm text-[#888888] mb-7">
        View student marks and update academic scores.
      </p>

      <div className={`${cardStyle} overflow-x-auto`}>
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="text-xs text-[#888888] border-b border-[#303030]">
              <th className="py-4">Student</th>
              <th>Student ID</th>
              <th>Subject</th>
              <th>Marks / 100</th>
              <th>Grade</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => {
              const grade =
                student.marks >= 90
                  ? "A+"
                  : student.marks >= 80
                  ? "A"
                  : student.marks >= 70
                  ? "B"
                  : "C";

              return (
                <tr
                  key={student.id}
                  className="border-b border-[#292929] last:border-0 text-sm"
                >
                  <td className="py-4 text-white">{student.name}</td>
                  <td className="text-[#888888]">{student.id}</td>
                  <td className="text-[#AAAAAA]">Web Development</td>
                  <td className="font-semibold text-white">{student.marks}</td>
                  <td className="text-white">{grade}</td>

                  <td>
                    <button
                      onClick={() => {
                        setMarksModal(student);
                        setNewMarks(String(student.marks));
                      }}
                      className="text-xs bg-white text-black px-3 py-2 rounded-lg font-semibold hover:bg-[#DDDDDD]"
                    >
                      Update Marks
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderProgress = () => (
    <section>
      <h1 className="text-2xl font-bold text-white mb-2">Student Progress</h1>
      <p className="text-sm text-[#888888] mb-7">
        Track attendance, marks and assignment completion for every student.
      </p>

      <div className="space-y-5">
        {students.map((student) => (
          <div key={student.id} className={cardStyle}>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#303030] flex items-center justify-center text-white font-bold">
                  {student.name.charAt(0)}
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    {student.name}
                  </h3>
                  <p className="text-xs text-[#777777]">{student.id}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedStudent(student)}
                className="text-xs border border-[#444444] text-white px-3 py-2 rounded-lg hover:bg-[#292929]"
              >
                View Profile
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { label: "Academic Marks", value: student.marks },
                { label: "Attendance", value: student.attendance },
                {
                  label: "Assignments",
                  value: (Number(student.assignments.split("/")[0]) /
                    Number(student.assignments.split("/")[1])) *
                    100,
                },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-[#888888]">{item.label}</span>
                    <span className="text-white">
                      {item.label === "Assignments"
                        ? student.assignments
                        : `${item.value}%`}
                    </span>
                  </div>

                  <div className="h-2 bg-[#303030] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderAnnouncements = () => (
    <section>
      <h1 className="text-2xl font-bold text-white mb-2">Announcements</h1>
      <p className="text-sm text-[#888888] mb-7">
        College notices and academic updates.
      </p>

      <div className="space-y-4">
        {announcements.map((item, index) => (
          <div key={index} className={cardStyle}>
            <div className="flex justify-between gap-3">
              <h3 className="font-semibold text-white">{item.title}</h3>
              <Bell size={19} className="text-[#AAAAAA] shrink-0" />
            </div>

            <p className="text-sm text-[#AAAAAA] mt-3">
              {item.description}
            </p>

            <p className="text-xs text-[#777777] mt-4">{item.date}</p>
          </div>
        ))}
      </div>
    </section>
  );

  const renderSettings = () => (
    <section>
      <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
      <p className="text-sm text-[#888888] mb-7">
        Manage your teacher account.
      </p>

      <div className={cardStyle}>
        <div className="flex items-center gap-4 mb-7">
          <div className="w-16 h-16 rounded-full bg-[#303030] flex items-center justify-center text-white text-2xl font-bold">
            {(user.name || "T").charAt(0)}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              {user.name || "Teacher"}
            </h2>
            <p className="text-sm text-[#888888]">Teacher Account</p>
          </div>
        </div>

        {[
          ["Name", user.name || "Teacher"],
          ["Email", user.email || "Not available"],
          ["Role", "Teacher"],
          ["Department", "Computer Applications"],
        ].map(([label, value], index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 py-4 border-b border-[#292929] last:border-0"
          >
            <span className="text-sm text-[#888888]">{label}</span>
            <span className="text-sm text-white">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );

  const pageContent = {
    Dashboard: renderDashboard,
    "My Students": renderStudents,
    "My Subjects": renderSubjects,
    Attendance: renderAttendance,
    Assignments: renderAssignments,
    "Marks & Grades": renderMarks,
    "Student Progress": renderProgress,
    Announcements: renderAnnouncements,
    Settings: renderSettings,
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white flex">

      {/* Mobile Overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:sticky top-0 left-0 z-50 w-64 h-screen bg-[#111111] border-r border-[#292929] flex flex-col transition-transform duration-300`}
      >
        <div className="px-6 py-7 border-b border-[#292929] flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Campus<span className="text-[#888888]">Cloud</span>
            </h1>
            <p className="text-xs text-[#777777] mt-1">Teacher Portal</p>
          </div>

          <button
            className="lg:hidden text-white"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>

        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <p className="text-xs text-[#666666] uppercase tracking-widest px-3 mb-4">
            Teacher Workspace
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
                      ? "bg-white text-black font-semibold"
                      : "text-[#999999] hover:bg-[#222222] hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-[#292929]">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-[#303030] text-white flex items-center justify-center font-bold">
              {(user.name || "T").charAt(0)}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {user.name || "Teacher"}
              </p>
              <p className="text-xs text-[#777777]">Faculty Member</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#999999] hover:bg-[#222222] hover:text-white rounded-xl transition"
          >
            <LogOut size={18} />
            Logout
          </button>
          
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="h-20 bg-[#111111] border-b border-[#292929] flex items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-white"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="font-semibold text-white">{activePage}</h2>
              <p className="text-xs text-[#777777]">
                CampusCloud Teacher Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-[#1B1B1B] border border-[#303030] rounded-xl px-3 py-2">
              <Search size={17} className="text-[#777777]" />
              <input
                placeholder="Search..."
                className="bg-transparent outline-none text-sm w-28 text-white placeholder:text-[#777777]"
              />
            </div>

            <button
              onClick={() => handlePageChange("Announcements")}
              className="relative p-2 bg-[#1B1B1B] border border-[#303030] rounded-xl text-white hover:bg-[#292929] transition"
            >
              <Bell size={19} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-white" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-5 md:p-8">
          {pageContent[activePage]?.()}

          <footer className="text-center text-xs text-[#555555] mt-10">
            © 2026 CampusCloud. Teacher Portal.
          </footer>
        </div>
      </main>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#171717] border border-[#333333] rounded-2xl p-6">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-white">
                Student Details
              </h2>

              <button
                onClick={() => setSelectedStudent(null)}
                className="text-[#999999] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#303030] flex items-center justify-center text-xl font-bold">
                {selectedStudent.name.charAt(0)}
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  {selectedStudent.name}
                </h3>
                <p className="text-xs text-[#888888]">
                  {selectedStudent.id}
                </p>
              </div>
            </div>

            {[
              ["Email", selectedStudent.email],
              ["Course", selectedStudent.course],
              ["Semester", selectedStudent.semester],
              ["Attendance", `${selectedStudent.attendance}%`],
              ["Academic Marks", `${selectedStudent.marks}%`],
              ["Assignments", selectedStudent.assignments],
            ].map(([label, value], index) => (
              <div
                key={index}
                className="flex justify-between gap-3 py-3 border-b border-[#292929] last:border-0"
              >
                <span className="text-sm text-[#888888]">{label}</span>
                <span className="text-sm text-white text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Assignment Details Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#171717] border border-[#333333] rounded-2xl p-6">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-white">
                Assignment Details
              </h2>

              <button
                onClick={() => setSelectedAssignment(null)}
                className="text-[#999999] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="font-semibold text-white">
              {selectedAssignment.title}
            </h3>

            <p className="text-sm text-[#888888] mt-2">
              {selectedAssignment.subject}
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-[#888888]">Deadline</span>
                <span className="text-white">
                  {selectedAssignment.deadline}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-[#888888]">Submissions</span>
                <span className="text-white">
                  {selectedAssignment.submitted}/{selectedAssignment.total}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-[#888888]">Status</span>
                <span className="text-white">
                  {selectedAssignment.status}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedAssignment(null);
                handlePageChange("Marks & Grades");
              }}
              className="w-full mt-7 py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-[#DDDDDD] transition"
            >
              Go to Marks & Grades
            </button>
          </div>
        </div>
      )}

      {/* Update Marks Modal */}
      {marksModal && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#171717] border border-[#333333] rounded-2xl p-6">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-white">
                Update Student Marks
              </h2>

              <button
                onClick={() => setMarksModal(null)}
                className="text-[#999999] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-[#AAAAAA] mb-5">
              {marksModal.name} · {marksModal.id}
            </p>

            <form onSubmit={saveMarks}>
              <label className="block text-sm text-[#CCCCCC] mb-2">
                Marks (out of 100)
              </label>

              <input
                type="number"
                min="0"
                max="100"
                value={newMarks}
                onChange={(e) => setNewMarks(e.target.value)}
                required
                className="w-full bg-[#222222] border border-[#383838] rounded-xl px-4 py-3 outline-none text-white focus:border-white"
                placeholder="Enter marks"
              />

              <div className="flex gap-3 mt-7">
                <button
                  type="button"
                  onClick={() => setMarksModal(null)}
                  className="flex-1 py-3 rounded-xl bg-[#292929] text-white text-sm hover:bg-[#383838]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-[#DDDDDD]"
                >
                  Save Marks
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
