import { Card, CardContent, Typography, Box } from "@mui/material";

export default function StatCard({ title, value, subtitle }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>

        <Box mt={0.5} display="flex" alignItems="baseline" gap={1}>
          <Typography variant="h4">{value}</Typography>
          {subtitle ? (
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          ) : null}
        </Box>
      </CardContent>
    </Card>
  );
}
