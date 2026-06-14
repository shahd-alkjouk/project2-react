import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Navparr from '../components/Navparr';
import Navpar2 from '../components/Navpar2';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import RightMnue from '../components/RightMnue';
import Foter from '../components/Foter';
import APIproduct from '../product/APIproduct';

const Page2 = () => {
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
         <Row>
            <div className="col-2">
                <RightMnue/>
            </div>
            <APIproduct/>
        </Row>
         
     </Container>
     </div>
     <Foter/>    
    </>
  )
}

export default Page2