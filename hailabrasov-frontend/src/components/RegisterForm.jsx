import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function RegisterForm({
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "turist",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: "error", text: "Parolele nu coincid!" });
      return;
    }

    setLoading(true);
    setMessage(null);

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
    });

    if (authError) {
      setMessage({ type: "error", text: authError.message });
      setLoading(false);
      return;
    }

    if (authData.user) {
      const { error: profileError } = await supabase.from("profiles").insert([
        {
          id: authData.user.id,
          email: formData.email,
          fullName: formData.fullName,
          role: formData.role,
        },
      ]);

      if (profileError) {
        setMessage({
          type: "error",
          text: `Eroare profil: ${profileError.message}`,
        });
        setLoading(false);
      } else {
        navigate("/");
      }
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">
      {message && (
        <div
          className={`p-4 rounded-xl font-bold text-sm ${message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-700"}`}
        >
          {message.text}
        </div>
      )}

      <div>
        <label className="block text-sm font-bold text-[#1A0F08]/70 mb-2">
          Nume Complet
        </label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
          className="w-full border border-[#9A4612]/15 rounded-xl py-3 px-4 bg-white outline-none focus:border-[#9A4612]"
        />
      </div>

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
          Parolă
        </label>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength={6}
          className="w-full border border-[#9A4612]/15 rounded-xl py-3 px-4 bg-white outline-none focus:border-[#9A4612]"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-9.5 text-[#1A0F08]/40 hover:text-[#8B4513] cursor-pointer"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      <div className="relative">
        <label className="block text-sm font-bold text-[#1A0F08]/70 mb-2">
          Confirmă Parola
        </label>
        <input
          type={showConfirmPassword ? "text" : "password"}
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          minLength={6}
          className="w-full border border-[#9A4612]/15 rounded-xl py-3 px-4 bg-white outline-none focus:border-[#9A4612]"
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-4 top-9.5 text-[#1A0F08]/40 hover:text-[#8B4513] cursor-pointer"
        >
          {showConfirmPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      <div>
        <label className="block text-sm font-bold text-[#1A0F08]/70 mb-2">
          Tip Cont
        </label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full appearance-none border border-[#9A4612]/15 rounded-xl py-3 px-4 bg-white outline-none focus:border-[#9A4612] cursor-pointer"
        >
          <option value="turist">Turist (Vreau să descopăr)</option>
          <option value="organizator">
            Organizator (Vreau să adaug evenimente)
          </option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#8B4513] text-white font-bold py-4 rounded-xl mt-6 hover:bg-[#723A0F] transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
      >
        {loading && <Loader2 className="w-5 h-5 animate-spin" />}
        {loading ? "Se creează..." : "Înregistrare"}
      </button>
    </form>
  );
}
