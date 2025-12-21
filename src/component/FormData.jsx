import { Box, TextField, Button, Stack, Typography } from "@mui/material";
import React, { useContext } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { DataContext } from "../context/DataContext/DataProvider";
import AddTaskIcon from '@mui/icons-material/AddTask';
import EditIcon from '@mui/icons-material/Edit';

export default function FormData() {
  const {
    addToTodo,
    value,
    setValue,
    title,
    setTitle,
    edit,
    editTodo,
    setEdit,
  } = useContext(DataContext);

  const handleSubmit = () => {
    if (!title) return; // Prevent empty tasks
    edit == null ? addToTodo(title, value) : editTodo(edit, title, value);
    setTitle(""); // Clear correctly
    setValue(null);
    setEdit(null);
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom color="text.secondary" fontWeight={600}>
        {edit ? "Edit Task" : "New Task"}
      </Typography>

      <Stack spacing={3}>
        <TextField
          onChange={(e) => setTitle(e.target.value)}
          id="task-title"
          label="What needs to be done?"
          variant="outlined"
          value={title || ""}
          fullWidth
          placeholder="e.g., Review PR, Buy Groceries"
        />

        <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
          <Box sx={{ flex: 1 }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                label="Due Date"
                value={value}
                onChange={(newValue) => setValue(newValue)}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </LocalizationProvider>
          </Box>

          <Button
            onClick={handleSubmit}
            color={edit ? "warning" : "primary"}
            variant="contained"
            size="large"
            startIcon={edit ? <EditIcon /> : <AddTaskIcon />}
            sx={{ px: 4, minWidth: '150px' }}
          >
            {edit ? "Update" : "Add Task"}
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
