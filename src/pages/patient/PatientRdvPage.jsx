import dayjs from "dayjs";
import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { doctors, timeSlots } from "../../data/clinic";
import { useAuth } from "../../auth/AuthContext";
import { useRdvs } from "../../rdv/RdvContext";
import RdvTable from "../../rdv/RdvTable";
import { useNotifications } from "../../notifications/NotificationContext";

export default function PatientRdvPage() {
  const { user } = useAuth();
  const { rdvs, createRdv, cancel } = useRdvs();
  const { push } = useNotifications();

  const [doctorId, setDoctorId] = useState(doctors[0].id);
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [slot, setSlot] = useState(timeSlots[0]);
  const [reason, setReason] = useState("");

  // patient identity (demo): استعمل email ديال user إذا كاين
  const meEmail = user?.email || "patient@email.com";

  const myRows = useMemo(() => rdvs.filter((r) => r.patientEmail === meEmail), [rdvs, meEmail]);

  // slots taken
  const taken = useMemo(() => {
    const startDay = dayjs(date);
    return new Set(
      rdvs
        .filter((r) => r.doctorId === doctorId)
        .filter((r) => dayjs(r.start).isSame(startDay, "day"))
        .filter((r) => r.status !== "CANCELLED")
        .map((r) => dayjs(r.start).format("HH:mm"))
    );
  }, [rdvs, doctorId, date]);

  const submit = () => {
    const d = doctors.find((x) => x.id === doctorId);
    const [hh, mm] = slot.split(":").map(Number);
    const start = dayjs(date).hour(hh).minute(mm).second(0);

    const payload = {
      patientName: user?.name || "Patient",
      patientEmail: meEmail,
      doctorId,
      doctorName: d?.name || "",
      specialty: d?.specialty || "",
      start: start.toISOString(),
      reason: reason.trim() || "Consultation",
    };

    createRdv(payload);

    // 🔔 notif: patient طلب RDV
    push({
      title: "Demande RDV",
      message: `${payload.patientName} a demandé un RDV avec ${payload.doctorName} (${dayjs(payload.start).format("YYYY-MM-DD HH:mm")}).`,
      toRole: "secretary",
    });
    push({
      title: "Demande RDV",
      message: `Nouveau RDV demandé: ${payload.patientName} (${dayjs(payload.start).format("YYYY-MM-DD HH:mm")}).`,
      toRole: "doctor",
    });

    // feedback patient
    push({
      title: "RDV demandé",
      message: "Votre demande de RDV a été envoyée. En attente de confirmation.",
      toRole: "patient",
      toEmail: meEmail,
    });

    setReason("");
  };

  const onCancel = (id) => {
    const r = rdvs.find((x) => x.id === id);
    cancel(id);

    // 🔔 notif: patient annule
    if (r) {
      push({
        title: "RDV annulé par patient",
        message: `${r.patientName} a annulé le RDV ${id}.`,
        toRole: "secretary",
      });
      push({
        title: "RDV annulé",
        message: `Le patient ${r.patientName} a annulé le RDV ${id}.`,
        toRole: "doctor",
      });
      push({
        title: "RDV annulé",
        message: `Vous avez annulé votre RDV ${id}.`,
        toRole: "patient",
        toEmail: meEmail,
      });
    }
  };

  return (
    <DashboardLayout>
      <Stack mb={2}>
        <Typography variant="h4">Mes Rendez-vous</Typography>
        <Typography variant="body2" color="text.secondary">
          Prendre un RDV (disponibilités) + annuler.
        </Typography>
      </Stack>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                select
                label="Médecin"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                fullWidth
              >
                {doctors.map((d) => (
                  <MenuItem key={d.id} value={d.id}>
                    {d.name} — {d.specialty}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                label="Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField select label="Heure" value={slot} onChange={(e) => setSlot(e.target.value)} fullWidth>
                {timeSlots.map((t) => (
                  <MenuItem key={t} value={t} disabled={taken.has(t)}>
                    {t} {taken.has(t) ? "— Indisponible" : ""}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={2}>
              <Button fullWidth sx={{ height: "100%" }} variant="contained" onClick={submit}>
                Réserver
              </Button>
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Motif"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                fullWidth
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Box>
        <RdvTable rows={myRows} role="patient" onCancel={onCancel} />
      </Box>
    </DashboardLayout>
  );
}
