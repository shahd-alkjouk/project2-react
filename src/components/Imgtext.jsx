import React from 'react'

const Imgtext = ({img , text , rate }) => {
  return (
    <>
      <div className='ta-center paadd-10'>
        <img className='img-p2p1' src={img} alt="" />
      <div className="text3 mt-3">{text}</div>
      <div className="rate mt-2">{rate}</div>
      </div>
    </>
  )
}

export default Imgtext