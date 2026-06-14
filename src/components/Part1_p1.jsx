import React from 'react'
import { Container, Row} from 'react-bootstrap'
import Card from 'react-bootstrap/Card';
import Part2_p1 from './part2_p1';
import ImgOverlay from './ImgOverlay';
import APIproduct from '../product/APIproduct';
import { NavLink } from 'react-router';

const Part1_p1 = () => {
  return (
    <>
    <div className="bg-color-p1p1">
      <Container> 
        <div className="d-flex">
          <div className="box-p1p1 mt-4 mb-4">
            <Row>
              <div className="col-3 d-flex flex-colm left-box-p1p1">
                <a className='active' href="#">Automobiles</a>
                <a href="#">Clothes and wear</a>
                <a href="#">Home interiors</a>
                <a href="#">Computer and tech</a>
                <a href="#">Tools, equipments</a>
                <a href="#">Sports and outdoor</a>
                <a href="#">Animal and pets</a>
                <a href="#">Machinery tools</a>
                <a href= "#" >More category</a>                
              </div>
              <div className="col-7">
                <ImgOverlay img="public\img1.png" text="Latest trending" title="Electronic items" button="Learn more"/>
              </div>
              <div className="col-2">
                <div className="right1-box-p1p1">
                  <div className="d-flex">
                    <img src="public\Avatar.png" alt="" />
                    <div className='p-inline-20'>Hi, user  let’s get stated</div>
                  </div>
                  <div className='join col-12 mb-2 mt-2'><NavLink to="/join">Join now</NavLink></div>
                  <div className='log col-12'><NavLink to="/login">Log in</NavLink></div>
                </div>
                <div className="right2-box-p1p1  mb-3 mt-3">Get US $10 off with a new supplier</div>
                <div className="right3-box-p1p1 mb-3 mt-3">Send quotes with supplier preferences</div>
              </div>
            </Row>
          </div>
        </div>
      </Container>
      <Part2_p1/>
    </div>
    </>
  )
}

export default Part1_p1