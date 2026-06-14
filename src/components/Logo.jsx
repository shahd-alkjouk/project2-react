import React from 'react'
import { Button, Container, Row } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const Logo = () => {
  return (
    <>
      <Container>
        <Row>
           <div className="col-lg-2">
            <div className="logo">TamStore</div>
           </div>
        </Row>
      </Container>
    </>
  )
}

export default Logo