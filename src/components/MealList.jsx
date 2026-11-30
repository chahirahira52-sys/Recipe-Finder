
import MealCard from './MealCard'
import '../MealList.css'
function MealList({meals, searchTerm, category, onSelectMeal, addFavorite}) {
  const result = meals.filter(function(meal) {
    return meal.strMeal.toLowerCase().includes(searchTerm.trim().toLowerCase()) &&
      (category === '' || meal.strCategory === category)})
  return (
    <div className="meal-list">
      {result.length === 0 ? (
        <p>No recipes found</p>
      ) : (
        result.map(function(meal) {
          return (
            <MealCard
              meal={meal}
              key={meal.idMeal}
              onSelectMeal={onSelectMeal}
              addFavorite={addFavorite}
            />)}))}
    </div>)}
export default MealList
