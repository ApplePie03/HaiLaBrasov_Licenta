import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Loader2 } from "lucide-react";
import RouteProtect from "./components/RouteProtect";
import Home from "./pages/Home";

const EventPage = lazy(() => import("./pages/EventPage"));
const LocationPage = lazy(() => import("./pages/LocationPage"));
const AllEventsPage = lazy(() => import("./pages/AllEventsPage"));
const AllLocationsPage = lazy(() => import("./pages/AllLocationsPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const AddEventPage = lazy(() => import("./pages/AddEventPage"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage"));
const MyEventsPage = lazy(() => import("./pages/MyEventsPage"));

function App() {
  return (
    <Router>
      <div className="app">
        <Suspense
          fallback={
            <div className="min-h-screen flex justify-center items-center bg-[#FFFBF4]">
              <Loader2 className="w-10 h-10 animate-spin text-[#8B4513]" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/eveniment/:id" element={<EventPage />} />
            <Route path="/locatie/:id" element={<LocationPage />} />
            <Route path="/locatii" element={<AllLocationsPage />} />
            <Route path="/evenimente" element={<AllEventsPage />} />
            <Route path="/autentificare" element={<AuthPage />} />
            <Route
              path="/adauga-eveniment"
              element={
                <RouteProtect requiredRole={["organizator", "admin"]}>
                  <AddEventPage />
                </RouteProtect>
              }
            />
            <Route
              path="/admin"
              element={
                <RouteProtect requiredRole="admin">
                  <AdminDashboardPage />
                </RouteProtect>
              }
            />
            <Route
              path="/evenimentele-mele"
              element={
                <RouteProtect requiredRole={["organizator", "admin"]}>
                  <MyEventsPage />
                </RouteProtect>
              }
            />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
