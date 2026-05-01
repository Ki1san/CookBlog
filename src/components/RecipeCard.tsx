import { Dialog, DialogTitle, DialogContent, Typography, Box, Chip, IconButton, Divider } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import type { Ingridient } from "../types/Interfaces"
import {useState} from 'react'

interface RecipeProps {
    recipe: {
        title: string
        image: string
        extendedIngredients: Ingridient[]
        instructions: string
    } | null
}

const RecipeCard: React.FC<RecipeProps> = ({ recipe }) => {
    const [open, setOpen] = useState(true)

    const handleClose = () => {
        setOpen(false)
    }

    if (!recipe) return null

    return (
        <Dialog 
            open={open} 
            onClose={handleClose}
            maxWidth="md"
            fullWidth
            scroll="paper"
        >
            <DialogTitle>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h4" component="h2">
                        {recipe.title}
                    </Typography>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>
            <DialogContent dividers>
                <Box sx={{ mb: 3, textAlign: 'center' }}>
                    <img 
                        src={recipe.image} 
                        alt={recipe.title} 
                        style={{ 
                            maxWidth: '100%', 
                            maxHeight: '400px', 
                            borderRadius: '8px',
                            objectFit: 'cover'
                        }} 
                    />
                </Box>
                
                <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
                    Ингредиенты
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {recipe.extendedIngredients.map((ingridient) => (
                        <Chip 
                            key={ingridient.id} 
                            label={ingridient.title}
                            color="primary"
                            variant="outlined"
                        />
                    ))}
                </Box>
                
                <Typography variant="h5" gutterBottom>
                    Инструкция
                </Typography>
                <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                    {recipe.instructions || 'Инструкция не указана'}
                </Typography>
            </DialogContent>
        </Dialog>
    )
}

export default RecipeCard