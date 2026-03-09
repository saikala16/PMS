import React, { useState } from "react";

const Students = () => {

  const [students, setStudents] = useState([
    { id: 1, name: "Sai", email: "sai@gmail.com", branch: "MCA", cgpa: 8.2, status: "Placed" }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    branch: "",
    cgpa: "",
    status: "Not Placed"
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterBranch, setFilterBranch] = useState("");

  // Handle Input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or Update Student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setStudents(
        students.map((stu) =>
          stu.id === editId ? { ...stu, ...formData } : stu
        )
      );
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...formData,
      };
      setStudents([...students, newStudent]);
    }

    setFormData({
      name: "",
      email: "",
      branch: "",
      cgpa: "",
      status: "Not Placed"
    });
  };

  // Delete
  const handleDelete = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  // Edit
  const handleEdit = (student) => {
    setFormData(student);
    setEditId(student.id);
  };

  // Filtered Data
  const filteredStudents = students.filter((stu) =>
    stu.name.toLowerCase().includes(search.toLowerCase()) &&
    (filterBranch ? stu.branch === filterBranch : true)
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">🎓 Students Management</h1>

      {/* Add Student Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6 grid grid-cols-2 gap-4">

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="branch"
          value={formData.branch}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Branch</option>
          <option>MCA</option>
          <option>CSE</option>
          <option>ECE</option>
          <option>MBA</option>
        </select>

        <input
          type="number"
          name="cgpa"
          placeholder="CGPA"
          value={formData.cgpa}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Placed</option>
          <option>Not Placed</option>
        </select>

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {editId ? "Update Student" : "Add Student"}
        </button>

      </form>

      {/* Search + Filter */}
      <div className="flex gap-4 mb-4">

        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-1/2"
        />

        <select
          value={filterBranch}
          onChange={(e) => setFilterBranch(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Branches</option>
          <option>MCA</option>
          <option>CSE</option>
          <option>ECE</option>
          <option>MBA</option>
        </select>

      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Branch</th>
              <th className="p-3">CGPA</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((stu) => (
              <tr key={stu.id} className="border-t">

                <td className="p-3">{stu.name}</td>
                <td className="p-3">{stu.email}</td>
                <td className="p-3">{stu.branch}</td>
                <td className="p-3">{stu.cgpa}</td>

                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-white text-sm ${
                    stu.status === "Placed" ? "bg-green-500" : "bg-red-500"
                  }`}>
                    {stu.status}
                  </span>
                </td>

                <td className="p-3 space-x-2">
                  <button
                    onClick={() => handleEdit(stu)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(stu.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Students;