import { useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle,
  Grid, MenuItem, Stack, Switch, TextField, Typography
} from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useUsers } from "../../admin/UserContext";

export default function AdminUsersPage() {
  const { users, createUser, updateUser, deleteUser, toggleEnabled } = useUsers();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return users;
    return users.filter(u =>
      [u.id, u.name, u.email, u.role].some(x => String(x).toLowerCase().includes(s))
    );
  }, [q, users]);

  const cols = [
    { field: "id", headerName: "ID", width: 110 },
    { field: "name", headerName: "Nom", width: 180 },
    { field: "email", headerName: "Email", width: 220 },
    { field: "role", headerName: "Rôle", width: 130 },
    {
      field: "enabled",
      headerName: "Actif",
      width: 110,
      renderCell: (p) => (
        <Switch checked={Boolean(p.value)} onChange={() => toggleEnabled(p.row.id)} />
      ),
      sortable: false,
      filterable: false,
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      sortable: false,
      renderCell: (p) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" variant="text" onClick={() => { setEdit(p.row); setOpen(true); }}>
            Modifier
          </Button>
          <Button size="small" color="error" variant="text" onClick={() => deleteUser(p.row.id)}>
            Supprimer
          </Button>
        </Stack>
      ),
    },
  ];

  const [form, setForm] = useState({ name: "", email: "", role: "patient" });

  const openCreate = () => {
    setEdit(null);
    setForm({ name: "", email: "", role: "patient" });
    setOpen(true);
  };

  const submit = () => {
    if (!form.name.trim() || !form.email.trim()) return;

    if (edit?.id) updateUser(edit.id, form);
    else createUser(form);

    setOpen(false);
  };

  return (
    <DashboardLayout>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h4">Gestion des comptes</Typography>
          <Typography variant="body2" color="text.secondary">
            Ajouter / modifier / supprimer, rôles, activer/désactiver.
          </Typography>
        </Box>
        <Button variant="contained" onClick={openCreate}>+ Ajouter utilisateur</Button>
      </Stack>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <TextField
            label="Recherche"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            fullWidth
          />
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
        <DialogTitle>{edit?.id ? "Modifier utilisateur" : "Ajouter utilisateur"}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Nom"
                value={form.name}
                onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Email"
                value={form.email}
                onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                select
                label="Rôle"
                value={form.role}
                onChange={(e) => setForm(f => ({ ...f, role: e.target.value }))}
                fullWidth
              >
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="doctor">Médecin</MenuItem>
                <MenuItem value="secretary">Secrétaire</MenuItem>
                <MenuItem value="patient">Patient</MenuItem>
              </TextField>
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
