import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";
import { useAuth } from "./AuthContext";

export default function LoginPage() {
  const { isAuthenticated, loginByEmail } = useAuth();
  const [email, setEmail] = useState("admin@demo.com");
  const [err, setErr] = useState("");

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = () => {
    setErr("");
    const res = loginByEmail(email.trim());
    if (!res.ok) {
      if (res.error === "EMAIL_NOT_FOUND") setErr("Email introuvable.");
      if (res.error === "ACCOUNT_DISABLED") setErr("Compte désactivé.");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", p: 2 }}>
      <Card sx={{ width: "100%", maxWidth: 520 }}>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h4">Connexion</Typography>

            <TextField
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />

            {err && (
              <Typography color="error" variant="body2">
                {err}
              </Typography>
            )}

            <Button variant="contained" onClick={submit}>
              Se connecter
            </Button>

            <Typography variant="caption" color="text.secondary">
              admin@demo.com / amine@demo.com / sec@demo.com / patient@email.com
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
