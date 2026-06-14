import React, { useState,useEffect } from 'react'
import {  Row, Col} from 'react-bootstrap';
import { NavLink, useParams } from 'react-router'
const APIpage2 = () => {

    const [productsData, setProductsData] = useState([])
    
        useEffect( ()=>{
        
        fetch(`https://dummyjson.com/products/search?q=phone&limit=8`)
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
                              <Col lg={12}  className='mb-4'>

                                <Row className='product mt-4'>
                                    <div className="col-3">
                                        <img src={item.thumbnail} alt="" />
                                    </div>
                                    <div className="col-9 mt-3">
                                        <div className="item-title2">{item.title}</div>
                                        <div className='price mt-2 '>${item.price}</div>
                                        <div className="d-flex">
                                            <div className="rating mt-2">rating : {item.rating}</div>
                                           <div className='Stock mt-2'>.{item.availabilityStatus}</div>
                                        </div>
                                        <div className="item-title mt-2">{item.description}</div>
                                        <div className="view">
                                            <NavLink to={`/Details/${item.id}`} key={item.id} >View details</NavLink>
                                        </div>
                                    </div>
                                </Row>

                                  <div>
                                      
                                      <div className='line-top'></div>
                                      
                                      
                                      
                                  </div>
                              </Col>
                          ) )
                  }
                  </div>

                  <div className="pagination-itme d-flex,">
                      <button className="num-pagination">1</button>
                      <button className="num-pagination">2</button>
                      <button className="num-pagination">3</button>
                      <button className="num-pagination">4</button>
                    </div>
    </>
  )
}

export default APIpage2