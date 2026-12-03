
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

  // Subjects
  function addSubject() {
    if (newSubject.trim()) {
      setSubjects([...subjects, { name: newSubject.trim() }]);
      setNewSubject("");
    }
  }

  function deleteSubject(index) {
    setSubjects(subjects.filter((item, i) => i !== index));
  }

  // Assignments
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
    setAssignments(assignments.filter((item, i) => i !== index));
  }

  function toggleAssignment(index) {
    setAssignments(assignments.map((item, i) =>
      i === index ? { ...item, done: !item.done } : item
    ));
  }

  // Study Goals
  function addGoal() {
    if (newGoal.trim()) {
      setGoals([...goals, { name: newGoal.trim(), done: false }]);
      setNewGoal("");
    }
  }

  function deleteGoal(index) {
    setGoals(goals.filter((item, i) => i !== index));
  }

  function toggleGoal(index) {
    setGoals(goals.map((item, i) =>
      i === index ? { ...item, done: !item.done } : item
    ));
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

  // Simple reusable styles
  const card = "bg-white border border-gray-200 rounded-xl p-5";
  const heading = "text-xl font-bold text-gray-800";
  const muted = "text-sm text-gray-500";
  const input = "w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-teal-600";
  const primaryBtn = "bg-teal-700 text-white px-4 py-3 rounded-lg hover:bg-teal-800";
  const deleteBtn = "bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200";

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">

      {/* Sidebar */}
      <aside className="w-full md:w-60 bg-[#102A36] text-white p-5">

        <h1 className="text-2xl font-bold mb-2">
          My<span className="text-teal-400">Semester</span>
        </h1>

        <p className="text-gray-400 text-sm mb-8">
          Your academic workspace
        </p>

        <p className="text-xs text-gray-400 mb-3">MENU</p>

        <div className="flex flex-row md:flex-col gap-2 overflow-x-auto">
          {menu.map(item => (
            <button
              key={item[1]}
              onClick={() => setActivePage(item[1])}
              className={`p-3 rounded-lg text-left whitespace-nowrap ${
                activePage === item[1]
                  ? "bg-teal-700 text-white"
                  : "text-gray-300 hover:bg-gray-700"
              }`}
            >
              {item[0]} {item[1]}
            </button>
          ))}
        </div>

        <div className="hidden md:block mt-16 border-t border-gray-600 pt-5">
          <p className="text-teal-400 font-semibold">STUDY SMART</p>
          <p className="text-gray-400 text-sm mt-2">
            Keep your subjects and assignments organized.
          </p>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <p className="text-sm text-teal-700 font-semibold">
              MY ACADEMIC SPACE
            </p>

            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              {activePage === "Dashboard" ? "Welcome Back!" : activePage}
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Manage your semester and stay on track.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-3 rounded-lg border">
            <div className="bg-teal-100 text-teal-800 rounded-full w-10 h-10 flex items-center justify-center font-bold">
              S
            </div>

            <div>
              <p className="font-semibold text-gray-800">Student</p>
              <p className="text-xs text-gray-500">Academic Account</p>
            </div>
          </div>

        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>

            {/* Welcome Section */}
            <div className="bg-[#102A36] text-white rounded-xl p-7 mb-7">

              <p className="text-teal-300 text-sm font-semibold">
                YOUR ACADEMIC JOURNEY
              </p>

              <h2 className="text-3xl font-bold mt-4">
                Make This Semester Count.
              </h2>

              <p className="text-gray-300 mt-3">
                Organize your courses, assignments and study goals.
              </p>

              <button
                onClick={() => setActivePage("Assignments")}
                className="bg-white text-[#102A36] px-5 py-3 rounded-lg font-semibold mt-5 hover:bg-gray-200"
              >
                Explore Assignments
              </button>

            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">

              {[
                ["Total Subjects", subjects.length],
                ["Assignments", assignments.length],
                ["Pending Tasks", pending],
                ["Completed", completed]
              ].map((item, index) => (
                <div key={index} className={card}>
                  <p className={muted}>{item[0]}</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-3">
                    {item[1]}
                  </h3>
                </div>
              ))}

            </div>

            {/* My Subjects */}
            <div className={`${card} mb-7`}>

              <div className="flex justify-between items-center">
                <div>
                  <h3 className={heading}>My Subjects</h3>
                  <p className={muted}>Your current courses</p>
                </div>

                <button
                  onClick={() => setActivePage("Subjects")}
                  className="text-teal-700 font-semibold"
                >
                  View All →
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mt-5">

                {subjects.slice(0, 4).map((subject, index) => (
                  <div key={index} className="bg-gray-100 p-4 rounded-lg">
                    <p className="font-semibold text-gray-700">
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

              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className={heading}>Upcoming Assignments</h3>
                  <p className={muted}>Your pending work</p>
                </div>

                <button
                  onClick={() => setActivePage("Assignments")}
                  className="text-teal-700 font-semibold"
                >
                  View All →
                </button>
              </div>

              {assignments.filter(item => !item.done).slice(0, 4).map((item, index) => (
                <div key={index} className="flex flex-wrap justify-between gap-3 border-b py-4 last:border-0">
                  <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className={muted}>{item.subject}</p>
                  </div>

                  <span className="text-sm bg-teal-100 text-teal-800 px-3 py-2 rounded-lg">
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

        {/* Subjects Page */}
        {activePage === "Subjects" && (
          <div className={card}>

            <h3 className={heading}>My Subjects</h3>
            <p className={`${muted} mt-2 mb-5`}>
              Add and manage your semester courses.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">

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
                <div key={index} className="bg-gray-100 p-5 rounded-lg">

                  <h4 className="font-bold text-gray-800">
                    {subject.name}
                  </h4>

                  <p className={`${muted} mt-2`}>Semester course</p>

                  <button
                    onClick={() => deleteSubject(index)}
                    className={`${deleteBtn} mt-4`}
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

        {/* Assignments Page */}
        {activePage === "Assignments" && (
          <div className={card}>

            <h3 className={heading}>Assignment Tracker</h3>
            <p className={`${muted} mt-2 mb-5`}>
              Manage your assignments and deadlines.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">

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

              <span className="bg-gray-100 px-4 py-2 rounded-lg text-sm">
                Total: {assignments.length}
              </span>

              <span className="bg-teal-100 text-teal-800 px-4 py-2 rounded-lg text-sm">
                Completed: {completed}
              </span>

              <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg text-sm">
                Pending: {pending}
              </span>

            </div>

            {assignments.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 mb-3 flex flex-wrap justify-between items-center gap-3">

                <div>
                  <h4 className={`font-semibold ${item.done ? "line-through text-gray-400" : "text-gray-800"}`}>
                    {item.name}
                  </h4>

                  <p className={muted}>
                    {item.subject} · {item.date || "No due date"}
                  </p>
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => toggleAssignment(index)}
                    className="bg-teal-100 text-teal-800 px-3 py-2 rounded-lg text-sm"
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

        {/* Timetable Page */}
        {activePage === "Timetable" && (
          <div className={card}>

            <h3 className={heading}>Weekly Timetable</h3>
            <p className={`${muted} mt-2 mb-5`}>
              Your weekly class schedule.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {timetable.map((day, index) => (
                <div key={index} className="bg-gray-100 p-5 rounded-lg">

                  <p className="text-teal-700 font-bold">
                    {day[0]}
                  </p>

                  <h4 className="font-semibold text-gray-800 mt-4">
                    {day[1]}
                  </h4>

                  <p className="text-gray-500 text-sm mt-3">
                    {day[2]}
                  </p>

                </div>
              ))}

            </div>
          </div>
        )}

        {/* Study Goals Page */}
        {activePage === "Study Goals" && (
          <div className={card}>

            <h3 className={heading}>My Study Goals</h3>
            <p className={`${muted} mt-2 mb-5`}>
              Set and manage your study goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">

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
                <div key={index} className="flex items-center gap-3 bg-gray-100 p-4 rounded-lg">

                  <input
                    type="checkbox"
                    checked={goal.done}
                    onChange={() => toggleGoal(index)}
                    className="w-5 h-5 accent-teal-700"
                  />

                  <span className={`font-medium ${goal.done ? "line-through text-gray-400" : "text-gray-700"}`}>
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
        <footer className="text-center text-gray-500 text-sm mt-8 py-5 border-t">
          © 2026 MySemester
        </footer>

      </main>
    </div>
  );
}

export default App;
