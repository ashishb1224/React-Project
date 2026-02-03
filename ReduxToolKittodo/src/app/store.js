import {configureStore} from "@reduxjs/toolkit"
import TodoRedurcer from "../features/todo/todoSlice"
export const store = configureStore({
    reducer: TodoRedurcer
})