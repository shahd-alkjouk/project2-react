import React from 'react'
import Card from 'react-bootstrap/Card';

const ImgOverlay = ({img,text,title,button,text2,title2}) => {
  return (
    <>
    <Card>
      <Card.Img src={img} alt="Card image" />
      <Card.ImgOverlay>
        <div className="title1  ">{text}</div>
        <div className="title-over ">{text2}</div>
        <div className="title1-span ">{title}</div>
        <div className="title-over-span ">{title2}</div>
        <button className='learn mt-3'>{button}</button>
      </Card.ImgOverlay>
    </Card>
    </>
  )
}

export default ImgOverlay