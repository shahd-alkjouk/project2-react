import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Navparr from '../components/Navparr'
import Navpar2 from '../components/Navpar2'
import { Container,Row } from 'react-bootstrap'
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Foter from '../components/Foter';
import { ProductContexts } from '../Contexts/ProductContexts';
import ReviewsItem from './ReviewsItem'

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Collapse from 'react-bootstrap/Collapse';


const ProductDetails = () => {

  const [details,setDetails] = useState ({})
  const [error,setError] = useState() 

  const {pid} = useParams()

  const [open, setOpen] = useState(false);

  useEffect(()=>{

  fetch(`https://dummyjson.com/products/${pid}`)
  .then( (res)=>{
    if (!res.ok) {
      return res.json().then((serverError)=>{
        throw new Error(serverError.message)
      })
    } else {
      return res.json()
    }
  })
  .then((data)=>{
    setDetails(data)
  })
  .catch((err)=>{
    setError(err.message)
  })
  .finally(()=>{
    console.log('ended')
  })
  },[pid])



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
          <div className="box-details col-12 row">
            <div className="col-3">
              <img className=' img-details' src={details.thumbnail} alt="" />
            </div>
            <div className="col-5 box1-det">
              <div className="stock-det">{details.availabilityStatus}</div>
              <div className="title-det">{details.title}</div>
              <div className="">{details.description}</div>
              <div className="row box2-det mb-4 mt-4">
                <div className='b1-det col-4 '>
                  <div className="price-det">Price:</div>
                  <div className="price2-det">${details.price}</div>
                </div>
                <div className='b1-det col-4 '>
                  <div className="price-det">Salary:</div>
                  <div className="price2-det">${details.discountPercentage}</div>
                </div>
                <div className='b1-det col-4'>
                  <div className="price-det">rating:</div>
                  <div className="row">
                    <img className='img-rating col-3' src="\starr.png" alt="" />
                    <div className="price2-det col-8">{details.rating}</div>
                  </div>
                </div>
              </div>
              <div className="row mb-3 ">
                <div className="price-det col-6">category:</div>
                <div className="specifications-det col-6">{details.category}</div>
                <div className="border-buttom-det"></div>
              </div>
              <div className="row mb-3">
                <div className="price-det col-6">brand:</div>
                <div className="specifications-det col-6">{details.brand}</div>
              </div>
              <div className="row mb-3">
                <div className="price-det col-6">tags:</div>
                <div className="specifications-det col-6">{details.tags}</div>
                <div className="border-buttom-det"></div>
              </div>
              <div className="row mb-3 ">
                <div className="price-det col-6">warranty Information:</div>
                <div className="specifications-det col-6">{details.warrantyInformation}</div>
              </div>
              <div className="row mb-3 ">
                <div className="price-det col-6">return Policy:</div>
                <div className="specifications-det col-6">{details.returnPolicy}</div>
              </div>
              <div className="row mb-3">
                <div className="price-det col-6">shipping Information:</div>
                <div className="specifications-det col-6">{details.shippingInformation}</div>
                <div className="border-buttom-det"></div>
              </div>
              <div className="row mb-3">
                <div className="price-det col-6">barcode:</div>
                <div className="specifications-det col-6">{details.meta?.barcode}</div>
                <div className="border-buttom-det"></div>
              </div>
            </div>
            <ProductContexts.Provider value={details} >

                <div className="col-3">
                  <Button
        onClick={() => setOpen(!open)}
        aria-controls="example-collapse-text"
        aria-expanded={open}
      >
        <img src="\Message2.png" alt="" />
        Comments
      </Button>
      <div >
        <Collapse in={open} dimension="width">
          <div id="example-collapse-text">
            <Card className='p-inline-20 padd-5'>
              <ReviewsItem/>
            </Card>
          </div>
        </Collapse>
      </div>

      
                  
                </div>
            </ProductContexts.Provider>
          </div>
            
        </Row>

         
     </Container>
     </div>
     <Foter/>
    </>
  )
}

export default ProductDetails