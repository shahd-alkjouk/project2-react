import React from 'react'
import { NavLink } from 'react-router'

const Links = ({hash,text1,text2}) => {
  return (
    <>
      <NavLink className='link1' to={hash}>{text1}</NavLink>
      <NavLink className='link2' to={hash}>{text2}</NavLink>
    </>
  )
}

export default Links