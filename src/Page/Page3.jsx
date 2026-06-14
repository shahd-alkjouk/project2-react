import React from 'react'
import Navparr from '../components/Navparr'
import Navpar2 from '../components/Navpar2'
import RightMnue from '../components/RightMnue'
import APIproduct from '../product/APIproduct'
import APIpage2 from '../components/APIpage2'
import { Container, Row } from 'react-bootstrap'
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Foter from '../components/Foter'

const Page3 = () => {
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
                <APIpage2/>
            </Row>
        </Container>
        <Foter/>
       </div>
       
    </>
  )
}

export default Page3