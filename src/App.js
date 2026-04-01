// src/App.js
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* =======================
   PROVIDERS
======================= */
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { RdvProvider } from "./rdv/RdvContext";
import { ConsultationProvider } from "./consult/ConsultationContext";
import { InvoiceProvider } from "./billing/InvoiceContext";

import { UserProvider } from "./admin/UserContext";
import { DoctorProvider } from "./admin/DoctorContext";
import { SettingsProvider } from "./admin/SettingsContext";

import { NotificationProvider } from "./notifications/NotificationContext";

/* =======================
   AUTH PAGES
======================= */
import LoginPage from "./pages/LoginPage";



/* =======================
   DASHBOARDS
======================= */
import AdminDashboard from "./pages/admin/AdminDashboard";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import SecretaryDashboard from "./pages/secretary/SecretaryDashboard";
import PatientDashboard from "./pages/patient/PatientDashboard";

/* =======================
   RDV
======================= */
import DoctorPlanningPage from "./pages/doctor/DoctorPlanningPage";
import SecretaryRdvPage from "./pages/secretary/SecretaryRdvPage";
import PatientRdvPage from "./pages/patient/PatientRdvPage";

/* =======================
   CONSULTATION / BILLING / DOSSIER
======================= */
import DoctorConsultationsPage from "./pages/doctor/DoctorConsultationsPage";
import SecretaryBillingPage from "./pages/secretary/SecretaryBillingPage";
import PatientDossierPage from "./pages/patient/PatientDossierPage";

/* =======================
   ADMIN MODULES
======================= */
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminDoctorsPage from "./pages/admin/AdminDoctorsPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import AdminStatsPage from "./pages/admin/AdminStatsPage";

/* =======================
   HELPERS / GUARDS
======================= */

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function RequireRole({ allow, children }) {
  const { user } = useAuth();
  if (!user || !allow.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function HomeRedirect() {
  const { user } = useAuth();

  if (user.role === "admin") return <Navigate to="/admin/stats" replace />;
  if (user.role === "doctor") return <Navigate to="/doctor/planning" replace />;
  if (user.role === "secretary") return <Navigate to="/secretary/rdv" replace />;
  return <Navigate to="/patient/rdv" replace />;
}

/* =======================
   APP
======================= */

export default function App() {
  return (
    <AuthProvider>
      <RdvProvider>
        <ConsultationProvider>
          <InvoiceProvider>
            <UserProvider>
              <DoctorProvider>
                <SettingsProvider>
                  <NotificationProvider>
                    <BrowserRouter>
                      <Routes>
                        {/* AUTH */}
                        <Route path="/login" element={<LoginPage />} />

                        {/* HOME (requires auth) */}
                        <Route
                          path="/"
                          element={
                            <RequireAuth>
                              <HomeRedirect />
                            </RequireAuth>
                          }
                        />

                        {/* ================= ADMIN ================= */}
                        <Route
                          path="/admin"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["admin"]}>
                                <AdminDashboard />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/admin/stats"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["admin"]}>
                                <AdminStatsPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/admin/users"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["admin"]}>
                                <AdminUsersPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/admin/doctors"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["admin"]}>
                                <AdminDoctorsPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/admin/settings"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["admin"]}>
                                <AdminSettingsPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />

                        {/* ================= DOCTOR ================= */}
                        <Route
                          path="/doctor"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["doctor"]}>
                                <DoctorDashboard />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/doctor/planning"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["doctor"]}>
                                <DoctorPlanningPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/doctor/consultations"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["doctor"]}>
                                <DoctorConsultationsPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />

                        {/* ================= SECRETARY ================= */}
                        <Route
                          path="/secretary"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["secretary"]}>
                                <SecretaryDashboard />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/secretary/rdv"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["secretary"]}>
                                <SecretaryRdvPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/secretary/billing"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["secretary"]}>
                                <SecretaryBillingPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />

                        {/* ================= PATIENT ================= */}
                        <Route
                          path="/patient"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["patient"]}>
                                <PatientDashboard />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/patient/rdv"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["patient"]}>
                                <PatientRdvPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />
                        <Route
                          path="/patient/dossier"
                          element={
                            <RequireAuth>
                              <RequireRole allow={["patient"]}>
                                <PatientDossierPage />
                              </RequireRole>
                            </RequireAuth>
                          }
                        />

                        {/* FALLBACK */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </BrowserRouter>
                  </NotificationProvider>
                </SettingsProvider>
              </DoctorProvider>
            </UserProvider>
          </InvoiceProvider>
        </ConsultationProvider>
      </RdvProvider>
    </AuthProvider>
  );
}
