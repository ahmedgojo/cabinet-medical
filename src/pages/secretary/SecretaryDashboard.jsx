import { Grid, Typography } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";

export default function SecretaryDashboard() {
  return (
    <DashboardLayout>
      <Typography variant="h4" gutterBottom>
        Dashboard Secrétaire
      </Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <StatCard title="RDV" value="32" subtitle="à gérer" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Patients" value="210" subtitle="enregistrés" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Factures" value="7" subtitle="impayées" />
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
