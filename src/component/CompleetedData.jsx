import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Box, Button } from "@mui/material";
import { DataContext } from "../context/DataContext/DataProvider";
import { useContext } from "react";

export default function CompletedData() {
  const { data, toggleTodo, deleteTodo, setEdit, setTitle, setValue } =
    useContext(DataContext);
  let PendingData = [];
  function getPendingData() {
    PendingData = data.filter((todo) => todo.isisCompleted == false);
  }
  getPendingData();
  return (
    <Box
      sx={{
        width: "60%",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          marginY: "30px",
        }}
      >
        Completed Todos
      </Typography>
      {data.length === 0 ? (
        <Typography variant="body1" sx={{ color: "text.secondary" }}>
          No pending todos
        </Typography>
      ) : (
        data
          .filter((todo) => todo.isCompleted)
          .map((todo) => (
            <Accordion key={todo.id}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography
                  sx={{
                    textDecoration: "line-through",
                  }}
                >
                  {todo.title}
                </Typography>
                <Typography
                  sx={{
                    textDecoration: "line-through",
                  }}
                >
                  {todo.dateTodo.toLocaleString()}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "end",
                    alignItems: "end",
                    gap: "10px",
                  }}
                >
                  <Button
                    onClick={() => toggleTodo(todo.id)}
                    sx={{
                      backgroundColor: "green",
                    }}
                    variant="contained"
                  >
                    UNDO
                  </Button>
                </Box>
              </AccordionDetails>
            </Accordion>
          ))
      )}
    </Box>
  );
}
