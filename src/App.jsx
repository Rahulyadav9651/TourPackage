import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Tours from './component/Tours'
import data from './data'


function App() {
const [tours, setTours]= useState(data);

function removeTourHandler(id){
  const newTours= tours.filter(tour=>tour.id!==id);
  setTours(newTours);
}

if(tours.length==0){
  return(
    <div className='refresh'>
      <h2 className='font-bold'>No Tours Left</h2>
      <button onClick={()=>setTours(data)} className='btn-white'>Refresh</button>

    </div>
  )
}


  return (
    <div className='App'>
<Tours tours={tours} removeTourHandler={removeTourHandler}/>

    </div>
        )
}

export default App
