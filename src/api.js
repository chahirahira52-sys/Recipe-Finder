async function getMeals(){
    const response=await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a')
    if(!response.ok){throw new Error("error while fitching data")};
    const data=await response.json()
    return data.meals
}
export default getMeals;
