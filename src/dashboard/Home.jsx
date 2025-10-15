import React, { useState } from 'react'
import Layout from './Layout'
import IngredientForm from './_components/IngredientForm'
import IngredientResult from './_components/IngredientResult'
import { generateBreakfast } from '../api/api-recipe'

function Home() {
    const [ingredients, setIngredients] = useState([])
    const [recipe, setRecipe] = useState(null)
    const [loading, setLoading] = useState(false)

    const generateRecipe = async () => {
        if (ingredients.length === 0) return alert("Please select ingredients first!")
        setLoading(true)
        try {
            const data = await generateBreakfast(ingredients)
            // Extract JSON from the markdown response
            const jsonMatch = data.recipe.match(/```json\n([\s\S]*?)\n```/);

            if (jsonMatch && jsonMatch[1]) {
                const recipeJson = JSON.parse(jsonMatch[1]);
                setRecipe(recipeJson);
            } else {
                // Fallback: try to find any JSON in the response
                const jsonStart = data.recipe.indexOf('{');
                const jsonEnd = data.recipe.lastIndexOf('}') + 1;
                if (jsonStart !== -1 && jsonEnd !== -1) {
                    const jsonString = data.recipe.substring(jsonStart, jsonEnd);
                    const recipeJson = JSON.parse(jsonString);
                    setRecipe(recipeJson);
                } else {
                    throw new Error('No JSON found in response');
                }
            }
        } catch (err) {
            console.error(err)
            alert("Failed to generate recipe")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Layout>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-3 h-full">
                <IngredientForm
                    selectedIngredients={ingredients}
                    setSelectedIngredients={setIngredients}
                />
                <IngredientResult
                    recipe={recipe} 
                    loading={loading}
                    onGenerate={generateRecipe}
                />
            </div>
        </Layout>
    )
}

export default Home
