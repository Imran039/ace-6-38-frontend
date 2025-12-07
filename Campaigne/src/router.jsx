/**
 * Router - Application routing configuration
 */

import { Routes, Route, Navigate } from "react-router-dom";
import PropTypes from "prop-types";
import { useAuth } from "context/AuthContext";

// Public Pages
import Landing from "pages/Landing";
import PublicCampaignView from "pages/Public/CampaignView";
import ScanPage from "pages/Public/Scan";

// Business Pages
import Login from "pages/Business/Login";
import Register from "pages/Business/Register";
import Dashboard from "pages/Business/Dashboard";
import CampaignsList from "pages/Business/Campaigns/List";
import CampaignNewEdit from "pages/Business/Campaigns/NewEdit";
import CampaignViewPage from "pages/Business/Campaigns/View";

// Protected Route Component
function ProtectedRoute({ children, requireBusiness = false }) {
  const { isAuthenticated, isBusiness, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/business/login" replace />;
  }

  if (requireBusiness && !isBusiness) {
    return <Navigate to="/business/login" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  requireBusiness: PropTypes.bool,
};

function AppRouter() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/campaign/:id" element={<PublicCampaignView />} />
      <Route path="/scan" element={<ScanPage />} />

      {/* Business Auth Routes */}
      <Route path="/business/login" element={<Login />} />
      <Route path="/business/register" element={<Register />} />

      {/* Protected Business Routes */}
      <Route
        path="/business"
        element={
          <ProtectedRoute requireBusiness>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/campaigns"
        element={
          <ProtectedRoute requireBusiness>
            <CampaignsList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/campaigns/new"
        element={
          <ProtectedRoute requireBusiness>
            <CampaignNewEdit />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/campaigns/:id/edit"
        element={
          <ProtectedRoute requireBusiness>
            <CampaignNewEdit />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/campaigns/:id/view"
        element={
          <ProtectedRoute requireBusiness>
            <CampaignViewPage />
          </ProtectedRoute>
        }
      />

      {/* Catch all - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
