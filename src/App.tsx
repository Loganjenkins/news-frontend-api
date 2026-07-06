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

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function userSearched(query:string) {
    setSearchQuery(`https://newsapi.org/v2/everything?q=${query}&apiKey=90a538fcf71f49d9bebe47cc8aebaf0c`)
  } 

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
          setData(result.articles);
          console.log(result.articles);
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
            onClick={() => userSearched('test')}
          >
            Search
          </button>
        </form>
      </section>
      <section id="results" className='results-wrap'>
        <div className='results'>
          { loading && <p>Loading...</p>}
          { error && <p>Error: {error}</p>}
          {
            data.map((article:NewsArticle, i:number) =>
            <div key={`result-article-${i}-${article.title}`} className='article'>
              <div className="full-image">
                <img src={article.urlToImage} alt="" />
              </div>
              <div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </div>
            </div>
            )
          }
        </div>
      </section>
    </>
  )
}

export default App
