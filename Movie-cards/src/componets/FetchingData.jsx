// import { useEffect , useState} from "react";
// import axios from "axios";

// function FeatchingData(){
//     const [data, setData] =useState([]);
//     const [Loading, setLoading] = useState(true);

    
//     useEffect(()=>{
//         axios.get("https://api.themoviedb.org/3/movie/popular?api_key=YOUR_API_KEY")
//         .then((response)=>{
//             setData(response.data.results);
//             setLoading(false);
//             setTimeout(()=>{
//                 console.log(data);
//             },1000)
//           window.localStorage.setItem("movieData" , JSON.stringify(response.data.results))
//           handleData(response.data.results)
//         }).catch((error)=>{
//             console.log(error);
//         }).finally(()=>{
//             setLoading(false);
//         })     
    
//     })
//     return (
//         <div>
//             {Loading ? <h1>Loading...</h1> : <h1>Data Loaded</h1>}
//         </div>
        

//         )
// }


import { useState, useEffect } from "react";
import useDebounce from "../customHooks/useDebounce";

function Search() {

    const [search, setSearch] = useState("");
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {

        if (!debouncedSearch.trim()) {
            setData([]);
            return;
        }

        const fetchData = async () => {

            try {

                setLoading(true);

                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/users?name_like=${encodeURIComponent(debouncedSearch)}`
                );

                const result = await response.json();

                setData(result);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }
        };

        fetchData();

    }, [debouncedSearch]);

    return (

        <div>

            <h2>Search Users</h2>

            <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <p>Loading...</p>}

            {data.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}

        </div>
    );
}

export default Search;
