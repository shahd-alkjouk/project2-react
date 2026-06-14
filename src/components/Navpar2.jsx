import React from 'react'
import { Container, Row } from 'react-bootstrap'
import Offcanvas1 from './Offcanvas1'
import Dropdownn from './Dropdownn'
import { NavLink } from 'react-router'

const Navpar2 = () => {
  return (
    <>
    <div className="line-b-t mt-4">
    <Container>
        <div className="d-flex jc-between">
            <div className=" link-nav d-flex">
                <div><Offcanvas1/></div>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/page2">Hot offers</NavLink>
                <NavLink to="/page3">Gift boxes</NavLink>
                <NavLink to="/PaginationItem">Projects</NavLink>
                <NavLink to="#">Menu item</NavLink>
                <div><Dropdownn titleDrop="Help"/></div>
            </div>
            <div className="part2-nav2 d-flex p-inline-20">
                <div><Dropdownn titleDrop="English, USD"/></div>
                <div><Dropdownn titleDrop="Ship to" img="public\Avatar.png"/></div>
            </div>
        </div>
    </Container>
    </div>
    </>
  )
}

export default Navpar2