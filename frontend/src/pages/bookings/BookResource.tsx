import { useState } from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import api from "../../api/axios";
import toast from "react-hot-toast";

const BookResource = () => {
  const { id } = useParams();

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!startTime || !endTime) {
      toast.error("Please select start and end time");
      return;
    }

    if (new Date(startTime) >= new Date(endTime)) {
      toast.error("End time must be after start time");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/bookings",
        {
          resourceId: Number(id),
          startTime: new Date(startTime),
          endTime: new Date(endTime),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success("Booking Created Successfully");

      setStartTime("");
      setEndTime("");
    } catch (error: any) {
      console.log(error);

      toast.error(error.response?.data?.message || "Booking Failed");
    } finally {
      setLoading(false);
    }
  };

  const duration =
    startTime && endTime
      ? Math.round(
          (new Date(endTime).getTime() - new Date(startTime).getTime()) /
            (1000 * 60),
        )
      : 0;

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-8">Book Resource</h1>

        <form onSubmit={handleBooking} className="flex flex-col gap-6">
          <div>
            <label className="block mb-2 font-semibold">Start Time</label>

            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="border p-3 rounded-lg w-full"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">End Time</label>

            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="border p-3 rounded-lg w-full"
              required
            />
          </div>

          {startTime && endTime && duration > 0 && (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <p className="font-semibold">Booking Duration</p>

              <p>
                {duration} minutes ({(duration / 60).toFixed(1)} hours)
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-black text-white p-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-500"
          >
            {loading ? "Creating Booking..." : "Create Booking"}
          </button>
        </form>
      </div>
    </MainLayout>
  );
};

export default BookResource;
