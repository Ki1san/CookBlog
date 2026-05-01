import axios from "axios";

const API_KEY = "ec428052e9bd47a488b47475fb5acd73"

const newAPI = axios.create({
    baseURL: "https://api.spoonacular.com/recipes",
    timeout: 10000,
    headers:
    {
        "Content-Type": "application/json"
    }
})

export const RecipeAPI = async(id: number) =>
{
    try
    {
        const responce = await newAPI.get(`/${id}/information`, 
        {
            params:
            {
                apiKey: API_KEY
            }
        })

        return responce.data
    }
    catch(error)
    {
        console.error("Error when receiving a prescription: ", error)
        throw error
    }
}

export const RecipeSearch = async(ingredients: string) =>
{
    try
    {
        const responce = await newAPI.get('/findByIngredients', 
        {
            params:
            {
                ingredients,
                apiKey: API_KEY,
            }
        })
        
        return responce.data
    }
    catch(error)
    {
        console.error("Error when receiving a prescription: ", error)
        throw error
    }
}