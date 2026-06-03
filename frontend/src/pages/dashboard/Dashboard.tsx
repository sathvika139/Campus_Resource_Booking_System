import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../api/axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const Dashboard = () => {
  const [stats, setStats] = useState({
    resources: 0,
    bookings: 0,
    approved: 0,
    pending: 0,
  });

  const darkMode = localStorage.getItem("theme") === "dark";

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      const resourcesResponse = await api.get("/resources");

      const bookingsResponse = await api.get("/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const bookings = bookingsResponse.data.data;

      setStats({
        resources: resourcesResponse.data.data.length,
        bookings: bookings.length,
        approved: bookings.filter((b: any) => b.status === "APPROVED").length,
        pending: bookings.filter((b: any) => b.status === "PENDING").length,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const chartData = [
    {
      name: "Approved",
      value: stats.approved,
    },
    {
      name: "Pending",
      value: stats.pending,
    },
  ];

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-10">Dashboard</h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          className={`p-6 rounded-2xl shadow-lg hover:scale-105 transition ${
            darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          }`}
        >
          <h2 className="text-xl font-semibold">Total Resources</h2>
          <p className="text-4xl font-bold mt-4">{stats.resources}</p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow-lg hover:scale-105 transition ${
            darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          }`}
        >
          <h2 className="text-xl font-semibold">My Bookings</h2>
          <p className="text-4xl font-bold mt-4">{stats.bookings}</p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow-lg hover:scale-105 transition ${
            darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          }`}
        >
          <h2 className="text-xl font-semibold">Approved</h2>
          <p className="text-4xl font-bold mt-4 text-green-500">
            {stats.approved}
          </p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow-lg hover:scale-105 transition ${
            darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          }`}
        >
          <h2 className="text-xl font-semibold">Pending</h2>
          <p className="text-4xl font-bold mt-4 text-yellow-500">
            {stats.pending}
          </p>
        </div>
      </div>

      {/* Pie Chart */}
      <div
        className={`p-10 rounded-xl shadow-md mt-10 ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h2 className="text-2xl font-bold mb-8">Booking Statistics</h2>

        <div className="flex justify-center">
          <PieChart width={500} height={350}>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label
            >
              <Cell fill="#22c55e" />
              <Cell fill="#eab308" />
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
