import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { RecipeSearch } from '../api/client'; 

interface RecipeState {
    loading: boolean;
    recipes: any[];
    selectedRecipe: any | null;
    error: string | null;
}

const initialState: RecipeState = {
    loading: false,
    recipes: [],
    selectedRecipe: null,
    error: null,
};

export const fetchRecipes = createAsyncThunk(
    'recipes/fetchRecipes',
    async (ingredients: string) => {
        const response = await RecipeSearch(ingredients);
        return response;
    }
);

const recipeSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {
        setSelectedRecipe: (state, action) => {
            state.selectedRecipe = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchRecipes.fulfilled, (state, action) => {
                state.loading = false;
                state.recipes = action.payload;
            })
            .addCase(fetchRecipes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Ошибка получения данных';
            });
    },
});

export const { setSelectedRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;