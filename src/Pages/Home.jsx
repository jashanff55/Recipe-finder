import axios from 'axios';
import React, { useEffect, useState } from 'react';
import RecipeCard from "../Components/RecipeCard"
import useLoading from '../hooks/Loading';

function Home() {

  const [recipes, setRecipes] = useState([])
  const [total, setTotal] = useState(0)
  const [errorMsg, setErrorMsg] = useState("")
  // const [loading, setLoading] = useState(true)
  const {loading , stopLoading ,startLoading} = useLoading()
  const [searchQuery, setsearchQuery] = useState("")


  async function FetchRecipe(skipcount, query) {
    try {
      let url = `https://dummyjson.com/recipes?limit=6&skip=${skipcount}`
      if (query) {
        url = `https://dummyjson.com/recipes/search?q=${query}`
      }
      const { data } = await axios.get(url)
      setRecipes((prev) => skipcount === 0 ? data.recipes : [...prev, ...data.recipes])
      setTotal(data.total)

    } catch (error) {
      setErrorMsg("please try again later")
    }
    stopLoading()
  }

  useEffect(() => {
    FetchRecipe(0)
  }, [])

  function handlequery(e) {
    e.preventDefault()
    const form = new FormData(e.target)
    const query = form.get("query").trim();
    setsearchQuery(query)
    // if (query) {
      FetchRecipe(0, query)
    // }
  }

  if (loading) {
    return <p className="text-center py-6 text-muted">Loading...</p>
  }


  if (errorMsg) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-accent text-center">{errorMsg}</p>
      </main>
    )
  }
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <form onSubmit={handlequery} className="flex gap-2 max-w-md mx-auto mb-8">
        <input
          type="text"
          name='query'
          placeholder="query recipes..."
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
        <button type="submit" className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium">
          Search
        </button>
      </form>
      {
        recipes.length === 0 && <p className="text-center py-6 text-muted">{`recipe not found for '${searchQuery}'`}</p>
      }
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>



      {(recipes.length < total) && (<div className="text-center mt-8">
        <button
          type="button"
          onClick={() => FetchRecipe(recipes.length, searchQuery)}
          className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
        >
          Load More
        </button>
      </div>)}
    </main>
  );
}

export default Home;
