import { Grid, Typography } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import { useRdvs } from "../../rdv/RdvContext";
import { useConsultations } from "../../consult/ConsultationContext";
import { useInvoices } from "../../billing/InvoiceContext";

export default function AdminStatsPage() {
  const { rdvs } = useRdvs();
  const { consultations } = useConsultations();
  const { invoices } = useInvoices();

  const totalRdv = rdvs.length;
  const today = new Date().toISOString().slice(0, 10);
  const rdvToday = rdvs.filter(r => String(r.start).slice(0, 10) === today).length;
  const done = rdvs.filter(r => r.status === "DONE").length;

  const totalConsult = consultations.length;
  const paid = invoices.filter(i => i.status === "PAID").length;
  const unpaid = invoices.filter(i => i.status !== "PAID").length;

  return (
    <DashboardLayout>
      <Typography variant="h4" gutterBottom>Statistiques</Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}><StatCard title="Total RDV" value={totalRdv} /></Grid>
        <Grid item xs={12} md={4}><StatCard title="RDV aujourd'hui" value={rdvToday} /></Grid>
        <Grid item xs={12} md={4}><StatCard title="RDV Terminés" value={done} /></Grid>

        <Grid item xs={12} md={4}><StatCard title="Consultations" value={totalConsult} /></Grid>
        <Grid item xs={12} md={4}><StatCard title="Factures payées" value={paid} /></Grid>
        <Grid item xs={12} md={4}><StatCard title="Factures impayées" value={unpaid} /></Grid>
      </Grid>
    </DashboardLayout>
  );
}
