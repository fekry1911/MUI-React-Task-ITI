import { useContext } from "react";
import { ThemeContext } from "./context/ThemeCntext/ThemeProvider";
import ToogleButton from "./component/ToogleButton";
import { Box } from "@mui/material";
import FormData from "./component/FormData";
import DisabledAccordion from "./component/PendingData";
import CompletedData from "./component/CompleetedData";
import PendingData from "./component/PendingData";

export default function App() {
  const { mode } = useContext(ThemeContext);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100vh",
        padding: "30px",
        alignItems: "center",
      }}
    >
      <ToogleButton />
      <FormData />
      <PendingData />
      <CompletedData />
    </Box>
  );
}
