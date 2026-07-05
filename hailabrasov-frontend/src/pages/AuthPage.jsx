import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import { supabase } from "../lib/supabaseClient";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const checkExistingSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        navigate("/", { replace: true });
      }
    };

    checkExistingSession();
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="relative lg:w-1/2 h-64 lg:h-auto lg:min-h-screen">
        <img
          src="/public/imgs/a01a3c3ae8aa37b7283d-1024x682.jpg"
          alt="Piața Sfatului Brașov"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-[#1A0F08]/90 via-[#8B4513]/50 to-[#1A0F08]/30" />

        <Link
          to="/"
          className="absolute top-4 left-4 lg:top-6 lg:left-6 flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-300 z-20"
        >
          <div className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors duration-300">
            <ArrowLeft className="h-5 w-5" />
          </div>
          <span className="hidden sm:inline font-medium text-sm">Acasă</span>
        </Link>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center w-full px-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4 drop-shadow-2xl tracking-tight">
            Hai<span className="text-[#FFD700]">La</span>Brașov
          </h1>
          <p className="text-white/95 text-base lg:text-2xl drop-shadow-lg font-medium">
            Descoperă magia Transilvaniei
          </p>
        </div>
      </div>

      <div className="flex-1 lg:w-1/2 bg-[#FFFBF4] flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="flex gap-1 p-1 bg-[#8B4513]/10 rounded-2xl mb-8">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === "login"
                  ? "bg-white text-[#8B4513] shadow-md"
                  : "text-[#8B4513]/60 hover:text-[#8B4513]"
              }`}
            >
              Autentificare
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === "register"
                  ? "bg-white text-[#8B4513] shadow-md"
                  : "text-[#8B4513]/60 hover:text-[#8B4513]"
              }`}
            >
              Înregistrare
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#1A0F08] mb-2">
              {activeTab === "login" ? "Bine ai revenit!" : "Creează un cont"}
            </h2>
            <p className="text-[#1A0F08]/60">
              {activeTab === "login"
                ? "Conectează-te pentru a explora Brașovul"
                : "Alătură-te comunității noastre de exploratori"}
            </p>
          </div>

          {activeTab === "login" ? (
            <LoginForm
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              rememberMe={rememberMe}
              setRememberMe={setRememberMe}
            />
          ) : (
            <RegisterForm
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              showConfirmPassword={showConfirmPassword}
              setShowConfirmPassword={setShowConfirmPassword}
            />
          )}

          <p className="mt-8 text-center text-sm text-[#1A0F08]/50">
            {activeTab === "login" ? (
              <>
                Nu ai cont?{" "}
                <button
                  onClick={() => setActiveTab("register")}
                  className="text-[#8B4513] font-semibold hover:underline cursor-pointer"
                >
                  Înregistrează-te
                </button>
              </>
            ) : (
              <>
                Ai deja cont?{" "}
                <button
                  onClick={() => setActiveTab("login")}
                  className="text-[#8B4513] font-semibold hover:underline cursor-pointer"
                >
                  Autentifică-te
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
