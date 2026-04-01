import { FormControl, MenuItem, Select } from "@mui/material";
import { useAuth } from "../auth/AuthContext";

export default function RoleSwitcher() {
  const { user, setRole } = useAuth();

  return (
    <FormControl size="small" sx={{ minWidth: 170 }}>
      <Select value={user.role} onChange={(e) => setRole(e.target.value)}>
        <MenuItem value="admin">Admin</MenuItem>
        <MenuItem value="doctor">Médecin</MenuItem>
        <MenuItem value="secretary">Secrétaire</MenuItem>
        <MenuItem value="patient">Patient</MenuItem>
      </Select>
    </FormControl>
  );
}
