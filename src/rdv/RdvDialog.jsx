import React from "react";
import dayjs from "dayjs";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
  MenuItem,
} from "@mui/material";
import { doctors } from "../data/clinic";

export default function RdvDialog({ open, onClose, onSubmit, initial }) {
  const isEdit = Boolean(initial?.id);

  const defaultStart = dayjs().hour(9).minute(0).second(0).format("YYYY-MM-DDTHH:mm");

  const [form, setForm] = React.useState(() => ({
    patientName: initial?.patientName || "",
    patientEmail: initial?.patientEmail || "",
    doctorId: initial?.doctorId || doctors[0].id,
    start: initial?.start ? dayjs(initial.start).format("YYYY-MM-DDTHH:mm") : defaultStart,
    reason: initial?.reason || "",
  }));

  React.useEffect(() => {
    if (!open) return;
    setForm({
      patientName: initial?.patientName || "",
      patientEmail: initial?.patientEmail || "",
      doctorId: initial?.doctorId || doctors[0].id,
      start: initial?.start ? dayjs(initial.start).format("YYYY-MM-DDTHH:mm") : defaultStart,
      reason: initial?.reason || "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initial?.id]);

  const doctor = doctors.find((d) => d.id === form.doctorId);

  const submit = () => {
    if (!form.patientName.trim()) return;
    if (!form.patientEmail.trim()) return;
    onSubmit?.({
      patientName: form.patientName.trim(),
      patientEmail: form.patientEmail.trim(),
      doctorId: form.doctorId,
      doctorName: doctor?.name || "",
      specialty: doctor?.specialty || "",
      start: dayjs(form.start).toISOString(),
      reason: form.reason.trim(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{isEdit ? "Modifier RDV" : "Créer RDV"}</DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Patient (Nom)"
              value={form.patientName}
              onChange={(e) => setForm((f) => ({ ...f, patientName: e.target.value }))}
              fullWidth
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Patient (Email)"
              value={form.patientEmail}
              onChange={(e) => setForm((f) => ({ ...f, patientEmail: e.target.value }))}
              fullWidth
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              label="Médecin"
              value={form.doctorId}
              onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))}
              fullWidth
            >
              {doctors.map((d) => (
                <MenuItem key={d.id} value={d.id}>
                  {d.name} — {d.specialty}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Date & Heure"
              type="datetime-local"
              value={form.start}
              onChange={(e) => setForm((f) => ({ ...f, start: e.target.value }))}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Motif"
              value={form.reason}
              onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
              fullWidth
              multiline
              minRows={2}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button variant="contained" onClick={submit}>
          {isEdit ? "Enregistrer" : "Créer"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
