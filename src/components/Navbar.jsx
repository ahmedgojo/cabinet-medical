import {
  AppBar,Toolbar,Typography,Box,Button,Avatar,Stack,}
from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

import { useAuth } from "../auth/AuthContext";
import NotificationsBell from "./NotificationsBell";

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const roleLabel = {
    admin: "Admin",
    doctor: "Médecin",
    secretary: "Secrétaire",
    patient: "Patient",
  }[user.role] || user.role;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        backgroundColor: "background.paper",
        color: "text.primary",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* LEFT: Logo + App name */}
        <Stack direction="row" spacing={1.5} alignItems="center">
          <MedicalServicesIcon color="primary" />
          <Typography variant="h6" fontWeight={800}>
            Cabinet Médical
          </Typography>
        </Stack>

        {/* RIGHT: Notifications + User + Logout */}
        <Stack direction="row" spacing={2} alignItems="center">
          {/* 🔔 Notifications */}
          <NotificationsBell />

          {/* 👤 User info */}
          <Stack direction="row" spacing={1} alignItems="center">
            <Avatar sx={{ bgcolor: "primary.main", width: 36, height: 36 }}>
              {user.name?.charAt(0)?.toUpperCase()}
            </Avatar>

            <Box sx={{ lineHeight: 1 }}>
              <Typography variant="body2" fontWeight={700}>
                {user.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {roleLabel}
              </Typography>
            </Box>
          </Stack>

          {/* 🚪 Logout */}
          <Button
            variant="outlined"
            color="error"
            startIcon={<LogoutIcon />}
            onClick={logout}
          >
            Logout
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
