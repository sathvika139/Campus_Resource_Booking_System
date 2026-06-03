import { useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import api from "../../api/axios";

import toast from "react-hot-toast";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<any[]>([]);

  const [filter, setFilter] = useState("ALL");

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateBookingStatus = async (id: number, status: string) => {
    try {
      const token = localStorage.getItem("token");

      await api.patch(
        `/bookings/${id}/status`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success(`Booking ${status}`);

      fetchBookings();
    } catch (error: any) {
      console.log(error);

      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const token = localStorage.getItem("token");

      await api.delete(`/bookings/admin/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Booking Deleted");

      fetchBookings();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-10">Admin Dashboard</h1>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border p-3 rounded-lg mb-8"
      >
        <option value="ALL">All Bookings</option>

        <option value="PENDING">Pending</option>

        <option value="APPROVED">Approved</option>

        <option value="REJECTED">Rejected</option>
      </select>

      <div className="grid grid-cols-2 gap-6">
        {bookings
          .filter((booking) => {
            if (filter === "ALL") return true;

            return booking.status === filter;
          })
          .map((booking) => (
            <div key={booking.id} className="bg-white p-5 rounded-xl shadow-md">
              <h2 className="text-2xl font-bold mb-3">
                {booking.resource.name}
              </h2>

              <p
                className={`mb-2 font-semibold ${
                  booking.status === "APPROVED"
                    ? "text-green-500"
                    : booking.status === "REJECTED"
                      ? "text-red-500"
                      : "text-yellow-500"
                }`}
              >
                Status: {booking.status}
              </p>

              <p className="mb-2">Name: {booking.user.name}</p>

              <p className="mb-2">Email: {booking.user.email}</p>

              <p className="mb-2">Role: {booking.user.role}</p>

              <p className="mb-5">Priority: {booking.priorityScore}</p>

              <div className="flex gap-3">
                <button
                  onClick={() => updateBookingStatus(booking.id, "APPROVED")}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateBookingStatus(booking.id, "REJECTED")}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Reject
                </button>

                {booking.status === "REJECTED" && (
                  <button
                    onClick={() => handleDelete(booking.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg mt-3"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </MainLayout>
  );
};

export default AdminDashboard;
