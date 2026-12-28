import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../components/features/authSlice.js";
import carReducer from "../components/features/carSlice.js";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        cars: carReducer,
    },
});