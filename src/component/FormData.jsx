import { Box, TextField, Button } from "@mui/material";
import React, { useContext } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { DataContext } from "../context/DataContext/DataProvider";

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

  return (
    <Box
      sx={{
        width: "60%",
        display: "flex",
        flexDirection: "column",
        gap: "30px",
      }}
    >
      <TextField
        onChange={(e) => setTitle(e.target.value)}
        id="outlined-basic"
        label="Todo Title*"
        variant="outlined"
        value={title || ""}
      />
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DateTimePicker
          label="Todo Due Data"
          value={value}
          onChange={(newValue) => setValue(newValue)}
          renderInput={(params) => <TextField fullWidth {...params} />}
        />
      </LocalizationProvider>
      <Button
        onClick={() => {
          edit == null ? addToTodo(title, value) : editTodo(edit, title, value);
          // addToTodo(title, value);
          setTitle(null);
          setValue(null);
          setEdit(null);
          console.log(title, value);
        }}
        color="success"
        variant="contained"
      >
        {edit == null ? "Add" : "Updata"} To DO
      </Button>
    </Box>
  );
}
