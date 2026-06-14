import React from 'react'
import { Container } from 'react-bootstrap'

const PartEmil = () => {
  return (
    <>
    <div className="bg-emil">
        <Container>
            <div className="title-emil ta-center">Subscribe on our newsletter</div>
            <div className="text-emil ta-center">Get daily news on upcoming offers from many suppliers all over the world</div>
            <div className="ta-center">
              <input type="email" placeholder='Email' className='input-email col-3' />
            </div>
        </Container>
    </div>
    </>
  )
}

export default PartEmil