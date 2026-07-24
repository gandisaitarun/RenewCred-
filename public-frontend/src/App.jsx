import { Navigate, Route, Routes } from "react-router-dom";
import PageView from "./pages/PageView";

function App() {
  return (
    <div className="min-h-screen bg-[linear-gradient(120deg,_#d9e2ec,_#fdfbf7_45%,_#bcccdc)] p-4 md:p-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6 rounded-2xl bg-[#102a43] p-6 text-white shadow-lg">
          <h1 className="text-3xl font-bold">RenewCred Public Site</h1>
          <p className="mt-2 text-[#d9e2ec]">Open a route like /about to load page content from the CMS backend.</p>
        </header>

        <Routes>
          <Route path="/:slug" element={<PageView />} />
          <Route path="*" element={<Navigate to="/about" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
