import { Box, Button, Card, CardContent, Grid, Stack, TextField, Typography } from "@mui/material";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useSettings } from "../../admin/SettingsContext";

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useSettings();

  const update = (key) => (e) => updateSettings({ [key]: e.target.value });

  const addHoliday = () => {
    const v = prompt("Ajouter jour férié (YYYY-MM-DD):");
    if (!v) return;
    updateSettings({ holidays: Array.from(new Set([...(settings.holidays || []), v])) });
  };

  const removeHoliday = (d) => {
    updateSettings({ holidays: (settings.holidays || []).filter(x => x !== d) });
  };

  return (
    <DashboardLayout>
      <Stack mb={2}>
        <Typography variant="h4">Configuration du cabinet</Typography>
        <Typography variant="body2" color="text.secondary">
          Nom, adresse, téléphone, horaires, durée consultation, jours fériés.
        </Typography>
      </Stack>

      <Card>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField label="Nom du cabinet" value={settings.clinicName} onChange={update("clinicName")} fullWidth />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Téléphone" value={settings.phone} onChange={update("phone")} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Adresse" value={settings.address} onChange={update("address")} fullWidth />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField label="Heure début" value={settings.workHoursStart} onChange={update("workHoursStart")} fullWidth />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField label="Heure fin" value={settings.workHoursEnd} onChange={update("workHoursEnd")} fullWidth />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Durée consultation (min)"
                type="number"
                value={settings.consultationDurationMin}
                onChange={update("consultationDurationMin")}
                fullWidth
              />
            </Grid>

            <Grid item xs={12}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="h6">Jours fériés</Typography>
                <Button variant="contained" onClick={addHoliday}>+ Ajouter</Button>
              </Stack>

              <Box display="flex" gap={1} flexWrap="wrap">
                {(settings.holidays || []).map((d) => (
                  <Button key={d} variant="outlined" color="error" onClick={() => removeHoliday(d)}>
                    {d} ✕
                  </Button>
                ))}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
