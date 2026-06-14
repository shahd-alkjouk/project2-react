import React from 'react'
import { Container, Row } from 'react-bootstrap'
import ImgOverlay from './ImgOverlay'
import Imgtext2 from './Imgtext2'
import Part5_p1 from './part5_p1'

const Part3_p1 = () => {
  return (
    <>
     <Container >
        <div className='box-p3p1 d-flex jc-between'>
            <div className="col-3"> <ImgOverlay img="public\img7.png" title2="Home and outdoor" button="Source now"/> </div>
                <div className="row col-9">
                    <div className="col-3 padd-15"><Imgtext2 title="Soft chairs" text="From USD 19" img="public\img8.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Sofa & chair" text="From USD 19" img="public\6.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Kitchen dishes" text="From USD 19" img="public\5.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Smart watches" text="From USD 19" img="public\3.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Kitchen mixer" text="From USD 100" img="public\9.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Blenders" text="From USD 39" img="public\8.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Home appliance" text="From  USD 19" img="public\7.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Coffee maker" text="From  USD 10" img="public\4.png"/></div>
                </div>
        </div>

        <div className='box-p3p1 d-flex jc-between mb-4 mt-4'>
            <div className="col-3 "> <ImgOverlay img="public\img13.png" title2="Consumer electronics and gadgets" button="Source now"/> </div>
                <div className="row col-9">
                    <div className="col-3 padd-15 "><Imgtext2 title="Smart watches" text="From USD 19" img="public\img2.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Cameras" text="From USD 19" img="public\img4.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Headphones" text="From USD 19" img="public\img10.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Smart watches" text="From USD 19" img="public\img11.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Gaming set" text="From USD 100" img="public\img5.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Laptops & PC" text="From USD 39" img="public\img3.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Smartphones" text="From  USD 19" img="public\img6.png"/></div>
                    <div className="col-3 padd-15"><Imgtext2 title="Electric kattle" text="From  USD 10" img="public\img12.png"/></div>
                </div>
        </div>

         <div className="title-p1p5 mb-2 mt-4">Recommended items</div>
         <div className="d-flex g-20 flex5 ">

          <div className="box-p1p5">
            <Part5_p1 img="public\img14.png" price="$10.30" text="T-shirts with multiple colors, for men"/>
          </div>
          

          <div className="box-p1p5">
            <Part5_p1 img="public\img15.png" price="$10.30" text="Jeans shorts for men blue color"/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img18.png" price="$12.50" text="Brown winter coat medium size v "/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img16.png" price="$34.00" text="Jeans bag for travel for men"/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img17.png" price="$99.00" text="Leather wallet "/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img19.png" price="$9.99" text="Canon camera  black, 100x zoom"/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img19 (2).png" price="$8.99" text="Headset for gaming with mic"/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img17.png" price="$10.30" text="Smartwatch silver color modern"/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img20.png" price="$10.30" text="Blue wallet for men leather metarfial"/>
          </div>

          <div className="box-p1p5">
            <Part5_p1 img="public\img21.png" price="$80.95" text="Jeans bag for travel for men "/>
          </div>

         </div>
        

     </Container>
    </>
  )
}

export default Part3_p1