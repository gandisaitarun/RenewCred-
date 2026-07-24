function DashboardPage() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <article className="rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm text-[#486581]">Content</p>
        <h2 className="mt-2 text-2xl font-bold text-[#102a43]">Page Management</h2>
      </article>
      <article className="rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm text-[#486581]">Blocks</p>
        <h2 className="mt-2 text-2xl font-bold text-[#102a43]">JSON-Based Editor</h2>
      </article>
      <article className="rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm text-[#486581]">Security</p>
        <h2 className="mt-2 text-2xl font-bold text-[#102a43]">JWT Protected APIs</h2>
      </article>
    </section>
  );
}

export default DashboardPage;
