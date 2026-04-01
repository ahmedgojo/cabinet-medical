import { useMemo, useState } from "react";
import {
  Badge, Button, Dialog, DialogContent, DialogTitle,
  IconButton, List, ListItem, ListItemText, Stack, Typography
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useNotifications } from "../notifications/NotificationContext";
import { useAuth } from "../auth/AuthContext";

export default function NotificationsBell() {
  const { user } = useAuth();
  const { items, markRead, markAllRead } = useNotifications();
  const [open, setOpen] = useState(false);

  const mine = useMemo(() => {
    if (!user) return [];
    return items.filter(n => n.toRole === user.role || n.toEmail === user.email);
  }, [items, user]);

  const unread = mine.filter(n => !n.read).length;

  return (
    <>
      <IconButton onClick={() => setOpen(true)}>
        <Badge badgeContent={unread} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Notifications</DialogTitle>
        <DialogContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="body2" color="text.secondary">
              {unread} non lues
            </Typography>
            <Button size="small" onClick={markAllRead}>Tout marquer lu</Button>
          </Stack>

          <List>
            {mine.slice(0, 20).map(n => (
              <ListItem key={n.id} divider onClick={() => markRead(n.id)} sx={{ cursor: "pointer" }}>
                <ListItemText
                  primary={`${n.read ? "" : "● "} ${n.title}`}
                  secondary={`${n.message} — ${new Date(n.createdAt).toLocaleString()}`}
                />
              </ListItem>
            ))}
            {!mine.length ? (
              <Typography variant="body2" color="text.secondary">Aucune notification.</Typography>
            ) : null}
          </List>
        </DialogContent>
      </Dialog>
    </>
  );
}
