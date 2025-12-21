import { useContext } from "react";
import { ThemeContext } from "./context/ThemeCntext/ThemeProvider";
import { DataContext } from "./context/DataContext/DataProvider";
import ToogleButton from "./component/ToogleButton";
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Badge,
  Paper,
  Grid
} from "@mui/material";
import FormData from "./component/FormData";
import CompletedData from "./component/CompleetedData";
import PendingData from "./component/PendingData";
import TaskIcon from '@mui/icons-material/Task';

export default function App() {
  // Use DataContext to get the count for the badge
  // Note: App is wrapped in DataContextProvider in main.jsx
  const { data } = useContext(DataContext);

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", bgcolor: "background.default", overflow: "hidden" }}>
      {/* Navigation Bar */}
      <AppBar position="static" color="primary" elevation={0} sx={{ mb: 4 }}>
        <Toolbar>
          <TaskIcon sx={{ mr: 2 }} />
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: 1 }}>
            MY TASKS
          </Typography>

          <Badge badgeContent={data ? data.length : 0} color="secondary" sx={{ mr: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>TASKS</Typography>
          </Badge>

          <ToogleButton />
        </Toolbar>
      </AppBar>

      {/* Main Content Area */}
      <Container maxWidth="md">
        <Grid container spacing={4} justifyContent="center">

          {/* Input Section */}
          <Grid item xs={12}>
            <Paper
              elevation={0}
              sx={{ p: 4, bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}
            >
              <FormData />
            </Paper>
          </Grid>

          {/* Lists Section */}
          <Grid item xs={12}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <PendingData />
              </Grid>
              <Grid item xs={12} md={6}>
                <CompletedData />
              </Grid>
            </Grid>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
