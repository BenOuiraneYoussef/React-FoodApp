
import { useEffect, useState } from "react"
import  Styles from "./search.module.css"

const URL = "https://api.spoonacular.com/recipes/complexSearch"
const API_KEY =  "989a9ff3c917468abb857220b95a952e"
export default function Search({foodData, setFoodData}){

    const [query , setQuery] = useState("pizza")

    useEffect(() => {
    async function fetchFood(){
       const res = await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`)
       const data = await res.json()
       console.log(data)
       setFoodData(data.results)
    }
    fetchFood()
    }, [query]);
    return(
        <div className={Styles["search-container"]}>
            <input className={Styles.input} value={query} onChange={(e) => setQuery(e.target.value)} type="text" />
        </div>
    )
}