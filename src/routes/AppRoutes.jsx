import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";


const Login = lazy(() => import("../pages/Auth/Login"));
const ForgotPassword = lazy(() =>
  import("../pages/Auth/ForgotPassword")
);
const ResetPassword = lazy(() =>
  import("../pages/Auth/ResetPassword")
);
const SessionExpired = lazy(() =>
  import("../pages/Auth/SessionExpired")
);

const Dashboard = lazy(() =>
  import("../pages/Dashboard/Dashboard")
);

const Procurement = lazy(() =>
  import("../pages/Procurement/Procurement")
);

const ProcurementDetails = lazy(() =>
  import("../pages/Procurement/ProcurementDetails")
);



const Vendors = lazy(() =>
  import("../pages/Vendors/Vendors")
);

const VendorProfile = lazy(() =>
  import("../pages/Vendors/VendorProfile")
);

const Risk = lazy(() =>
  import("../pages/Risk/Risk")
);

const RiskDetails = lazy(() =>
  import("../pages/Risk/RiskDetails")
);

const Compliance = lazy(() =>
  import("../pages/Compliance/Compliance")
);

const ComplianceDetails = lazy(() =>
  import("../pages/Compliance/ComplianceDetails")
);

const Audit = lazy(() =>
  import("../pages/Audit/Audit")
);

const AuditDetails = lazy(() =>
  import("../pages/Audit/AuditDetails")
);

const Approval = lazy(() =>
  import("../pages/Approval/Approval")
);

const Reports = lazy(() =>
  import("../pages/Reports/Reports")
);

const ReportDetails = lazy(() =>
  import("../pages/Reports/ReportDetails")
);

const Settings = lazy(() =>
  import("../pages/Settings/Settings")
);


const Notifications = lazy(() =>
  import("../pages/Notifications/Notifications")
);

const NotFound = lazy(() =>
  import("../pages/NotFound/NotFound")
);

const NewProcurement = lazy(() =>
  import("../pages/Procurement/NewProcurement")
);

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <h2
            style={{
              textAlign: "center",
              marginTop: 50,
            }}
          >
            Loading...
          </h2>
        }
      >
        <Routes>


          <Route element={<AuthLayout />}>

            <Route
              path="/"
              element={<Login />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />

            <Route
              path="/reset-password"
              element={<ResetPassword />}
            />

            <Route
              path="/session-expired"
              element={<SessionExpired />}
            />

          </Route>


          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >


            <Route
              path="/dashboard"
              element={<Dashboard />}
            />


            <Route
              path="/procurement"
              element={<Procurement />}
            />

            <Route
              path="/procurement/new"
              element={<NewProcurement />}
            />

            <Route
              path="/procurement/:id"
              element={<ProcurementDetails />}
            />
   <Route
    path="/procurement/new"
    element={<NewProcurement />}
/>

            <Route
              path="/vendors"
              element={<Vendors />}
            />

            <Route
              path="/vendors/:id"
              element={<VendorProfile />}
            />


            <Route
              path="/risk"
              element={<Risk />}
            />

            <Route
              path="/risk/:id"
              element={<RiskDetails />}
            />


            <Route
              path="/compliance"
              element={<Compliance />}
            />

            <Route
              path="/compliance/:id"
              element={<ComplianceDetails />}
            />


            <Route
              path="/audit"
              element={<Audit />}
            />

            <Route
              path="/audit/:id"
              element={<AuditDetails />}
            />


            <Route
              path="/approval"
              element={<Approval />}
            />


            <Route
              path="/notifications"
              element={<Notifications />}
            />


            <Route
              path="/reports"
              element={<Reports />}
            />

            <Route
              path="/reports/:id"
              element={<ReportDetails />}
            />


            <Route
              path="/settings"
              element={<Settings />}
            />

          </Route>


          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;