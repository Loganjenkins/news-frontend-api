import { useState, useEffect } from 'react'
import './App.css'

interface NewsArticle {
  title: string;
  urlToImage: string;
  url: string;
  description: string;
}

function App() {
  const [searchQuery, setSearchQuery] = useState('https://newsapi.org/v2/everything?q=news&apiKey=90a538fcf71f49d9bebe47cc8aebaf0c')

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Track if the component has unmounted to prevent memory leaks / race conditions
    let isMounted = true; 

    async function startFetch() {
      try {
        const response = await fetch(searchQuery);
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (isMounted) {
          setData(result);
          console.log(result);
          setLoading(false);
        }
      } catch (err:any) {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    startFetch();
    
    return () => {
      isMounted = false;
    };
  }, [])

  return (
    <>
      <section id="center">
        <div>
          <h1>News API Search</h1>
          <p>
            A simple app to search news items.
          </p>
        </div>
        <form action="">
          <input ></input>
          <button
            type="button"
            className="counter"
            onClick={() => setSearchQuery('test')}
          >
            Search
          </button>
        </form>
      </section>
      <section id="results">
        {
          data.map((article:NewsArticle, i) =>
          <div key={`result-article-${i}-${article.title}`}></div>
          )
        }
      </section>
    </>
  )
}

export default App
