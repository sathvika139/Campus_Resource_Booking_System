import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Resources = () => {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [resources, setResources] = useState<any[]>([]);

  const navigate = useNavigate();

  const darkMode = localStorage.getItem("theme") === "dark";

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchResources = async () => {
    try {
      const response = await api.get("/resources");
      setResources(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const token = localStorage.getItem("token");

      await api.delete(`/resources/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Resource Deleted");
      fetchResources();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Delete Failed");
    }
  };

  const handleEdit = async (resource: any) => {
    const name = prompt("Enter new resource name", resource.name);

    if (!name) return;

    try {
      const token = localStorage.getItem("token");

      await api.patch(
        `/resources/${resource.id}`,
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success("Resource Updated");
      fetchResources();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Update Failed");
    }
  };

  const filteredResources = resources
    .filter((resource) =>
      resource.name.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortOrder === "low") return a.capacity - b.capacity;
      if (sortOrder === "high") return b.capacity - a.capacity;
      return 0;
    });

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-8">Resources</h1>

      {/* Search + Sort */}
      <div className="flex flex-wrap gap-4 mb-8">
        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`border p-3 rounded-lg w-96 shadow-sm ${
            darkMode
              ? "bg-gray-800 text-white border-gray-700"
              : "bg-white text-black border-gray-300"
          }`}
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className={`border p-3 rounded-lg shadow-sm ${
            darkMode
              ? "bg-gray-800 text-white border-gray-700"
              : "bg-white text-black border-gray-300"
          }`}
        >
          <option value="">Sort By Capacity</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      {/* Empty State */}
      {filteredResources.length === 0 ? (
        <div
          className={`p-10 rounded-xl shadow-md text-center ${
            darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          }`}
        >
          <h2 className="text-2xl font-bold mb-3">No Resources Found</h2>

          <p className="text-gray-500">No resources available right now.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div
              key={resource.id}
              className={`rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition ${
                darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
              }`}
            >
              <h2 className="text-2xl font-bold mb-4">{resource.name}</h2>

              <p className="mb-2">{resource.description}</p>

              <p className="mb-2">📍 Location: {resource.location}</p>

              <p className="mb-5">👥 Capacity: {resource.capacity}</p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate(`/book-resource/${resource.id}`)}
                  className={`px-4 py-2 rounded-lg text-white ${
                    darkMode
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-black hover:bg-gray-800"
                  }`}
                >
                  Book Now
                </button>

                {user.role === "ADMIN" && (
                  <>
                    <button
                      onClick={() => handleDelete(resource.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>

                    <button
                      onClick={() => handleEdit(resource)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </MainLayout>
  );
};

export default Resources;
