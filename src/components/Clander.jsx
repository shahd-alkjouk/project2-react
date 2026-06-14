import React from 'react'

const Clander = ({numCaland , daysCaland }) => {
  return (
    <>
    <div className="caland">
        <div className="num-caland ta-center">{numCaland}</div>
        <div className="days-caland ta-center">{daysCaland}</div>
    </div>
    </>
  )
}

export default Clander