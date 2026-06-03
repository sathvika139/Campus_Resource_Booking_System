import { useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import api from "../../api/axios";

import toast from "react-hot-toast";

const MyBookings = () => {
  const [bookings, setBookings] = useState<any[]>([]);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/bookings/my-bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (id: number) => {
    try {
      const token = localStorage.getItem("token");

      await api.delete(`/bookings/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Booking Cancelled");

      fetchBookings();
    } catch (error: any) {
      console.log(error);

      toast.error(error.response?.data?.message || "Cancellation Failed");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-10">My Bookings</h1>
      {bookings.length === 0 && (
        <div className="bg-white p-10 rounded-xl shadow-md text-center">
          <h2 className="text-2xl font-bold mb-3">No Bookings Found</h2>

          <p className="text-gray-500">
            You have not booked any resources yet.
          </p>
        </div>
      )}

      {bookings.length > 0 && (
        <div className="grid grid-cols-2 gap-6">
          {bookings.map((booking) => (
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

              <p className="mb-2">
                Start: {new Date(booking.startTime).toLocaleString()}
              </p>

              <p className="mb-2">
                End: {new Date(booking.endTime).toLocaleString()}
              </p>

              <p>Priority Score: {booking.priorityScore}</p>
              {booking.status === "PENDING" && (
                <button
                  onClick={() => cancelBooking(booking.id)}
                  className="mt-5 bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </MainLayout>
  );
};

export default MyBookings;
