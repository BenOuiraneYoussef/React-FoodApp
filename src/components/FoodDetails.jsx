import { useEffect, useState } from "react";
import styles from './fooddetails.module.css'
export default function FoodDetails({ foodId }) {
  const [food, setFood] = useState(null);

  const URL = `https://api.spoonacular.com/recipes/${foodId}/information`;
  const API_KEY = "989a9ff3c917468abb857220b95a952e";

  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}?apiKey=${API_KEY}`);
      const data = await res.json();
      setFood(data);
    }
    fetchFood();
  }, [foodId]);

  if (!food) return <p>Loading...</p>;

  const instructions = food.analyzedInstructions?.[0]?.steps;

  return (
    <div>
      <div className={styles.recipeCard}>
      <h1 className={styles.recipeName}>{food.title}</h1>

      <img className={styles.recipeImage} src={food.image} alt={food.title} />
<br />
<div className={styles.recipeDetails}>
      <span>
        <strong>⏰ {food.readyInMinutes} Minutes</strong>
      </span>

      <span>
        <strong> 👪 Serves {food.servings}</strong>
      </span>

      <span>
        {food.vegetarian ? "🥕 Vegetarian" : "🥩 Non-vegetarian"}
      </span>

        <span>💰 {food.pricePerServing / 100} per serving</span>
      
      </div>
      <h2>Ingredients</h2>
      {food.extendedIngredients.map((item)=> <div>
        <img src={`https://spoonacular.com/cdn/ingredients_100x100/`+item.image} alt="" />
        <h3>{item.name}</h3>
        <h3>{item.amount} {item.unit}</h3>
      </div>)}
       <h2>Instructions</h2>

      <div className={styles.instructions}>
        <ol>

        
        {instructions ? (
          instructions.map((step) => (
            <li key={step.number}>{step.step}</li>
          ))
        ) : (
          <p>No instructions available.</p>
        )}
        </ol>
      </div>
      
      </div>
    </div>
  );
}
