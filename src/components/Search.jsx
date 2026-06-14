import React from 'react'
import Dropdownn from './Dropdownn'
import { Row } from 'react-bootstrap'

const Search = () => {
  return (
    <>
    <Row className='btn-search'>
        <div className="btn search1 col-7">
           <input type="text" placeholder='search' className='col-12'/>
        </div>
        <div className='col-3'> 
            <Dropdownn titleDrop="All category"/>
        </div>
        <button className='col-2 search2'>Search</button>
    </Row>
    </>
  )
}

export default Search