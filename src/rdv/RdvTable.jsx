import dayjs from "dayjs";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Chip, Stack, Button } from "@mui/material";

const statusChip = (status) => {
  const map = {
    PENDING: { label: "En attente", color: "warning" },
    CONFIRMED: { label: "Confirmé", color: "success" },
    ARRIVED: { label: "Arrivé", color: "primary" },
    DONE: { label: "Terminé", color: "success" },
    CANCELLED: { label: "Annulé", color: "error" },
  };
  const s = map[status] || { label: status, color: "default" };
  return <Chip size="small" label={s.label} color={s.color} />;
};

export default function RdvTable({
  rows,
  role,
  onConfirm,
  onCancel,
  onArrived,
  onDone,
  onEdit,
  onDelete,
}) {
  const columns = [
    { field: "id", headerName: "ID", width: 110 },
    {
      field: "start",
      headerName: "Date/Heure",
      width: 180,
      valueGetter: (v, row) => dayjs(row.start).format("YYYY-MM-DD HH:mm"),
    },
    { field: "doctorName", headerName: "Médecin", width: 160 },
    { field: "specialty", headerName: "Spécialité", width: 160 },
    { field: "patientName", headerName: "Patient", width: 160 },
    {
      field: "status",
      headerName: "Statut",
      width: 140,
      renderCell: (p) => statusChip(p.value),
      sortable: false,
      filterable: false,
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      sortable: false,
      filterable: false,
      renderCell: (p) => {
        const r = p.row;
        const isSecretary = role === "secretary";
        const isDoctor = role === "doctor";
        const isPatient = role === "patient";
        const isAdmin = role === "admin";

        return (
          <Stack direction="row" spacing={1}>
            {(isSecretary || isAdmin) && r.status === "PENDING" && (
              <Button size="small" variant="contained" onClick={() => onConfirm?.(r.id)}>
                Confirmer
              </Button>
            )}

            {(isSecretary || isAdmin) && r.status === "CONFIRMED" && (
              <Button size="small" variant="outlined" onClick={() => onArrived?.(r.id)}>
                Arrivé
              </Button>
            )}

            {(isDoctor || isSecretary || isAdmin) && r.status === "ARRIVED" && (
              <Button size="small" variant="contained" onClick={() => onDone?.(r.id)}>
                Terminer
              </Button>
            )}

            {(isPatient || isSecretary || isAdmin) && r.status !== "DONE" && r.status !== "CANCELLED" && (
              <Button size="small" color="error" variant="text" onClick={() => onCancel?.(r.id)}>
                Annuler
              </Button>
            )}

            {(isSecretary || isAdmin) && (
              <>
                <Button size="small" variant="text" onClick={() => onEdit?.(r)}>
                  Modifier
                </Button>
                <Button size="small" color="error" variant="text" onClick={() => onDelete?.(r.id)}>
                  Supprimer
                </Button>
              </>
            )}
          </Stack>
        );
      },
    },
  ];

  return (
    <Box sx={{ height: 520, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(r) => r.id}
        pageSizeOptions={[10, 20, 50]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0 } },
        }}
        disableRowSelectionOnClick
      />
    </Box>
  );
}
