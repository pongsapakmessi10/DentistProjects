import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showInvite, setShowInvite] = useState(false);
  const [showUserDetail, setShowUserDetail] = useState(false);

  const initialUsers = JSON.parse(localStorage.getItem("patients")) || [
    { id: 1, name: 'User 1', email: 'user1@example.com', role: 'Patient', status: 'Active', admittedDate: '2025-01-12' },
    { id: 2, name: 'User 2', email: 'user2@example.com', role: 'Patient', status: 'Active', admittedDate: '2025-02-03' },
    { id: 3, name: 'User 3', email: 'user3@example.com', role: 'Patient', status: 'Active', admittedDate: '2025-01-25' },
  ];

  const [users, setUsers] = useState(initialUsers);
  const [userDetail, setUserDetail] = useState(users[0] || {});
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Patient", status: "Active", admittedDate: "" });
  const [search, setSearch] = useState("");

  const sidebarClass = `${sidebarOpen ? "w-64" : "w-16"} bg-white shadow-md transition-all duration-300`;

  // sync to localStorage whenever users change
  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(users));
  }, [users]);

  // Handle editing user
  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserDetail(prev => ({ ...prev, [name]: value }));
  };

  const saveUserDetail = () => {
    setUsers(prev => prev.map(u => u.id === userDetail.id ? userDetail : u));
    setShowUserDetail(false);
  };

  // Handle adding new user
  const handleNewUserChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({ ...prev, [name]: value }));
  };

  const addNewUser = () => {
    if (!newUser.name || !newUser.email || !newUser.admittedDate) return alert("กรุณากรอกชื่อ, อีเมล และวันเข้ารับการรักษา");
    setUsers(prev => [...prev, { ...newUser, id: prev.length ? prev[prev.length - 1].id + 1 : 1 }]);
    setNewUser({ name: "", email: "", role: "Patient", status: "Active", admittedDate: "" });
    setShowInvite(false);
  };

  // Filter users by search
  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  // Prepare data for monthly patient chart
  const monthlyData = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const count = users.filter(u => {
      const d = new Date(u.admittedDate);
      return d.getMonth() + 1 === month;
    }).length;
    return { month: `M${month}`, patients: count };
  });

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={sidebarClass}>
        <div className="flex items-center justify-between p-4 border-b">
          <span className="text-xl font-bold">{sidebarOpen ? "Dashboard" : "DB"}</span>
          <button aria-label="Toggle sidebar" className="text-gray-500 hover:text-gray-700" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
        </div>
        <nav className="p-4 space-y-2">
        
            <button className="w-full text-left p-2 rounded hover:bg-gray-200">User</button>
            <Link to={'/medical'}>
                <button className="w-full text-left p-2 rounded hover:bg-gray-200">Medical Record</button>
            </Link>
            
          
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <div className="flex items-center justify-between bg-white shadow p-4">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded p-2 w-1/3"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={() => setShowInvite(true)}>Add Patient</button>
            <div className="w-10 h-10 bg-gray-300 rounded-full" aria-hidden="true" />
          </div>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-gray-500 text-sm">Active Users</h2>
            <p className="text-2xl font-bold mt-2">{users.filter(u => u.status === 'Active').length}</p>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-gray-500 text-sm">Total Users</h2>
            <p className="text-2xl font-bold mt-2">{users.length}</p>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-gray-500 text-sm">Patients</h2>
            <p className="text-2xl font-bold mt-2">{users.filter(u => u.role === 'Patient').length}</p>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-gray-500 text-sm">Pending</h2>
            <p className="text-2xl font-bold mt-2">{users.filter(u => u.status === 'Pending').length}</p>
          </div>
        </div>

        {/* Chart */}
        <div className="p-4 bg-white rounded shadow mb-4">
          <h2 className="text-gray-700 font-semibold mb-2">Patients per Month</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="patients" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Table */}
        <div className="p-4">
          <div className="bg-white rounded shadow overflow-x-auto">
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-left">Email</th>
                  <th className="p-2 text-left">Role</th>
                  <th className="p-2 text-left">Status</th>
                  <th className="p-2 text-left">Admitted Date</th>
                  <th className="p-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(u => (
                  <tr key={u.id} className="border-b hover:bg-gray-50">
                    <td className="p-2">{u.name}</td>
                    <td className="p-2">{u.email}</td>
                    <td className="p-2">{u.role}</td>
                    <td className="p-2">{u.status}</td>
                    <td className="p-2">{u.admittedDate}</td>
                    <td className="p-2 space-x-2">
                      <button className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300" onClick={() => { setUserDetail(u); setShowUserDetail(true); }}>View</button>
                      <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600" onClick={() => setUsers(prev => prev.filter(user => user.id !== u.id))}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded shadow-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Add Patient</h2>
            <input type="text" name="name" placeholder="Name" value={newUser.name} onChange={handleNewUserChange} className="border rounded p-2 w-full mb-2"/>
            <input type="text" name="email" placeholder="Email" value={newUser.email} onChange={handleNewUserChange} className="border rounded p-2 w-full mb-2"/>
            <input type="date" name="admittedDate" value={newUser.admittedDate} onChange={handleNewUserChange} className="border rounded p-2 w-full mb-4"/>
            <div className="flex justify-end space-x-2">
              <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300" onClick={() => setShowInvite(false)}>Cancel</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={addNewUser}>Add</button>
            </div>
          </div>
        </div>
      )}

      {/* User Detail Drawer */}
      {showUserDetail && (
        <div className="fixed inset-0 flex">
          <div className="flex-1" onClick={() => setShowUserDetail(false)} />
          <div className="w-96 bg-white shadow-lg p-6 overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Edit Patient</h2>
            {["name","email","role","status","admittedDate"].map(field => (
              <input key={field} type={field==="admittedDate"?"date":"text"} name={field} value={userDetail[field]} onChange={handleUserChange} className="border rounded p-2 w-full mb-2" />
            ))}
            <div className="flex justify-end space-x-2 mt-2">
              <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300" onClick={() => setShowUserDetail(false)}>Cancel</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={saveUserDetail}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
