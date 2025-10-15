import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const ingredientsList = ["eggs", "milk", "bread", "butter", "bacon", "sausage", "oats", "flour", "sugar", "salt", "cheese", "yogurt", "bananas", "apples", "oranges", "blueberries", "spinach", "tomatoes", "onions", "potatoes"]

export default function IngredientForm({ selectedIngredients, setSelectedIngredients }) {

    const handleIngredientClick = (ingredient) => {
        const updated = selectedIngredients.includes(ingredient)
            ? selectedIngredients.filter((item) => item !== ingredient)
            : [...selectedIngredients, ingredient]
        setSelectedIngredients(updated)
    }

    const handleTextareaChange = (e) => {
        const text = e.target.value
        const arr = text.split(",").map((s) => s.trim()).filter(Boolean)
        setSelectedIngredients(arr)
    }

    return (
        <div className="space-y-6 p-4">
            <div className="space-y-2">
                <Label>What ingredients do you have?</Label>
                <Textarea
                    placeholder="Type or select ingredients (comma separated)"
                    value={selectedIngredients.join(", ")}
                    onChange={handleTextareaChange}
                    className="min-h-[100px]"
                />
                <Badge
                    variant="secondary"
                    className="bg-red-200 text-red-600 font-semibold"
                >
                    Separate multiple ingredients with commas (,)
                </Badge>
            </div>

            <div className="space-y-2.5">
                <h3 className="text-red-800 font-medium">Or select common ingredients:</h3>
                <div className="flex flex-wrap gap-3">
                    {ingredientsList.map((ingredient, i) => {
                        const isSelected = selectedIngredients.includes(ingredient)
                        return (
                            <Button
                                key={i}
                                variant={isSelected ? "default" : "outline"}
                                className={isSelected ? "bg-red-500 text-white hover:bg-red-600" : "hover:bg-gray-100"}
                                onClick={() => handleIngredientClick(ingredient)}
                            >
                                {ingredient}
                            </Button>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
