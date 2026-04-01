import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const { isAuthenticated, loginByEmail } = useAuth();
  const [email, setEmail] = useState("admin@demo.com");
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleLogin = () => {
    setError("");
    const res = loginByEmail(email.trim());
    if (!res.ok) {
      if (res.error === "EMAIL_NOT_FOUND") setError("Email introuvable.");
      if (res.error === "ACCOUNT_DISABLED") setError("Compte désactivé.");
    }
  };

  // Unsplash: clinic reception search page (free photos)
  const photoUrl =
    "https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?auto=format&fit=crop&w=1400&q=80";

  return (
    <>
      <div className="bg-glow" />
      <div className="login-wrap app-noise">
        <div className="login-shell">
          {/* LEFT photo */}
          <div className="login-photo" style={{ backgroundImage: `url(${photoUrl})` }}>
            <div className="login-photo-content">
              <span className="login-kicker">Cabinet médical • Gestion complète</span>
              <h1 className="login-photo-title">Bienvenue</h1>
              <p className="login-photo-sub">
simplifier l’organisation quotidienne et améliorer l’efficacité des services médicaux. Elle permet de centraliser les informations essentielles, d’optimiser la gestion des rendez-vous et d’assurer un suivi clair des consultations, tout en garantissant une gestion administrative sécurisée. Grâce à une interface professionnelle et intuitive, cette application contribue à un gain de temps, à la réduction des erreurs et à l’amélioration de la qualité des services au sein du cabinet.              </p>

              
            </div>
          </div>

          {/* RIGHT form */}
          <div className="login-form">
            <div className="login-card">
              <Stack spacing={2}>
                <Typography variant="h4" fontWeight={900}>
                  Connexion
                </Typography>


                <TextField
                  label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                />

                {error ? (
                  <Typography color="error" variant="body2">
                    {error}
                  </Typography>
                ) : null}

                <Button variant="contained" onClick={handleLogin} fullWidth>
                  Se connecter
                </Button>

                <Typography variant="caption" color="text.secondary">
                  admin@demo.com / amine@demo.com / sec@demo.com / patient@email.com
                </Typography>
              </Stack>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
