import { RecipeAPI } from './api/client'
import SearchBar from './components/SearchBar'
import RecipeList from './components/RecipeList'
import RecipeCard from './components/RecipeCard'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRecipes, setSelectedRecipe } from './store/ResipeSlice'
import type { AppDispatch, RootState } from './store/store'
import { Container, Typography, Box, CircularProgress, Alert } from '@mui/material'

function App() {
    const dispatch = useDispatch<AppDispatch>()
    const { loading, recipes, error, selectedRecipe } = useSelector((state: RootState) => state.recipes)

    const handleSearch = async (ingredients: string) => {
        if (!ingredients.trim()) {
            console.error("Пожалуйста, введите хотя бы один ингредиент для поиска.")               
            return 
        }
        dispatch(fetchRecipes(ingredients))
    }

    const fetchRecipeDetails = async (id: number) => {
        try {
            const recipe = await RecipeAPI(id)
            dispatch(setSelectedRecipe(recipe))
        } catch (error) {
            console.error("Ошибка получения рецепта:", error)
        }
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Typography variant="h2" component="h1" gutterBottom>
                    Поиск рецептов
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                    Найдите рецепты по вашим любимым ингредиентам
                </Typography>
            </Box>
            
            <SearchBar onSearch={handleSearch} />
            
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                    <CircularProgress />
                </Box>
            )}
            
            {error && (
                <Alert severity="error" sx={{ my: 2 }}>
                    {error}
                </Alert>
            )}
            
            <RecipeList recipes={recipes} fetchRecipeDetail={fetchRecipeDetails} />
            
            {selectedRecipe && <RecipeCard recipe={selectedRecipe} />}
        </Container>
    )
}

export default App