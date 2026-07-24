import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

function PagesPage() {
  const [pages, setPages] = useState([]);
  const [error, setError] = useState("");

  const loadPages = async () => {
    try {
      const { data } = await api.get("/pages");
      setPages(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to load pages");
    }
  };

  const deletePage = async (id) => {
    try {
      await api.delete(`/pages/${id}`);
      await loadPages();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to delete page");
    }
  };

  useEffect(() => {
    loadPages();
  }, []);

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#102a43]">Pages</h2>
        <Link to="/pages/new" className="rounded bg-[#102a43] px-3 py-2 text-sm font-semibold text-white">
          Create Page
        </Link>
      </div>

      {error && <p className="mb-3 text-sm text-[#d64545]">{error}</p>}

      <div className="space-y-3">
        {pages.map((page) => (
          <div key={page._id} className="flex flex-wrap items-center justify-between rounded border border-[#d9e2ec] p-3">
            <div>
              <p className="font-semibold text-[#102a43]">{page.title}</p>
              <p className="text-sm text-[#486581]">/{page.slug}</p>
            </div>
            <div className="flex gap-2">
              <Link to={`/pages/edit/${page._id}`} className="rounded bg-[#f0b429] px-3 py-1 text-sm font-semibold text-[#102a43]">
                Edit
              </Link>
              <button onClick={() => deletePage(page._id)} className="rounded bg-[#d64545] px-3 py-1 text-sm font-semibold text-white">
                Delete
              </button>
            </div>
          </div>
        ))}

        {pages.length === 0 && <p className="text-sm text-[#486581]">No pages yet.</p>}
      </div>
    </section>
  );
}

export default PagesPage;
