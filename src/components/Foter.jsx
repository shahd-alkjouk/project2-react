import React from 'react'
import { Container } from 'react-bootstrap'
import Logo from './Logo';
import Links from './Links';

const Foter = () => {
  return (
    <>
    <div className="bg-White">
        <Container>
        <div className="d-flex  mb-3">
            <div className='col-3'>
                <Logo/>
                <div className="textfo mt-3">Best information about the company gies here but now lorem ipsum is</div>
            </div>
            <div className='flex-colm2 col-2'>
                <div className="titlefo mb-3">About</div>
                <Links text2="About Us" hash="#"/>
                <Links text2="Find store" hash="#"/>
                <Links text2="Categories" hash="#"/>
                <Links text2="Blogs" hash="#"/>
            </div>
            <div className='flex-colm2 col-2'>
                <div className="titlefo mb-3">Partnership</div>
                <Links text2="About Us" hash="#"/>
                <Links text2="Find store" hash="#"/>
                <Links text2="Categories" hash="#"/>
                <Links text2="Blogs" hash="#"/>
            </div>
            <div className='flex-colm2 col-2'>
                <div className="titlefo mb-3">Information</div>
                <Links text2="Help Center" hash="#"/>
                <Links text2="Money Refund" hash="#"/>
                <Links text2="Shipping" hash="#"/>
                <Links text2="Contact us" hash="#"/>
            </div>
            <div className='flex-colm2 col-2'>
                <div className="titlefo mb-3">For users</div>
                <Links text2="Login" hash="#"/>
                <Links text2="Register" hash="#"/>
                <Links text2="Settings" hash="#"/>
                <Links text2="My Orders" hash="#"/>
            </div>
            <div className='flex-colm2 col-2'>
                <div className="titlefo mb-3">Get app</div>
            </div>
        </div>
    </Container>
    </div>
    </>
  )
}

export default Foter