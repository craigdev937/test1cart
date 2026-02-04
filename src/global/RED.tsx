import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { ProdAPI } from "./ProdAPI";

export const RED = configureStore({
    reducer: {
        [ProdAPI.reducerPath]: ProdAPI.reducer,
    },
    middleware: (gDM) => gDM().concat(ProdAPI.middleware),
});

setupListeners(RED.dispatch);
export type RootState = ReturnType<typeof RED.getState>;
export type AppDispatch = typeof RED.dispatch;



