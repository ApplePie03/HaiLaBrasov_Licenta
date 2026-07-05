import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginForm({ showPassword, setShowPassword }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    });

    if (authError) {
      setError("Email sau parola incorecte!");
      setLoading(false);
    } else {
      navigate("/");
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      {error && (
        <div className="p-4 rounded-xl font-bold bg-red-100 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-bold text-[#1A0F08]/70 mb-2">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border border-[#9A4612]/15 rounded-xl py-3 px-4 bg-white outline-none focus:border-[#9A4612]"
        />
      </div>

      <div className="relative">
        <label className="block text-sm font-bold text-[#1A0F08]/70 mb-2">
          Parola
        </label>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full border border-[#9A4612]/15 rounded-xl py-3 px-4 bg-white outline-none focus:border-[#9A4612]"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-9.5 text-[#1A0F08]/40 hover:text-[#8B4513] cursor-pointer"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5 mt-1" />
          ) : (
            <Eye className="w-5 h-5 mt-1" />
          )}
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#8B4513] text-white font-bold py-4 rounded-xl mt-6 hover:bg-[#723A0F] transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
      >
        {loading && <Loader2 className="w-5 h-5 animate-spin" />}
        {loading ? "Se verifica..." : "Intra in cont"}
      </button>
    </form>
  );
}
