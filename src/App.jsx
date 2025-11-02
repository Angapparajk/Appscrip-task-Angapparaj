import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import {CommonFilters, MainFilters} from './components/Filters'
import ProductCard from './components/ProductCard'
import Footer from './components/Footer'


function App() {

  return (
    <>
      <Header />
      <div className='main-heading'>
      <h1>DISCOVER OUR PRODUCTS</h1>
      <p>Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.</p>
      </div>
      <CommonFilters />
      <div className='main-content'>
              <MainFilters />
              <ProductCard />
      </div>
      <div className = "footer">
        <Footer />
      </div>
      
    </>
  )
}

export default App
