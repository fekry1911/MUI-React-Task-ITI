import React, { createContext, useState } from "react";

export const DataContext = createContext();

export default function DataContextProvider({ children }) {
  const [data, setData] = useState([]);
  const [value, setValue] = React.useState(null);
  const [title, setTitle] = React.useState(null);
  const [edit, setEdit] = useState(null);

  function addToTodo(title, date) {
    const todoData = {
      id: Date.now(),
      title,
      dateTodo: date,
      isCompleted: false,
      pending: true,
    };
    setData((prev) => [...prev, todoData]);
  }

  function deleteTodo(id) {
    setData((prev) => prev.filter((todo) => todo.id !== id));
  }

  function toggleTodo(id) {
    console.log(id);

    setData((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  }
  function editTodo(id, newTitle, newDate) {
    setData((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle, dateTodo: newDate } : todo
      )
    );
  }

  return (
    <DataContext.Provider
      value={{
        data,
        addToTodo,
        toggleTodo,
        deleteTodo,
        value,
        setValue,
        title,
        setTitle,
        editTodo,
        edit,
        setEdit,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
