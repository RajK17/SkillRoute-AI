import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import FormField from "../../components/FormField";

export default function AdminSignin() {
  const [mode, setMode] = useState("signin");
  const [form, setForm] = useState({ FirstName: "", LastName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/admin/signup", form);
      if (res.data?.message === "user created successfully") {
        setMode("signin");
      } else {
        setError(res.data?.message || "Signup failed");
      }
    } catch {
      setError("Signup failed. Please try again.");
    }
  }

  async function handleSignin(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/admin/signin", {
        email: form.email,
        password: form.password,
      });
      if (res.data?.token) {
        login(res.data.token, "admin", { email: form.email });
        navigate("/admin");
      } else {
        setError("Invalid credentials");
      }
    } catch {
      setError("Invalid credentials");
    }
  }

  return (
    <div className="mx-auto mt-16 max-w-sm rounded-xl border border-gray-200 p-6">
      <h1 className="mb-4 text-center text-xl font-semibold">Admin — Skillroute</h1>

      <div className="mb-4 flex border-b border-gray-200">
        <button
          className={`flex-1 pb-2 text-sm ${mode === "signin" ? "border-b-2 border-black font-medium" : "text-gray-400"}`}
          onClick={() => setMode("signin")}
        >
          Signin
        </button>
        <button
          className={`flex-1 pb-2 text-sm ${mode === "signup" ? "border-b-2 border-black font-medium" : "text-gray-400"}`}
          onClick={() => setMode("signup")}
        >
          Signup
        </button>
      </div>

      <form onSubmit={mode === "signin" ? handleSignin : handleSignup} className="space-y-3">
        {mode === "signup" && (
          <>
            <FormField label="First name" value={form.FirstName} onChange={update("FirstName")} />
            <FormField label="Last name" value={form.LastName} onChange={update("LastName")} />
          </>
        )}
        <FormField label="Email" type="email" value={form.email} onChange={update("email")} />
        <FormField label="Password" type="password" value={form.password} onChange={update("password")} />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-md bg-black py-2 text-sm font-medium text-white"
        >
          {mode === "signin" ? "Sign in" : "Sign up"}
        </button>
      </form>
    </div>
  );
}
