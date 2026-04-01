import { Grid, Typography } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";

export default function DoctorDashboard() {
  return (
    <DashboardLayout>
      <Typography variant="h4" gutterBottom>
        Dashboard Médecin
      </Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <StatCard title="RDV" value="8" subtitle="planning" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Consultations" value="3" subtitle="terminées" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Patients suivis" value="120" subtitle="total" />
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
