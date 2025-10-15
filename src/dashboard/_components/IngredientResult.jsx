import DishSvg from '@/assets/DishSvg';
import { Button } from '@/components/ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite } from '../../store/favoritesSlice';
import { toast } from 'sonner';

const IngredientResult = ({ recipe, loading, onGenerate }) => {
     const dispatch = useDispatch();
    // ✅ Fix: Use 'recipes' instead of 'items'
    const favorites = useSelector((state) => state.favorites.recipes);

    const saveToFavorites = () => {
        if (!recipe) return;

        // ✅ Check if recipe already exists
        const alreadyExists = favorites.some((fav) => fav.title === recipe.title);

        if (alreadyExists) {
            toast.warning("This recipe already exists in your favorites!");
        } else {
            dispatch(addFavorite(recipe));
            toast.success("The recipe has been saved successfully!");
        }
    };


    // Create a reusable component for displaying time
    const RecipeTime = ({ time }) => {
        if (!time) return null

        // If time is a string, display it directly
        if (typeof time === 'string') {
            return <span>⏱ {time}</span>
        }

        // If time is an object with prep and cook properties
        if (typeof time === 'object' && time.prep && time.cook) {
            return <span>⏱ Prep: {time.prep} | Cook: {time.cook}</span>
        }

        // If time is an object but missing properties
        if (typeof time === 'object') {
            const timeString = [time.prep, time.cook].filter(Boolean).join(' | ')
            return timeString ? <span>⏱ {timeString}</span> : null
        }

        return null
    }


    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-full">
                <p className="text-red-600 font-semibold animate-pulse">Generating recipe...</p>
            </div>
        )
    }

    if (!recipe) {
        return (
            <div className="flex flex-col items-center justify-between h-full py-12 border rounded-lg">
                <div className="flex flex-col items-center gap-4">
                    <div className="bg-amber-600 p-4 rounded-full">
                        <DishSvg width={50} height={50} />
                    </div>
                    <p className="text-center text-gray-600">Select ingredients and I'll create a recipe for you!</p>
                </div>
                <Button onClick={onGenerate}>Generate Breakfast</Button>
            </div>
        )
    }

    return (
        <div className="border rounded-lg overflow-hidden">
            <div className="bg-red-200 flex flex-col items-center rounded-t-lg py-14">
                <DishSvg width={60} height={60} />
                <p className="text-red-600 font-semibold text-lg">{recipe.title}</p>
            </div>
            <div className="p-4 space-y-6">
                <p className="text-gray-700 italic">{recipe.description}</p>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h3 className="font-bold text-xl mb-2">Ingredients</h3>
                        <ul className="list-disc list-inside space-y-1">
                            {recipe && recipe.ingredients.map((ingredient, i) => <li key={i}>{ingredient}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-xl mb-2">Instructions</h3>
                        <ol className="list-decimal list-inside space-y-2">
                            {recipe && recipe.directions.map((step, i) => <li key={i}>{step}</li>)}
                        </ol>
                    </div>
                </div>
                <div className="text-sm text-gray-500">
                    <RecipeTime time={recipe.time} /> | 🍽 {recipe.servings}
                </div>
            </div>

            {recipe && (
                <div className="border-t py-2 flex justify-center">
                    <Button
                        onClick={saveToFavorites}
                        className="mt-4 bg-yellow-400 text-black hover:bg-yellow-500"
                    >
                        Save to Favorites
                    </Button>
                </div>
            )}
        </div>
    )
}

export default IngredientResult
