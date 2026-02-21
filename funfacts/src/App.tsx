import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const [count, setCount] = useState(0)
 const [fact, setFact] = useState('')

 const API_URL='https://uselessfacts.jsph.pl/api/v2/facts/random';

 const fetchFact = async () => {
   try {
     const response = await fetch(API_URL);
     const data = await response.json();
     setFact(data.text);
   } catch (error) {
     console.error('Error fetching fact:', error);
     setFact('Failed to fetch fact');
   }
 };

  return (
    <>

    

     <button onClick={()=> setCount(count+1)}>+ {count + 1}</button>

    <button onClick={() => setCount(count + 1)}>Count is {count}</button>

     <button onClick={()=> setCount(count-1)}>- {count - 1}</button>

     <button onClick={fetchFact}>Get Random Fact</button>
     <p>{fact}</p>
    </>
  )
}
export default App
