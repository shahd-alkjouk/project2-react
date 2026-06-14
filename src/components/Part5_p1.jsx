import React from 'react'

const Part5_p1 = ({img,price,text}) => {
  return (
    <>
      <div>
        <img className='ta-center' src={img} alt="" />
      <div className="price">{price}</div>
      <div className="text2">{text}</div>
      </div>
    </>
  )
}

export default Part5_p1