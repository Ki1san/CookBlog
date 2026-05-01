import { Grid, Card, CardMedia, CardContent, Typography, CardActions, Button, Box } from '@mui/material'
import { useState } from 'react'

interface RecipeListProps {
    recipes: any[]
    fetchRecipeDetail: (id: number) => void
}

const RecipeList: React.FC<RecipeListProps> = ({ recipes, fetchRecipeDetail }) => {
    const [selectedId, setSelectedId] = useState<number | null>(null)

    if (recipes.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary">
                    Начните поиск, чтобы увидеть рецепты
                </Typography>
            </Box>
        )
    }

    return (
        <Grid container spacing={3}>
            {recipes.map((recipe) => (
                <Grid size={2} key={recipe.id}>
                    <Card 
                        sx={{ 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column',
                            transition: 'transform 0.3s',
                            '&:hover': {
                                transform: 'translateY(-5px)',
                                boxShadow: 6
                            }
                        }}
                    >
                        <CardMedia
                            component="img"
                            height="200"
                            image={recipe.image}
                            alt={recipe.title}
                        />
                        <CardContent sx={{ flexGrow: 1 }}>
                            <Typography gutterBottom variant="h5" component="h2">
                                {recipe.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {recipe.extendedIngredients?.length || 0} ингредиентов
                            </Typography>
                        </CardContent>
                        <CardActions>
                            <Button 
                                size="small" 
                                color="primary"
                                onClick={() => {
                                    setSelectedId(recipe.id)
                                    fetchRecipeDetail(recipe.id)
                                }}
                                disabled={selectedId === recipe.id}
                            >
                                {selectedId === recipe.id ? 'Загрузка...' : 'Подробнее'}
                            </Button>
                        </CardActions>
                    </Card>
                </Grid>
            ))}
        </Grid>
    )
}

export default RecipeList