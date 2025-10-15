import { useSelector } from "react-redux";
import Layout from "./Layout";
import CardFavorite from "./_components/CardFavorite";

const Favorites = () => {
    const recipes = useSelector((state) => state.favorites.recipes);

    if (!recipes.length) return <Layout><p className="p-4">No favorite recipes yet!</p></Layout>;

    return (
        <Layout>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
                {recipes.map((recipe, index) => (
                    <CardFavorite
                        index={index}
                        key={index}
                        title={recipe.title}
                    >
                        <p className="text-sm">{recipe.description}</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h3 className="font-semibold">Ingredients</h3>
                                <ul className="list-disc list-inside">
                                    {recipe.ingredients.map((ing, i) => (
                                        <li key={i}>
                                            {ing}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold mt-2">Directions</h3>
                                <ol className="list-decimal list-inside space-y-1">
                                    {recipe.directions.map((step, i) => (
                                        <li key={i}>{step}</li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </CardFavorite>
                ))}
            </div>
        </Layout>
    );
};

export default Favorites;


/*
            <Card key={index} className="border rounded-lg">
            <CardHeader>
                <h2 className="text-lg font-bold">{recipe.title}</h2>
                <p className="text-sm">{recipe.description}</p>
            </CardHeader>
            <CardContent>
                <h3 className="font-semibold">Ingredients</h3>
                <ul className="list-disc list-inside">
                {recipe.ingredients.map((ing, i) => (
                    <li key={i}>
                    {ing.quantity ? `${ing.quantity} ${ing.unit} ` : ""}
                    {ing.item} {ing.notes ? `(${ing.notes})` : ""}
                    </li>
                ))}
                </ul>
                <h3 className="font-semibold mt-2">Directions</h3>
                <ol className="list-decimal list-inside space-y-1">
                {recipe.directions.map((step, i) => (
                    <li key={i}>{step}</li>
                ))}
                </ol>
            </CardContent>
            </Card>
*/ 