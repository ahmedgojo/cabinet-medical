import { useMemo } from "react";
import { Button, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useConsultations } from "../../consult/ConsultationContext";
import { clinic } from "../../data/clinicSettings";
import { generatePrescriptionPdf } from "../../pdf/pdf";

export default function PatientDossierPage() {
  const { consultations } = useConsultations();

  const meEmail = "patient@email.com"; // demo
  const myConsults = useMemo(
    () => consultations.filter((c) => c.patientEmail === meEmail),
    [consultations]
  );

  return (
    <DashboardLayout>
      <Stack mb={2}>
        <Typography variant="h4">Mon Dossier</Typography>
        <Typography variant="body2" color="text.secondary">
          Historique des consultations + téléchargement ordonnance (PDF).
        </Typography>
      </Stack>

      <Grid container spacing={2.5}>
        {myConsults.map((c) => (
          <Grid item xs={12} md={6} lg={4} key={c.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{c.doctorName}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {new Date(c.dateISO).toLocaleString()} • {c.specialty}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Diagnostic: {c.diagnosis || "-"}
                </Typography>

                <Button sx={{ mt: 2 }} variant="contained" onClick={() => generatePrescriptionPdf({ clinic, consult: c })}>
                  Télécharger ordonnance (PDF)
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </DashboardLayout>
  );
}
