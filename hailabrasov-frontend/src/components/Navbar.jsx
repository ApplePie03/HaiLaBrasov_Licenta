import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Calendar,
  MapPin,
  User,
  PlusCircle,
  LogOut,
  List,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  const fetchUserRole = async (userId) => {
    if (!userId) {
      setUserRole(null);
      return;
    }
    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    if (data && !error) {
      setUserRole(data.role);
    } else {
      setUserRole(null);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      fetchUserRole(session?.user?.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      fetchUserRole(session?.user?.id);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserRole(null);
    setIsOpen(false);
    navigate("/");
  };

  const isOrganizerOrAdmin = ["organizator", "admin"].includes(userRole);

  return (
    <nav className="w-full bg-white border-b border-gray-100 shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between md:h-20 py-4 md:py-0">
          <div className="flex justify-between items-center w-full md:w-auto">
            <Link
              to="/"
              className="text-2xl md:text-3xl text-amber-900 font-semibold shrink-0"
            >
              Hai<span className="text-amber-600">La</span>Brașov
            </Link>

            <button
              className="block md:hidden p-2 cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="w-7 h-7 text-amber-900" />
              ) : (
                <Menu className="w-7 h-7 text-amber-900" />
              )}
            </button>
          </div>

          {/* MENIU DESKTOP */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6 ml-auto">
            <Link
              to="/evenimente"
              className="flex items-center gap-2 text-amber-900 font-medium hover:text-amber-600 hover:bg-amber-600/10 rounded-lg p-2 px-3 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              <span>Evenimente</span>
            </Link>

            <Link
              to="/locatii"
              className="flex items-center gap-2 text-amber-900 font-medium hover:text-amber-600 hover:bg-amber-600/10 rounded-lg p-2 px-3 transition-colors"
            >
              <MapPin className="w-5 h-5" />
              <span>Locații</span>
            </Link>

            {isOrganizerOrAdmin && (
              <>
                <Link
                  to="/evenimentele-mele"
                  className="flex items-center gap-2 text-amber-900 font-medium hover:text-amber-600 hover:bg-amber-600/10 rounded-lg p-2 px-3 transition-colors"
                >
                  <List className="w-5 h-5" />
                  <span>Evenimentele Mele</span>
                </Link>
                <Link
                  to="/adauga-eveniment"
                  className="flex items-center gap-2 text-amber-900 font-medium hover:text-amber-600 hover:bg-amber-600/10 rounded-lg p-2 px-3 transition-colors"
                >
                  <PlusCircle className="w-5 h-5" />
                  <span>Adaugă Eveniment</span>
                </Link>
              </>
            )}

            {userRole === "admin" && (
              <Link
                to="/admin"
                className="flex items-center gap-2 text-amber-900 font-medium hover:text-amber-600 hover:bg-amber-600/10 rounded-lg p-2 px-3 transition-colors"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Moderare</span>
              </Link>
            )}

            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-50 text-red-600 font-medium hover:bg-red-100 rounded-lg p-2 px-5 transition-colors shadow-xs ml-2 cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
                <span>Ieșire</span>
              </button>
            ) : (
              <Link
                to="/autentificare"
                className="flex items-center gap-2 bg-amber-900 text-white font-medium hover:bg-amber-800 rounded-lg p-2 px-5 transition-colors shadow-xs ml-2"
              >
                <User className="w-5 h-5" />
                <span>Autentificare</span>
              </Link>
            )}
          </div>

          {/* MENIU MOBIL */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-125 opacity-100 mt-4" : "max-h-0 opacity-0 pointer-events-none"}`}
          >
            <div className="flex flex-col gap-2 pb-4">
              <Link
                to="/evenimente"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-amber-900 font-medium p-2 rounded-lg hover:bg-amber-50"
              >
                <Calendar className="w-5 h-5" />
                <span>Evenimente</span>
              </Link>

              <Link
                to="/locatii"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-amber-900 font-medium p-2 rounded-lg hover:bg-amber-50"
              >
                <MapPin className="w-5 h-5" />
                <span>Locații</span>
              </Link>

              {isOrganizerOrAdmin && (
                <>
                  <Link
                    to="/evenimentele-mele"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-amber-900 font-medium p-2 rounded-lg hover:bg-amber-50"
                  >
                    <List className="w-5 h-5" />
                    <span>Evenimentele Mele</span>
                  </Link>
                  <Link
                    to="/adauga-eveniment"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-amber-900 font-medium p-2 rounded-lg hover:bg-amber-50"
                  >
                    <PlusCircle className="w-5 h-5" />
                    <span>Adaugă Eveniment</span>
                  </Link>
                </>
              )}

              {userRole === "admin" && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 text-amber-900 font-medium p-2 rounded-lg hover:bg-amber-50"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Panou Moderare</span>
                </Link>
              )}

              {user ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full gap-3 bg-red-50 text-red-600 font-medium p-2.5 px-3 rounded-lg hover:bg-red-100 transition-colors mt-2 shadow-xs cursor-pointer"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Deconectare</span>
                </button>
              ) : (
                <Link
                  to="/autentificare"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 bg-amber-900 text-white font-medium p-2.5 px-3 rounded-lg hover:bg-amber-800 transition-colors mt-2 shadow-xs"
                >
                  <User className="w-5 h-5" />
                  <span>Autentificare</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
