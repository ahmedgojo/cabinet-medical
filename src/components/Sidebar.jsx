import { NavLink } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";

function Item({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      style={{ textDecoration: "none" }}
    >
      <span style={{ display: "grid", placeItems: "center", width: 22 }}>{icon}</span>
      <span style={{ fontWeight: 800 }}>{label}</span>
    </NavLink>
  );
}

export default function Sidebar({ title = "Menu", items = [] }) {
  return (
    <Box className="glass sidebar">
      <Stack spacing={1.5}>
        <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,.65)", fontWeight: 900 }}>
          {title}
        </Typography>

        <Stack spacing={0.8}>
          {items.map((it) => (
            <Item key={it.to} to={it.to} icon={it.icon} label={it.label} />
          ))}
        </Stack>

        <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid rgba(255,255,255,.10)" }}>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,.55)", fontWeight: 700 }}>
            v0.1 • PFE
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
