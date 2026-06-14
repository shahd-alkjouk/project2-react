import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navparr from './components/Navparr'
import Offcanvas from './components/Offcanvas1'
import { Container, Pagination } from 'react-bootstrap'
import Navpar2 from './components/Navpar2'
import Part1_p1 from './components/Part1_p1'
import Part2_p1 from './components/part2_p1'
import Foter from './components/Foter'
import APIproduct from './product/APIproduct'
import { Route, Routes } from 'react-router'
import PageHome from './Page/PageHome'
import Page2 from './Page/Page2'
import Page3 from './Page/Page3'
import Details from './Page/Details'
import Login from './components/Login'
import Join from './components/Join'
import ProductDetails from './product/ProductDetails'
import PaginationItem from './product/PaginationItem'

function App() {

  return (
    <>
      {/* <APIproduct/> */}
      <Routes>
        <Route path='/' element={<PageHome/>}/>
        <Route path='/page2' element={<Page2/>}/>
        <Route path='/page3' element={<Page3/>}/>
        <Route path='/page4' element={<Details/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/join' element={<Join/>}/>
        <Route path='/Details/:pid' element={<ProductDetails/>}/>
        <Route path='/PaginationItem' element={<PaginationItem/>}/>
      </Routes>
    </>
  )
}

export default App
