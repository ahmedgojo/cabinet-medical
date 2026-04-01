import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useRdvs } from "../../rdv/RdvContext";
import { useConsultations } from "../../consult/ConsultationContext";
import { clinic } from "../../data/clinicSettings";
import { generatePrescriptionPdf } from "../../pdf/pdf";

export default function DoctorConsultationsPage() {
  const { rdvs, markDone } = useRdvs();
  const { createConsultation } = useConsultations();

  // demo doctor mapping
  const myDoctorId = "DOC-1";
  const myRdvs = useMemo(
    () => rdvs.filter((r) => r.doctorId === myDoctorId),
    [rdvs]
  );

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");

  const [meds, setMeds] = useState([
    { name: "", dose: "", frequency: "", duration: "" },
  ]);

  const canOpen = (r) => r.status === "ARRIVED" || r.status === "CONFIRMED";

  const openConsult = (r) => {
    setSelected(r);
    setDiagnosis("");
    setNotes("");
    setMeds([{ name: "", dose: "", frequency: "", duration: "" }]);
    setOpen(true);
  };

  const addMedRow = () => setMeds((m) => [...m, { name: "", dose: "", frequency: "", duration: "" }]);
  const updateMed = (i, key, val) =>
    setMeds((m) => m.map((row, idx) => (idx === i ? { ...row, [key]: val } : row)));

  const save = (downloadPdf) => {
    if (!selected) return;

    const consult = {
      rdvId: selected.id,
      patientName: selected.patientName,
      patientEmail: selected.patientEmail,
      doctorName: selected.doctorName,
      specialty: selected.specialty,
      dateISO: new Date().toISOString(),
      diagnosis: diagnosis.trim(),
      notes: notes.trim(),
      meds: meds.filter((x) => x.name.trim()),
    };

    createConsultation(consult);
    markDone(selected.id);

    setOpen(false);

    if (downloadPdf) {
      generatePrescriptionPdf({ clinic, consult });
    }
  };

  return (
    <DashboardLayout>
      <Stack mb={2}>
        <Typography variant="h4">Consultations</Typography>
        <Typography variant="body2" color="text.secondary">
          Ouvrir consultation → diagnostic / notes / ordonnance → enregistrer (RDV يصبح DONE).
        </Typography>
      </Stack>

      <Grid container spacing={2.5}>
        {myRdvs.map((r) => (
          <Grid item xs={12} md={6} lg={4} key={r.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{r.patientName}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {r.id} • {new Date(r.start).toLocaleString()} • {r.status}
                </Typography>

                <Box mt={2} display="flex" gap={1}>
                  <Button
                    variant="contained"
                    disabled={!canOpen(r)}
                    onClick={() => openConsult(r)}
                  >
                    Ouvrir consultation
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>Consultation — {selected?.patientName}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Diagnostic"
                fullWidth
                multiline
                minRows={2}
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Notes médicales"
                fullWidth
                multiline
                minRows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle1" fontWeight={800} sx={{ mb: 1 }}>
                Ordonnance (médicaments)
              </Typography>

              {meds.map((m, i) => (
                <Grid container spacing={1.5} key={i} sx={{ mb: 1 }}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      label="Médicament"
                      fullWidth
                      value={m.name}
                      onChange={(e) => updateMed(i, "name", e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <TextField
                      label="Dose"
                      fullWidth
                      value={m.dose}
                      onChange={(e) => updateMed(i, "dose", e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      label="Fréquence"
                      fullWidth
                      value={m.frequency}
                      onChange={(e) => updateMed(i, "frequency", e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      label="Durée"
                      fullWidth
                      value={m.duration}
                      onChange={(e) => updateMed(i, "duration", e.target.value)}
                    />
                  </Grid>
                </Grid>
              ))}

              <Button variant="text" onClick={addMedRow}>
                + Ajouter médicament
              </Button>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Fermer</Button>
          <Button variant="outlined" onClick={() => save(false)}>
            Enregistrer
          </Button>
          <Button variant="contained" onClick={() => save(true)}>
            Enregistrer + PDF
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
