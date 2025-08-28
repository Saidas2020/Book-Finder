import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BookFinder from './components/BookFinder'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BookFinder />
    </>
  )
}

export default App
