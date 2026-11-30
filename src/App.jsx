
import './App.css'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import MealList from './components/MealList'
import MealDetails from './components/MealDetails'
import {useState,useEffect} from 'react'
import getMeals from './api'
function App() {
  const [recipes,setRecipes]=useState([])
  const [loading,setloading]=useState(true)
  const [error,setError]=useState('')
  const [searchTerm,setSearchTerm]=useState('')
  const [category,setCategory]=useState('')
  const [selectedMeal,setSelectedMeal]=useState(null)
  const [favourite,setFavourite]=useState(() => {
  try{
    const saved=localStorage.getItem("favourite");
    return saved? JSON.parse(saved) : [];
  }
  catch{
    return []
  }})
  function addFavorite(meal) {const alreadyExists = favourite.some(function(item) {return item.idMeal === meal.idMeal})
    if (!alreadyExists) {setFavourite([...favourite, meal])}}
  function removeFavourite(meal) {
  setFavourite(prev =>
    prev.filter(item => item.idMeal !== meal.idMeal))}
  useEffect(() => {
    async function loadMeals(){
      try{
      const variable=await getMeals()
      setRecipes(variable)}
      catch(error){
        setError(error.message)}
      finally{
        setloading(false)
      }}
    loadMeals()
  },[])
  useEffect(() => {localStorage.setItem("favourite",JSON.stringify(favourite))},[favourite])

  return (
    <>
      <section id="center">
        {loading? (<p>...Loading</p>):
        error? (<p>{error}</p>):(
        <>
          <h1>Recipe Finder</h1>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
          <CategoryFilter category={category} setCategory={setCategory}/>        
          <MealList meals={recipes} searchTerm={searchTerm} category={category} onSelectMeal={setSelectedMeal} addFavorite={addFavorite}/>
          <MealDetails meal={selectedMeal}/> 
          <h2>My Favorites</h2>
          <ul>
            {favourite.map(function(meal) {
              return (<li key={meal.idMeal}>{meal.strMeal}
              <button onClick={()=>removeFavourite(meal)}>Remove</button></li>)})}

          </ul>
        </>)}
      </section>
    </>
 )             
}
export default App
     