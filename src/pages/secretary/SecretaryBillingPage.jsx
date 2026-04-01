import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useInvoices } from "../../billing/InvoiceContext";
import { useConsultations } from "../../consult/ConsultationContext";
import { useNotifications } from "../../notifications/NotificationContext";

export default function SecretaryBillingPage() {
  const { consultations } = useConsultations();
  const { invoices, createInvoice, togglePaid } = useInvoices();
  const { push } = useNotifications();

  // ====== UI state ======
  const [amount, setAmount] = useState(150);
  const [selectedConsultId, setSelectedConsultId] = useState("");

  // Manual mode
  const [manualName, setManualName] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const [manualDesc, setManualDesc] = useState("Consultation");

  const consultationsSorted = useMemo(() => {
    return [...consultations].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  }, [consultations]);

  const canCreateFromConsult = consultationsSorted.length > 0 && selectedConsultId;

  const handleCreateFromConsult = () => {
    const a = Number(amount);
    if (!a || a <= 0) return alert("Montant invalide.");

    const c = consultationsSorted.find((x) => x.id === selectedConsultId);
    if (!c) return alert("Consultation introuvable.");

    createInvoice({
      amount: a,
      consultationId: c.id,
      patientName: c.patientName,
      patientEmail: c.patientEmail,
      doctorName: c.doctorName,
      title: "Facture consultation",
    });

    push({
      title: "Facture créée",
      message: `Facture créée pour ${c.patientName} (${a} DH).`,
      toRole: "patient",
      toEmail: c.patientEmail,
    });

    setAmount(150);
    setSelectedConsultId("");
  };

  const handleCreateManual = () => {
    const a = Number(amount);
    if (!a || a <= 0) return alert("Montant invalide.");
    if (!manualName.trim()) return alert("Nom patient obligatoire.");
    if (!manualEmail.trim()) return alert("Email patient obligatoire.");

    createInvoice({
      amount: a,
      consultationId: null,
      patientName: manualName.trim(),
      patientEmail: manualEmail.trim(),
      doctorName: "",
      title: manualDesc.trim() || "Facture",
    });

    push({
      title: "Facture créée",
      message: `Une facture (${a} DH) a été créée.`,
      toRole: "patient",
      toEmail: manualEmail.trim(),
    });

    setManualName("");
    setManualEmail("");
    setManualDesc("Consultation");
    setAmount(150);
  };

  return (
    <DashboardLayout>
      <Stack spacing={2}>
        <Box>
          <Typography variant="h4" fontWeight={900}>
            Facturation
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Créer facture à partir d’une consultation (ou mode manuel si aucune consultation).
          </Typography>
        </Box>

        {/* CREATE CARD */}
        <Card className="pro-card">
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={4}>
                <TextField
                  label="Montant (DH)"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  fullWidth
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  select
                  label="Consultation"
                  value={selectedConsultId}
                  onChange={(e) => setSelectedConsultId(e.target.value)}
                  fullWidth
                  disabled={consultationsSorted.length === 0}
                  helperText={
                    consultationsSorted.length === 0
                      ? "Aucune consultation trouvée. Utilisez le mode manuel."
                      : "Choisissez une consultation pour générer la facture."
                  }
                >
                  {consultationsSorted.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.patientName} • {c.doctorName} • {new Date(c.createdAt).toLocaleString()}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={2}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleCreateFromConsult}
                  disabled={!canCreateFromConsult}
                >
                  Créer
                </Button>
              </Grid>
            </Grid>

            <Divider sx={{ my: 2 }} />

            {/* MANUAL MODE */}
            <Typography variant="subtitle1" fontWeight={900} sx={{ mb: 1 }}>
              Mode manuel (si pas de consultation)
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Nom patient"
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Email patient"
                  value={manualEmail}
                  onChange={(e) => setManualEmail(e.target.value)}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Description"
                  value={manualDesc}
                  onChange={(e) => setManualDesc(e.target.value)}
                  fullWidth
                />
              </Grid>

              <Grid item xs={12} md={3}>
                <Button variant="outlined" fullWidth onClick={handleCreateManual}>
                  Créer facture manuelle
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* LIST */}
        <Card className="pro-card">
          <CardContent>
            <Typography variant="h6" fontWeight={900} sx={{ mb: 2 }}>
              Historique factures
            </Typography>

            {!invoices.length ? (
              <Typography variant="body2" color="text.secondary">
                Aucune facture pour le moment.
              </Typography>
            ) : (
              <Stack spacing={1}>
                {invoices.map((f) => (
                  <Box
                    key={f.id}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 1.5,
                      borderRadius: 2,
                      border: "1px solid rgba(255,255,255,.10)",
                      background: "rgba(255,255,255,.04)",
                    }}
                  >
                    <Box>
                      <Typography fontWeight={900}>
                        {f.patientName} — {f.amount} DH
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {f.title} • {new Date(f.createdAt).toLocaleString()}{" "}
                        {f.consultationId ? `• ${f.consultationId}` : "• manual"}
                      </Typography>
                    </Box>

                    <Button
                      size="small"
                      variant={f.paid ? "contained" : "outlined"}
                      onClick={() => togglePaid(f.id)}
                    >
                      {f.paid ? "Payée" : "Impayée"}
                    </Button>
                  </Box>
                ))}
              </Stack>
            )}
          </CardContent>
        </Card>
      </Stack>
    </DashboardLayout>
  );
}
