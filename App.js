
import React, { useState } from "react";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [subjects, setSubjects] = useState([
    { name: "Web Development" },
    { name: "Database Systems" },
    { name: "Software Engineering" },
    { name: "Data Structures" }
  ]);

  const [assignments, setAssignments] = useState([
    { name: "HTML & CSS Project", subject: "Web Development", date: "2026-12-10", done: false },
    { name: "Database Assignment", subject: "Database Systems", date: "2026-12-08", done: true },
    { name: "SRS Documentation", subject: "Software Engineering", date: "2026-12-15", done: false }
  ]);

  const [goals, setGoals] = useState([
    { name: "Complete HTML chapter", done: true },
    { name: "Revise Database notes", done: false },
    { name: "Practice React", done: false }
  ]);

  const [newSubject, setNewSubject] = useState("");
  const [newAssignment, setNewAssignment] = useState("");
  const [newAssignmentSubject, setNewAssignmentSubject] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newGoal, setNewGoal] = useState("");

  const completed = assignments.filter(item => item.done).length;
  const pending = assignments.length - completed;

  // Add and Delete Subject
  function addSubject() {
    if (newSubject.trim()) {
      setSubjects([...subjects, { name: newSubject.trim() }]);
      setNewSubject("");
    }
  }

  function deleteSubject(index) {
    setSubjects(subjects.filter((_, i) => i !== index));
  }

  // Add and Delete Assignment
  function addAssignment() {
    if (newAssignment.trim()) {
      setAssignments([...assignments, {
        name: newAssignment.trim(),
        subject: newAssignmentSubject || "General",
        date: newDate,
        done: false
      }]);

      setNewAssignment("");
      setNewAssignmentSubject("");
      setNewDate("");
    }
  }

  function deleteAssignment(index) {
    setAssignments(assignments.filter((_, i) => i !== index));
  }

  function toggleAssignment(index) {
    const updated = [...assignments];
    updated[index].done = !updated[index].done;
    setAssignments(updated);
  }

  // Add and Delete Study Goals
  function addGoal() {
    if (newGoal.trim()) {
      setGoals([...goals, { name: newGoal.trim(), done: false }]);
      setNewGoal("");
    }
  }

  function deleteGoal(index) {
    setGoals(goals.filter((_, i) => i !== index));
  }

  function toggleGoal(index) {
    const updated = [...goals];
    updated[index].done = !updated[index].done;
    setGoals(updated);
  }

  const menu = [
    ["▦", "Dashboard"],
    ["▤", "Subjects"],
    ["▣", "Assignments"],
    ["▦", "Timetable"],
    ["◎", "Study Goals"]
  ];

  const timetable = [
    ["Monday", "Web Development", "09:00 AM"],
    ["Tuesday", "Database Systems", "10:00 AM"],
    ["Wednesday", "Software Engineering", "11:00 AM"],
    ["Thursday", "Data Structures", "09:00 AM"],
    ["Friday", "Web Development", "10:00 AM"]
  ];

  // Reusable Styles
  const card = "bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm";
  const heading = "text-xl font-bold text-slate-800";
  const muted = "text-sm text-slate-500";
  const input = "w-full min-w-0 border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100";
  const primaryBtn = "bg-teal-700 text-white px-5 py-3 rounded-xl font-semibold hover:bg-teal-800 transition";
  const deleteBtn = "bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition";

  return (
    <div className="min-h-screen bg-[#F4F7F7] flex flex-col md:flex-row">

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#102A36] text-white p-6 md:min-h-screen">

        <div className="mb-10">
          <h1 className="text-2xl font-bold tracking-wide">
            My<span className="text-teal-400">Semester</span>
          </h1>

          <p className="text-slate-400 text-sm mt-2">
            Your academic workspace
          </p>
        </div>

        <p className="text-xs font-bold text-slate-500 mb-4 tracking-widest">
          WORKSPACE
        </p>

        <div className="flex md:flex-col gap-2 overflow-x-auto">
          {menu.map(item => (
            <button
              key={item[1]}
              onClick={() => setActivePage(item[1])}
              className={`flex items-center gap-3 p-3 rounded-xl text-left whitespace-nowrap w-full transition ${
                activePage === item[1]
                  ? "bg-teal-700 text-white shadow-lg"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{item[0]}</span>
              {item[1]}
            </button>
          ))}
        </div>

        <div className="hidden md:block mt-20 border-t border-white/10 pt-6">
          <p className="text-sm font-semibold text-teal-300">
            STUDY SMART
          </p>
          <p className="text-sm text-slate-400 mt-2 leading-6">
            Keep your subjects, deadlines and study plans organized.
          </p>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-9">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <p className="text-xs font-bold tracking-widest text-teal-700">
              MY ACADEMIC SPACE
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-2">
              {activePage === "Dashboard" ? "Welcome Back!" : activePage}
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Manage your semester and stay on track.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3">
            <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
              S
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Student</p>
              <p className="text-xs text-slate-400">Academic Account</p>
            </div>
          </div>

        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>

            {/* Welcome Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#102A36] to-[#17645F] rounded-3xl p-7 md:p-10 text-white mb-8">

              <div className="relative z-10 max-w-xl">
                <p className="text-teal-200 text-xs font-bold tracking-widest">
                  YOUR ACADEMIC JOURNEY
                </p>

                <h2 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
                  Make This Semester Count.
                </h2>

                <p className="text-slate-200 text-sm mt-4 leading-6">
                  Organize your courses, manage assignments and achieve your academic goals.
                </p>

                <button
                  onClick={() => setActivePage("Assignments")}
                  className="mt-6 bg-white text-[#102A36] px-6 py-3 rounded-xl font-bold hover:bg-teal-50 transition"
                >
                  Explore Assignments →
                </button>
              </div>

              <div className="absolute -right-16 -top-20 w-72 h-72 border-[35px] border-white/10 rounded-full"></div>
              <div className="absolute right-20 -bottom-32 w-64 h-64 border-[25px] border-white/10 rounded-full"></div>

            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

              {[
                ["Total Subjects", subjects.length, "01"],
                ["Assignments", assignments.length, "02"],
                ["Pending Tasks", pending, "03"],
                ["Completed", completed, "04"]
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition"
                >
                  <p className="text-xs text-teal-700 font-bold tracking-widest">
                    {item[2]}
                  </p>

                  <p className="text-sm text-slate-500 mt-4">
                    {item[0]}
                  </p>

                  <h3 className="text-3xl font-bold text-slate-800 mt-2">
                    {item[1]}
                  </h3>
                </div>
              ))}

            </div>

            {/* My Subjects */}
            <div className={`${card} mb-8`}>

              <div className="flex justify-between items-center">
                <div>
                  <h3 className={heading}>My Subjects</h3>
                  <p className={`${muted} mt-1`}>Your current courses</p>
                </div>

                <button
                  onClick={() => setActivePage("Subjects")}
                  className="text-teal-700 text-sm font-bold hover:text-teal-900"
                >
                  View All →
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {subjects.slice(0, 4).map((subject, index) => (
                  <div
                    key={index}
                    className="bg-[#F4F8F7] border border-slate-100 rounded-xl p-4 flex items-center gap-3"
                  >
                    <div className="w-2 h-10 bg-teal-600 rounded-full"></div>
                    <p className="font-semibold text-slate-700">
                      {subject.name}
                    </p>
                  </div>
                ))}

                {subjects.length === 0 && (
                  <p className={muted}>No subjects added yet.</p>
                )}
              </div>

            </div>

            {/* Upcoming Assignments */}
            <div className={card}>

              <div className="flex justify-between items-center mb-5">
                <div>
                  <h3 className={heading}>Upcoming Assignments</h3>
                  <p className={`${muted} mt-1`}>Your pending academic work</p>
                </div>

                <button
                  onClick={() => setActivePage("Assignments")}
                  className="text-teal-700 text-sm font-bold"
                >
                  View All →
                </button>
              </div>

              {assignments.filter(item => !item.done).slice(0, 4).map((item, index) => (
                <div
                  key={index}
                  className="flex flex-wrap justify-between items-center gap-3 border-b last:border-0 border-slate-100 py-4"
                >
                  <div>
                    <p className="font-semibold text-slate-800">{item.name}</p>
                    <p className={muted}>{item.subject}</p>
                  </div>

                  <span className="text-xs font-semibold bg-teal-50 text-teal-800 px-4 py-2 rounded-lg">
                    {item.date || "No date set"}
                  </span>
                </div>
              ))}

              {pending === 0 && (
                <p className={muted}>All assignments completed.</p>
              )}

            </div>

          </>
        )}

        {/* Subjects */}
        {activePage === "Subjects" && (
          <div className={card}>

            <h3 className={heading}>My Subjects</h3>
            <p className={`${muted} mt-2 mb-6`}>
              Add and manage your semester courses.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <input
                value={newSubject}
                onChange={e => setNewSubject(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addSubject()}
                placeholder="Enter subject name"
                className={input}
              />

              <button onClick={addSubject} className={primaryBtn}>
                + Add Subject
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {subjects.map((subject, index) => (
                <div
                  key={index}
                  className="bg-[#F4F8F7] border border-slate-200 rounded-2xl p-5 hover:shadow-md transition"
                >
                  <div className="w-10 h-1 bg-teal-600 rounded-full mb-5"></div>

                  <h4 className="font-bold text-slate-800">
                    {subject.name}
                  </h4>

                  <p className={`${muted} mt-2`}>Semester course</p>

                  <button
                    onClick={() => deleteSubject(index)}
                    className={`${deleteBtn} mt-5`}
                  >
                    Delete
                  </button>
                </div>
              ))}

              {subjects.length === 0 && (
                <p className={muted}>No subjects added yet.</p>
              )}

            </div>
          </div>
        )}

        {/* Assignments */}
        {activePage === "Assignments" && (
          <div className={card}>

            <h3 className={heading}>Assignment Tracker</h3>
            <p className={`${muted} mt-2 mb-6`}>
              Manage your assignments and deadlines.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-7">

              <input
                value={newAssignment}
                onChange={e => setNewAssignment(e.target.value)}
                placeholder="Assignment name"
                className={input}
              />

              <select
                value={newAssignmentSubject}
                onChange={e => setNewAssignmentSubject(e.target.value)}
                className={input}
              >
                <option value="">Select Subject</option>
                {subjects.map((subject, index) => (
                  <option key={index} value={subject.name}>
                    {subject.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={newDate}
                onChange={e => setNewDate(e.target.value)}
                className={input}
              />

              <button onClick={addAssignment} className={primaryBtn}>
                + Add Assignment
              </button>

            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm">
                Total: {assignments.length}
              </span>

              <span className="bg-teal-50 text-teal-800 px-4 py-2 rounded-lg text-sm">
                Completed: {completed}
              </span>

              <span className="bg-amber-50 text-amber-700 px-4 py-2 rounded-lg text-sm">
                Pending: {pending}
              </span>
            </div>

            {assignments.map((item, index) => (
              <div
                key={index}
                className="flex flex-wrap justify-between items-center gap-3 border border-slate-200 rounded-xl p-4 mb-3 hover:bg-slate-50 transition"
              >
                <div>
                  <h4 className={`font-semibold ${item.done ? "text-slate-400 line-through" : "text-slate-800"}`}>
                    {item.name}
                  </h4>

                  <p className={`${muted} mt-1`}>
                    {item.subject} · {item.date || "No due date"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleAssignment(index)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                      item.done
                        ? "bg-teal-50 text-teal-800"
                        : "bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                    }`}
                  >
                    {item.done ? "Completed" : "Mark Done"}
                  </button>

                  <button
                    onClick={() => deleteAssignment(index)}
                    className={deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {assignments.length === 0 && (
              <p className={muted}>No assignments added yet.</p>
            )}

          </div>
        )}

        {/* Timetable */}
        {activePage === "Timetable" && (
          <div className={card}>

            <h3 className={heading}>Weekly Timetable</h3>
            <p className={`${muted} mt-2 mb-6`}>
              Your weekly class schedule.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {timetable.map((day, index) => (
                <div
                  key={index}
                  className="bg-[#F4F8F7] border border-slate-200 rounded-2xl p-5 hover:shadow-md transition"
                >
                  <p className="text-teal-700 text-sm font-bold tracking-wide">
                    {day[0]}
                  </p>

                  <h4 className="font-bold text-slate-800 mt-5">
                    {day[1]}
                  </h4>

                  <div className="mt-4 inline-block bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600">
                    {day[2]}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Study Goals */}
        {activePage === "Study Goals" && (
          <div className={card}>

            <h3 className={heading}>My Study Goals</h3>
            <p className={`${muted} mt-2 mb-6`}>
              Set and manage your personal study goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <input
                value={newGoal}
                onChange={e => setNewGoal(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addGoal()}
                placeholder="Enter your study goal"
                className={input}
              />

              <button onClick={addGoal} className={primaryBtn}>
                + Add Goal
              </button>
            </div>

            <div className="space-y-3">
              {goals.map((goal, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-[#F4F8F7] border border-slate-200 p-4 rounded-xl"
                >
                  <input
                    type="checkbox"
                    checked={goal.done}
                    onChange={() => toggleGoal(index)}
                    className="w-5 h-5 accent-teal-700"
                  />

                  <span className={`font-medium ${goal.done ? "text-slate-400 line-through" : "text-slate-700"}`}>
                    {goal.name}
                  </span>

                  <button
                    onClick={() => deleteGoal(index)}
                    className={`${deleteBtn} ml-auto`}
                  >
                    Delete
                  </button>
                </div>
              ))}

              {goals.length === 0 && (
                <p className={muted}>No study goals added yet.</p>
              )}
            </div>

          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-slate-400 text-sm mt-10 py-5 border-t border-slate-200">
          MySemester © 2026
          <p className="mt-2">Designed for better academic organization.</p>
        </footer>

      </main>
    </div>
  );
}

export default App;
