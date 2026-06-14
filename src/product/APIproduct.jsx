import React, { useState,useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Navparr from '../components/Navparr';
import Navpar2 from '../components/Navpar2';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import RightMnue from '../components/RightMnue';
import Foter from '../components/Foter';

const APIproduct = () => {
    const [productsData, setProductsData] = useState([])

    useEffect( ()=>{

    fetch('https://dummyjson.com/products')
    .then((res)=>{
        if(res.ok) {
            return res.json()
        } else {
            throw new Error("Somethong went wromg!")
        }
    })
    .then((data)=>{
        console.log(data)

        setProductsData(data.products)
    })
    .catch((err)=>{
        console.log(err)
    })
    .finally(()=>{
        console.log('Fetch Ended')
    })

    } , [] )



  return (
    <>
            <div className="col-10 row">
                {
                productsData.map( (item)=>(
                        <Col lg={4} key={item.id} className='mb-4'>
                            <div className='product mt-4'>
                                <img src={item.thumbnail} alt="" />
                                <div className='line-top'></div>
                                <div className='price'>{item.price}</div>
                                <div className="rating">rating : {item.rating}</div>
                                <div className="item-title">{item.title}</div>
                            </div>
                        </Col>
                    ) )
            }
            </div>
    </>
  )
}

export default APIproduct