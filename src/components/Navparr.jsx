import React from 'react'
import { Button, Container, Row } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Logo from './Logo';
import Search from './Search';
import { VscAccount } from "react-icons/vsc";
import { MdComment } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import Offcanvas from './Offcanvas1';

const Navparr = () => {
  return (
    <>
      <Container className='mt-4'>
        <Row>
           <div className="col-lg-2">
            <Logo/>
           </div>
           <div className="col-lg-6">
            <Search/>
           </div>
           <div className="col-lg-4 flex-end">
            <a href="#"><img src="public\Profile.png" alt="" /></a>
            <button><img src="public\Message.png" alt="" /></button>
            <button><img src="public\Orders.png" alt="" /></button>
            <button><img src="public\Cart.png" alt="" /></button>
           </div>
        </Row>
      </Container>
    </>
  )
}

export default Navparr