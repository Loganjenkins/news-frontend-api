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

  const [searchText, setSearchText] = useState('');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState('none');

  function userSearched() {
    setSearchQuery(`https://newsapi.org/v2/everything?q=${searchText}&sortBy=${sortBy}&apiKey=90a538fcf71f49d9bebe47cc8aebaf0c`)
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
  }, [searchQuery])

  return (
    <>
      <section id="center">
        <div>
          <h1>News API Search</h1>
          <p>
            A simple app to search news items.
          </p>
        </div>
        <div className='search-params'>
          <div className='sort-select'>
            <p>Sort by:</p>
            <select name="pets" id="pet-select" onChange={e => setSortBy(e.target.value)}>
              <option value="publishedAt">publish date</option>
              <option value="popularity">popularity</option>
              <option value="relevancy">relevancy</option>
              <option value="none">none</option>
            </select>
          </div>
          <div>
            <input onChange={e => (e.target.value.length && setSearchText(e.target.value))} className='search-input'></input>
            <button
              type="button"
              className="search-button"
              onClick={() => userSearched()}
            >
              Search
            </button>
          </div>
        </div>
      </section>
      <section id="results" className='results-wrap'>
        <div className='results'>
          { loading && <p>Loading...</p>}
          { error && <p>Error: {error}</p>}
          { data.length ?
            data.map((article:NewsArticle, i:number) =>
            <div key={`result-article-${i}-${article.title}`} className='article'>
              { article.urlToImage &&
                <div className="full-image">
                  <img src={article.urlToImage} alt="" />
                </div>
              }
              <div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <a href={article.url} target='_blank' className='read-more'>Read More</a>
              </div>
            </div>
            ) :
            <p>No results. Please try a different search.</p>
          }
        </div>
      </section>
    </>
  )
}

export default App
