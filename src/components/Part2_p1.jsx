import React from 'react'
import { Container, Row } from 'react-bootstrap'
import Clander from './Clander'
import Imgtext from './Imgtext'
import Part3_p1 from './Part3_p1'

const Part2_p1 = () => {
  return (
    <>
        <Container>
            <div className='box-p1p1 jc-between d-flex'>                        
                <div className="col-3 row bord-right">
                    <div className="title2">Deals and offers</div>
                    <div className="text2 ">Hygiene equipments</div>
                    <div className="col-3"><Clander numCaland="04" daysCaland="Days"/></div>
                    <div className="col-3"><Clander numCaland="13" daysCaland="Hour"/></div>
                    <div className="col-3"><Clander numCaland="34" daysCaland="Min"/></div>
                    <div className="col-3"><Clander numCaland="56" daysCaland="Sec"/></div>
                </div>
                <div className="d-flex col-9">
                    <div className='bord-right'><Imgtext img="public\img2.png" text="Smart watches" rate="-25%"/></div>
                    <div className='bord-right'><Imgtext img="public\img3.png" text="Smart watches" rate="-25%"/></div>
                    <div className='bord-right'><Imgtext img="public\img4.png" text="Smart watches" rate="-25%"/></div>
                    <div className='bord-right'><Imgtext img="public\img5.png" text="Smart watches" rate="-25%"/></div>
                    <div><Imgtext img="public\img6.png" text="Smart watches" rate="-25%"/></div>
                </div>
            </div>
        </Container>
        <div className="mt-4 "><Part3_p1/></div>
    </>
  )
}

export default Part2_p1