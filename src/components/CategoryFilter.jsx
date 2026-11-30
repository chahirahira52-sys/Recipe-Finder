function CategoryFilter({category,setCategory}){
  return(
    
    <select value={category} onChange={(e) => setCategory(e.target.value)}>
      <option value="">All Categories</option>
      <option value="Beef">Beef</option>
      <option value="Chicken">Chicken</option>
      <option value="Dessert">Dessert</option>
      <option value="Seafood">Seafood</option>
      <option value="Vegetarian">Vegetarian</option>
    </select>
  )
}
export default CategoryFilter;