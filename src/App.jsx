import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import LandingPage from "./pages/Home.jsx";
import AuthFlow from "./pages/Auth.jsx";
import MerchantDashboard from "./pages/Dashboard.jsx";
import VerifiedProfile from "./pages/VerifiedProfile.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<AuthFlow />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  {<MerchantDashboard />}
                </ProtectedRoute>
              }
            />

            {/* The Public Verification Page - Uses 'slug' from the URL */}
            <Route path="/v/:slug" element={<VerifiedProfile />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
