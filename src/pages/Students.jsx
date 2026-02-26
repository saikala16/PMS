import React, { useState } from "react";

const Students = () => {

  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Dummy Students Data
  const studentsData = [
    {
      id: 1,
      name: "Rahul Sharma",
      dept: "CSE",
      email: "rahul@gmail.com",
      phone: "9876543210",
      cgpa: "8.9",
      skills: "React, Node",
      status: "Placed",
    },
    {
      id: 2,
      name: "Priya Reddy",
      dept: "ECE",
      email: "priya@gmail.com",
      phone: "9123456780",
      cgpa: "9.1",
      skills: "Java, Spring",
      status: "Eligible",
    },
    {
      id: 3,
      name: "Arjun Kumar",
      dept: "IT",
      email: "arjun@gmail.com",
      phone: "9000000000",
      cgpa: "7.5",
      skills: "Python",
      status: "Not Placed",
    },
  ];

  const filteredStudents = studentsData.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: studentsData.length,
    placed: studentsData.filter((s) => s.status === "Placed").length,
    eligible: studentsData.filter((s) => s.status === "Eligible").length,
    notPlaced: studentsData.filter((s) => s.status === "Not Placed").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#020617] text-white p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Students Management</h1>

        <input
          type="text"
          placeholder="Search student..."
          className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">

        <div className="bg-white/10 backdrop-blur-lg p-5 rounded-xl border border-white/20">
          <p>Total Students</p>
          <h2 className="text-2xl font-bold">{stats.total}</h2>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-5 rounded-xl border border-white/20">
          <p>Placed</p>
          <h2 className="text-2xl font-bold text-green-400">{stats.placed}</h2>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-5 rounded-xl border border-white/20">
          <p>Eligible</p>
          <h2 className="text-2xl font-bold text-yellow-400">{stats.eligible}</h2>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-5 rounded-xl border border-white/20">
          <p>Not Placed</p>
          <h2 className="text-2xl font-bold text-red-400">{stats.notPlaced}</h2>
        </div>

      </div>

      {/* Table */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden">

        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Name</th>
              <th>Dept</th>
              <th>Email</th>
              <th>Phone</th>
              <th>CGPA</th>
              <th>Skills</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} className="border-t border-white/10">

                <td className="p-4">{student.name}</td>
                <td>{student.dept}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.cgpa}</td>
                <td>{student.skills}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      student.status === "Placed"
                        ? "bg-green-500/20 text-green-400"
                        : student.status === "Eligible"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {student.status}
                  </span>
                </td>

                <td>
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="bg-purple-600 px-4 py-1 rounded-lg hover:bg-purple-700"
                  >
                    View
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {/* Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center">

          <div className="bg-[#020617] p-6 rounded-xl w-96 border border-white/20">

            <h2 className="text-xl font-bold mb-4">Student Details</h2>

            <p><b>Name:</b> {selectedStudent.name}</p>
            <p><b>Department:</b> {selectedStudent.dept}</p>
            <p><b>Email:</b> {selectedStudent.email}</p>
            <p><b>Phone:</b> {selectedStudent.phone}</p>
            <p><b>CGPA:</b> {selectedStudent.cgpa}</p>
            <p><b>Skills:</b> {selectedStudent.skills}</p>
            <p><b>Status:</b> {selectedStudent.status}</p>

            <button
              onClick={() => setSelectedStudent(null)}
              className="mt-4 bg-purple-600 px-4 py-2 rounded-lg w-full"
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default Students;