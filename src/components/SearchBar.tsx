import { useState } from 'react'
import { Box, TextField, Button, Paper } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

interface SearchBarProps {
    onSearch: (ingredients: string) => void
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
    const [ingredients, setIngredients] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (ingredients.trim()) {
            onSearch(ingredients)
        }
    }

    return (
        <Paper 
            component="form" 
            onSubmit={handleSubmit}
            sx={{
                display: 'flex',
                alignItems: 'center',
                p: 2,
                mb: 4,
                borderRadius: 2,
                boxShadow: 3
            }}
        >
            <TextField
                fullWidth
                variant="outlined"
                placeholder="Введите ингредиенты через запятую (например: помидоры, сыр, базилик)"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                sx={{ mr: 2 }}
            />
            <Button 
                type="submit" 
                variant="contained" 
                size="large"
                startIcon={<SearchIcon />}
                disabled={!ingredients.trim()}
            >
                Найти
            </Button>
        </Paper>
    )
}

export default SearchBar