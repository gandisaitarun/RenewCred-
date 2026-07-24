import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { setCredentials } from "../store/authSlice";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { data } = await api.post("/login", { email, password });
      dispatch(setCredentials(data));
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_right,_#f0b429,_#fdfbf7_45%,_#d9e2ec)] p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-[#102a43]">Admin Login</h1>
        <p className="mt-2 text-sm text-[#486581]">Sign in to manage CMS pages.</p>

        <label className="mt-6 block text-sm font-medium text-[#334e68]">Email</label>
        <input
          className="mt-1 w-full rounded-md border border-[#bcccdc] p-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="mt-4 block text-sm font-medium text-[#334e68]">Password</label>
        <input
          type="password"
          className="mt-1 w-full rounded-md border border-[#bcccdc] p-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="mt-3 text-sm text-[#d64545]">{error}</p>}

        <button disabled={isLoading} className="mt-6 w-full rounded-md bg-[#102a43] p-3 font-semibold text-white" type="submit">
          {isLoading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-4 text-sm text-[#627d98]">
          New here?{" "}
          <Link to="/register" className="font-semibold text-[#102a43] underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
