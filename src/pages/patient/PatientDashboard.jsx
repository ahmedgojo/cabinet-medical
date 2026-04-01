import { Grid, Typography } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";

export default function PatientDashboard() {
  return (
    <DashboardLayout>
      <Typography variant="h4" gutterBottom>
        Espace Patient
      </Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <StatCard title="Mes RDV" value="3" subtitle="à venir" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Consultations" value="12" subtitle="historique" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Ordonnances" value="5" subtitle="téléchargeables" />
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
