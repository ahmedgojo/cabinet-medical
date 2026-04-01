import { useMemo } from "react";
import { Typography, Stack } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useRdvs } from "../../rdv/RdvContext";
import { useAuth } from "../../auth/AuthContext";
import RdvTable from "../../rdv/RdvTable";

export default function DoctorPlanningPage() {
  const { rdvs, cancel, markDone } = useRdvs();
  const { user } = useAuth();

  // demo mapping: role doctor = DOC-1 (تبدلها من بعد مع login الحقيقي)
  const myDoctorId = "DOC-1";

  const rows = useMemo(() => rdvs.filter((r) => r.doctorId === myDoctorId), [rdvs]);

  return (
    <DashboardLayout>
      <Stack mb={2}>
        <Typography variant="h4">Planning Médecin</Typography>
        <Typography variant="body2" color="text.secondary">
          {user.name} • RDV personnels • Marquer terminé après consultation.
        </Typography>
      </Stack>

      <RdvTable rows={rows} role="doctor" onCancel={cancel} onDone={markDone} />
    </DashboardLayout>
  );
}
