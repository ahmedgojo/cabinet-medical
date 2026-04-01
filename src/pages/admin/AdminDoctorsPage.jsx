import { useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle,
  Grid, Stack, TextField, Typography
} from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useDoctorsAdmin } from "../../admin/DoctorContext";

export default function AdminDoctorsPage() {
  const { doctors, createDoctor, updateDoctor, deleteDoctor } = useDoctorsAdmin();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return doctors;
    return doctors.filter(d =>
      [d.id, d.name, d.specialty].some(x => String(x).toLowerCase().includes(s))
    );
  }, [q, doctors]);

  const cols = [
    { field: "id", headerName: "ID", width: 120 },
    { field: "name", headerName: "Nom", width: 180 },
    { field: "specialty", headerName: "Spécialité", width: 180 },
    { field: "price", headerName: "Prix (DH)", width: 120 },
    {
      field: "availability",
      headerName: "Disponibilités",
      flex: 1,
      valueGetter: (v, row) => (row.availability || []).join(", "),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 220,
      sortable: false,
      renderCell: (p) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" variant="text" onClick={() => { setEdit(p.row); setOpen(true); }}>
            Modifier
          </Button>
          <Button size="small" color="error" variant="text" onClick={() => deleteDoctor(p.row.id)}>
            Supprimer
          </Button>
        </Stack>
      ),
    },
  ];

  const [form, setForm] = useState({ name: "", specialty: "", price: 0, availability: "Mon,Tue,Wed" });

  const openCreate = () => {
    setEdit(null);
    setForm({ name: "", specialty: "", price: 0, availability: "Mon,Tue,Wed" });
    setOpen(true);
  };

  const submit = () => {
    if (!form.name.trim() || !form.specialty.trim()) return;
    const payload = {
      name: form.name.trim(),
      specialty: form.specialty.trim(),
      price: Number(form.price) || 0,
      availability: form.availability.split(",").map(s => s.trim()).filter(Boolean),
    };

    if (edit?.id) updateDoctor(edit.id, payload);
    else createDoctor(payload);

    setOpen(false);
  };

  return (
    <DashboardLayout>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h4">Gestion des médecins</Typography>
          <Typography variant="body2" color="text.secondary">
            Ajouter / modifier / supprimer, spécialité, prix, disponibilités.
          </Typography>
        </Box>
        <Button variant="contained" onClick={openCreate}>+ Ajouter médecin</Button>
      </Stack>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <TextField label="Recherche" value={q} onChange={(e) => setQ(e.target.value)} fullWidth />
        </CardContent>
      </Card>

      <Box sx={{ height: 560, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={cols}
          getRowId={(r) => r.id}
          pageSizeOptions={[10, 20, 50]}
          initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
          disableRowSelectionOnClick
        />
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{edit?.id ? "Modifier médecin" : "Ajouter médecin"}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField label="Nom" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Spécialité" value={form.specialty} onChange={(e) => setForm(f => ({ ...f, specialty: e.target.value }))} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Prix (DH)" type="number" value={form.price} onChange={(e) => setForm(f => ({ ...f, price: e.target.value }))} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Disponibilités (ex: Mon,Tue,Wed)"
                value={form.availability}
                onChange={(e) => setForm(f => ({ ...f, availability: e.target.value }))}
                fullWidth
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button variant="contained" onClick={submit}>Enregistrer</Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
