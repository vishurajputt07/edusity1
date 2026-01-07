import React from 'react'
import "./Programs.css"
import program1 from '/program1.jpg'
import program2 from '/program2.jpg'
import program3 from '/program3.jpg'
import programicon from '/programicon.png'

const Programs = () => {
  return (
    <div className='programs'>
       <div className="program">
        <img src={program1} alt="" />
        <div className="caption">
            <img src={programicon} alt="" />
            <p>Graduation Degree</p>
        </div>
        </div> 
        <div className="program">
        <img src={program2} alt="" />
        <div className="caption">
            <img src={programicon} alt="" />
            <p>Master Degree</p>
        </div>
        </div> 
        <div className="program">
        <img src={program3} alt="" />
        <div className="caption">
            <img src={programicon} alt="" />
            <p>Post Graduation</p>
        </div>
        </div> 

    </div>
  )
}

export default Programs