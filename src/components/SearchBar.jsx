function SearchBar({searchTerm,setSearchTerm}){
    return(
        <input type="text" placeholder="Search for a recipe" value={searchTerm} onChange={(change)=> setSearchTerm(change.target.value)}/>
    )
}
export default SearchBar;