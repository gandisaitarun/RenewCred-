import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { api } from "../services/api";
import { setCredentials } from "../store/authSlice";

function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { data } = await api.post("/register", { username, email, password });
      dispatch(setCredentials(data));
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_right,_#102a43,_#243b53_40%,_#d9e2ec)] p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-[#102a43]">Admin Registration</h1>
        <p className="mt-2 text-sm text-[#486581]">Create an admin account to access the CMS dashboard.</p>

        <label className="mt-6 block text-sm font-medium text-[#334e68]">Username</label>
        <input
          className="mt-1 w-full rounded-md border border-[#bcccdc] p-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label className="mt-4 block text-sm font-medium text-[#334e68]">Email</label>
        <input
          type="email"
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
          minLength={6}
          required
        />

        {error && <p className="mt-3 text-sm text-[#d64545]">{error}</p>}

        <button disabled={isLoading} className="mt-6 w-full rounded-md bg-[#102a43] p-3 font-semibold text-white" type="submit">
          {isLoading ? "Creating account..." : "Register"}
        </button>

        <p className="mt-4 text-sm text-[#627d98]">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-[#102a43] underline">
            Go to login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
