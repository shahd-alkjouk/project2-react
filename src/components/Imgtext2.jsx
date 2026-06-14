import React from 'react'

const Imgtext2 = ({title,text, img}) => {
  return (
    <>
    <div className="row">
        <div className="text3">{title}</div>
        <div className="text2 col-6">{text}</div>
        <img className='col-6' src={img} alt="" />
    </div>
    </>
  )
}

export default Imgtext2