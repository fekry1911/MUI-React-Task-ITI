import { Badge, Box, Button, Typography } from "@mui/material";
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeCntext/ThemeProvider";
import MailIcon from "@mui/icons-material/Mail";
import { DataContext } from "../context/DataContext/DataProvider";
import { da } from "date-fns/locale";

export default function ToogleButton() {
  const { toggleTheme, mode } = useContext(ThemeContext);
  const { data } = useContext(DataContext);
  return (
    <Box
      sx={{
        width: "60%",
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Button color="success" variant="contained" onClick={toggleTheme}>
        Toggle To {mode == "light" ? "DARK" : "LIGHT"} Theme
      </Button>
      <Box
        sx={{
          marginY: "30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Typography variant="h2" component="h2">
          Todo AppLication
        </Typography>
        <Badge badgeContent={data.length} color="success">
          <MailIcon color="action" />
        </Badge>
      </Box>
    </Box>
  );
}
