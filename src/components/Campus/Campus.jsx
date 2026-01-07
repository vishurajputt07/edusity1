import React from 'react'
import './Campus.css'
import gallery1 from '/gallery1.jpg'
import gallery2 from '/gallery2.jpg'
import gallery3 from '/gallery3.jpg'
import gallery4 from '/gallery4.jpg'
import arrowr from '/arrowr.png'

const Campus = () => {

  return (

    <div className='campus'>
        <div className="gallery">
            <img src={gallery1} alt="" />
            <img src={gallery2} alt="" />
            <img src={gallery3} alt="" />
            <img src={gallery4} alt="" />
        </div>
        <button className='btn dark-btn'>See more here <img src={arrowr} alt="" /></button>
    </div>
  )
}

export default Campus