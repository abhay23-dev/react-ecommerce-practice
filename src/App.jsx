import { Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './page/HomePage'
import AuthPage from './page/AuthPage'
import CheckoutPage from './page/CheckoutPage'
import Navbar from './components/Navbar'
import AuthProvider from './context/AuthContext'
import ProductDetails from './page/ProductDetails'

function App() {
  

  return (
    <AuthProvider>
      <div className='app'>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/auth" element={<AuthPage />}></Route>
          <Route path="/checkout" element={<CheckoutPage />}></Route>
          <Route path="/products/:id" element={<ProductDetails />}></Route>
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App
