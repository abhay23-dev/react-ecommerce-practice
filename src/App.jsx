import { Routes } from 'react-router-dom'
import './App.css'

function App() {
  

  return (
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/home" element={<HomePage />}></Route>
      <Route path="/about" element={<HomePage />}></Route>
    </Routes>
  )
}

export default App
