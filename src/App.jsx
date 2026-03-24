import { useState } from 'react';
import './assets/style/index.css';
import Button from './assets/utils/Button.jsx';


export default function App() {
  const [count, setCount] = useState(0)

  function decrement(){
    if(count > 0){
      setCount(count - 1);
    } 
  }
  function increment(){
    setCount(count + 1);
  }
  return (
    <>
      <div className="card">
        <h1>Counter: Decrement - Increment</h1>
        <p>Counter: {count}</p>
        <Button className='btn' onClick={decrement}>-</Button>
        <Button className='btn' onClick={increment}>+</Button>
      </div>
    </>
  )
}


