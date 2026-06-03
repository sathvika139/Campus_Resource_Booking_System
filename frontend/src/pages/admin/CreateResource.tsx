import { useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import api from "../../api/axios";

import toast from "react-hot-toast";

const CreateResource = () => {
  const [name, setName] = useState("");

  const [description, setDescription] = useState("");

  const [location, setLocation] = useState("");

  const [capacity, setCapacity] = useState("");

  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await api.post(
        "/resources",
        {
          name,
          description,
          location,
          capacity: Number(capacity),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success("Resource Created");

      setName("");
      setDescription("");
      setLocation("");
      setCapacity("");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Creation Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="bg-white p-10 rounded-xl shadow-md max-w-2xl">
        <h1 className="text-3xl font-bold mb-8">Create Resource</h1>

        <form onSubmit={handleCreate} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Resource Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <button
            disabled={loading}
            className="bg-black text-white p-3 rounded-lg disabled:bg-gray-500"
          >
            {loading ? "Creating..." : "Create Resource"}
          </button>
        </form>
      </div>
    </MainLayout>
  );
};

export default CreateResource;
