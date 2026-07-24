import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BlockEditor from "../components/BlockEditor";
import { api } from "../services/api";

function CreatePagePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = useMemo(() => Boolean(id), [id]);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [blocks, setBlocks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPage = async () => {
      if (!isEdit) {
        return;
      }

      try {
        const { data } = await api.get(`/pages/${id}`);
        setTitle(data.title);
        setSlug(data.slug);
        setBlocks(data.blocks || []);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load page");
      }
    };

    loadPage();
  }, [id, isEdit]);

  const onSave = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const payload = { title, slug, blocks };
      if (isEdit) {
        await api.put(`/pages/${id}`, payload);
      } else {
        await api.post("/pages", payload);
      }

      navigate("/pages");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to save page");
    }
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-[#102a43]">{isEdit ? "Edit Page" : "Create Page"}</h2>
      <form onSubmit={onSave} className="mt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#334e68]">Title</label>
          <input className="mt-1 w-full rounded border border-[#bcccdc] p-3" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#334e68]">Slug</label>
          <input className="mt-1 w-full rounded border border-[#bcccdc] p-3" value={slug} onChange={(e) => setSlug(e.target.value)} required />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#334e68]">Content Blocks</label>
          <BlockEditor blocks={blocks} setBlocks={setBlocks} />
        </div>

        {error && <p className="text-sm text-[#d64545]">{error}</p>}

        <button type="submit" className="rounded bg-[#102a43] px-4 py-2 font-semibold text-white">
          Save
        </button>
      </form>
    </section>
  );
}

export default CreatePagePage;
