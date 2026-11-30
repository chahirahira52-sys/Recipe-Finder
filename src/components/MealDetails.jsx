function MealDetails({meal}){
    const numbers=Array.from({length: 20}, (_, i) => i + 1)
    if(meal===null){return null}
    const object=numbers.map(function(number){return {
    ingredient: meal[`strIngredient${number}`],
    measure: meal[`strMeasure${number}`]
}})
    const filter=object.filter(function(item){
        return item.ingredient && item.ingredient.trim() !== ''
    })
    return(
        <div>
          <h2>{meal.strMeal}</h2>
          <p>{String(meal.strInstructions)}</p>
          {meal.strMealThumb ? (
            <p><img src={meal.strMealThumb} alt={meal.strMeal}/></p>) : (
            <p>Image not available</p>)}
          {meal.strCategory ? (
            <p>{meal.strCategory}</p>) : (
            <p>Category not available</p>)}
          {meal.strArea ? (
          <p>{meal.strArea}</p>) : (
          <p>Area not available</p>)}
          <h1>Ingrediens</h1>
          <ul>
            {filter.map((ingredient,index) => (
                <li key={index}>{ingredient.measure ?`${ingredient.ingredient}-${ingredient.measure}`:ingredient.ingredient}</li>))}
          </ul>
          {meal.strInstructions ? (
            <p>{meal.strInstructions}</p>) : (
            <p>Instruction not available</p>)}
        </div>   
    )
}
export default MealDetails;