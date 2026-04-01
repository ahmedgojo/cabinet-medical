import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../auth/AuthContext";
import { Box } from "@mui/material";

// Icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import SettingsIcon from "@mui/icons-material/Settings";

export default function DashboardLayout({ children }) {
  const { user } = useAuth();

  const menuByRole = {
    admin: [
      { to: "/admin/stats", label: "Dashboard", icon: <DashboardIcon fontSize="small" /> },
      { to: "/admin/users", label: "Gestion Comptes", icon: <ManageAccountsIcon fontSize="small" /> },
      { to: "/admin/doctors", label: "Médecins", icon: <MedicalInformationIcon fontSize="small" /> },
      { to: "/admin/settings", label: "Configuration Cabinet", icon: <SettingsIcon fontSize="small" /> },
    ],
    doctor: [
      { to: "/doctor/planning", label: "Planning", icon: <DashboardIcon fontSize="small" /> },
      { to: "/doctor/consultations", label: "Consultations", icon: <MedicalInformationIcon fontSize="small" /> },
    ],
    secretary: [
      { to: "/secretary/rdv", label: "RDV", icon: <DashboardIcon fontSize="small" /> },
      { to: "/secretary/billing", label: "Facturation", icon: <ManageAccountsIcon fontSize="small" /> },
    ],
    patient: [
      { to: "/patient/rdv", label: "Mes RDV", icon: <DashboardIcon fontSize="small" /> },
      { to: "/patient/dossier", label: "Mon Dossier", icon: <MedicalInformationIcon fontSize="small" /> },
    ],
  };

  const items = menuByRole[user?.role] || [];

  return (
    <div className="app-noise">
      <Navbar />

      <div className="layout page">
        <Sidebar title="Navigation" items={items} />
        <Box className="main-content">
          {children}
        </Box>
      </div>
    </div>
  );
}
