import '../MealCard.css'
function MealCard({meal,onSelectMeal,addFavorite}){
    return(
        <div className="meal-card" onClick={()=> onSelectMeal(meal)}>
          <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-card__image"/>
          <h3>{meal.strMeal}</h3>
          <p>{meal.strCategory}</p>
          <button onClick={()=>addFavorite(meal)}>Add to Favourite</button>
        </div>
    )
}
export default MealCard;