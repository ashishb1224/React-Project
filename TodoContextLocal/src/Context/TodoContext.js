import { createContext, useContext } from "react";

export const TodoContext = createContext({
  Todo: [
    {
      id: 1,
      todo: "Todo msg",
      Completed: false,
    },
  ],
  addTodo: () => {},
  updateTodo: () => {},
  deleteTodo: () => {},
  toggleComplete: () => {},
});

export const useTodo = () => {
  return useContext(TodoContext);
};

export const TodoProvider = TodoContext.Provider;
