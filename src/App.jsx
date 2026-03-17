import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import ToastNotification from "./components/ToastNotification";
import AdminLayout from "./components/layouts/AdminLayout";
import ElderLayout from "./components/layouts/ElderLayout";
import YouthLayout from "./components/layouts/YouthLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ElderDashboard from "./pages/elder/Dashboard";
import BookService from "./pages/elder/BookService";
import FindHelpers from "./pages/elder/FindHelpers";
import MyBookings from "./pages/elder/MyBookings";
import SOSPage from "./pages/elder/SOSPage";
import ElderProfile from "./pages/elder/Profile";
import HelperProfilePage from "./pages/HelperProfilePage";
import AvailableRequests from "./pages/youth/AvailableRequests";
import YouthDashboard from "./pages/youth/Dashboard";
import MyJobs from "./pages/youth/MyJobs";
import YouthProfile from "./pages/youth/Profile";

function App() {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="min-h-screen"
        >
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/helper-profile" element={<HelperProfilePage />} />

            <Route element={<ProtectedRoute allowedRoles={["elder"]} />}>
              <Route element={<ElderLayout />}>
                <Route path="/elder/dashboard" element={<ElderDashboard />} />
                <Route path="/elder/book-service" element={<BookService />} />
                <Route path="/elder/find-helpers" element={<FindHelpers />} />
                <Route path="/elder/bookings" element={<MyBookings />} />
                <Route path="/elder/sos" element={<SOSPage />} />
                <Route path="/elder/profile" element={<ElderProfile />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["youth"]} />}>
              <Route element={<YouthLayout />}>
                <Route path="/youth/dashboard" element={<YouthDashboard />} />
                <Route path="/youth/requests" element={<AvailableRequests />} />
                <Route path="/youth/jobs" element={<MyJobs />} />
                <Route path="/youth/profile" element={<YouthProfile />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<ManageUsers />} />
              </Route>
            </Route>
          </Routes>
        </motion.div>
      </AnimatePresence>
      <ToastNotification />
    </>
  );
}

export default App;
