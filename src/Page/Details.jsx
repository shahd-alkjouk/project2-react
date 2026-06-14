import React from 'react'
import Navparr from '../components/Navparr'
import Navpar2 from '../components/Navpar2'
import Foter from '../components/Foter'
import { Container} from 'react-bootstrap'
import Breadcrumb from 'react-bootstrap/Breadcrumb';

const Details = () => {
  return (
    <>
       <Navparr/>
       <Navpar2/>
       <div className="bg-color-p1p1">
        <Container>
            <Breadcrumb className='Breadcrumb'>
             <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
             <Breadcrumb.Item active>Clothings</Breadcrumb.Item>
             <Breadcrumb.Item active>Men’s wear</Breadcrumb.Item>
             <Breadcrumb.Item active>Summer clothing</Breadcrumb.Item>
             <Breadcrumb.Item active>All Product</Breadcrumb.Item>
           </Breadcrumb>
        </Container>
        <Foter/>
       </div>
    </>
  )
}

export default Details