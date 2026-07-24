import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BlockRenderer from "../components/BlockRenderer";
import { api } from "../services/api";

function PageView() {
  const { slug = "" } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPage = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await api.get(`/pages/${slug}`);
        setPage(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Page not found");
        setPage(null);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPage();
    }
  }, [slug]);

  if (loading) {
    return <p className="text-[#486581]">Loading page...</p>;
  }

  if (error) {
    return <p className="text-[#d64545]">{error}</p>;
  }

  return (
    <article className="space-y-5 rounded-2xl bg-white p-6 shadow-lg">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-[#486581]">/{page.slug}</h2>
      <BlockRenderer blocks={page.blocks} />
    </article>
  );
}

export default PageView;
