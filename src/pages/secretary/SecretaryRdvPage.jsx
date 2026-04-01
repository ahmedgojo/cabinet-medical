import { useMemo, useState } from "react";
import { Box, Button, Card, CardContent, Stack, Typography, TextField } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useRdvs } from "../../rdv/RdvContext";
import RdvTable from "../../rdv/RdvTable";
import RdvDialog from "../../rdv/RdvDialog";

export default function SecretaryRdvPage() {
  const { rdvs, createRdv, updateRdv, deleteRdv, confirm, cancel, markArrived, markDone } = useRdvs();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rdvs;
    return rdvs.filter((r) =>
      [r.id, r.patientName, r.doctorName, r.specialty, r.status].some((x) =>
        String(x).toLowerCase().includes(s)
      )
    );
  }, [q, rdvs]);

  const onCreate = () => {
    setEdit(null);
    setOpen(true);
  };

  const onEdit = (row) => {
    setEdit(row);
    setOpen(true);
  };

  const onSubmit = (payload) => {
    if (edit?.id) updateRdv(edit.id, payload);
    else createRdv(payload);
    setOpen(false);
  };

  return (
    <DashboardLayout>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h4">Rendez-vous</Typography>
          <Typography variant="body2" color="text.secondary">
            Créer / confirmer / annuler / reprogrammer + marquer arrivé.
          </Typography>
        </Box>
        <Button variant="contained" onClick={onCreate}>
          + Nouveau RDV
        </Button>
      </Stack>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <TextField
            value={q}
            onChange={(e) => setQ(e.target.value)}
            label="Recherche (patient, médecin, status, ID...)"
            fullWidth
          />
        </CardContent>
      </Card>

      <RdvTable
        rows={rows}
        role="secretary"
        onConfirm={confirm}
        onCancel={cancel}
        onArrived={markArrived}
        onDone={markDone}
        onEdit={onEdit}
        onDelete={deleteRdv}
      />

      <RdvDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={onSubmit}
        initial={edit}
      />
    </DashboardLayout>
  );
}
