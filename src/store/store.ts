import { configureStore } from "@reduxjs/toolkit";
import recipeReducer from './ResipeSlice';

export const store = configureStore({
    reducer: {
        recipes: recipeReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
