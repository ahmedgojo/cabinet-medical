import { Grid, Typography, Card, CardContent } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <Typography variant="h4" gutterBottom>
        Dashboard Admin
      </Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <StatCard title="Total Médecins" value="5" subtitle="actifs" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Total Patients" value="120" subtitle="inscrits" />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="RDV Aujourd'hui" value="32" subtitle="confirmés" />
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6">Aperçu</Typography>
              <Typography variant="body2" color="text.secondary">
                Ici on mettra les statistiques réelles (RDV par médecin, activité, etc.).
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
