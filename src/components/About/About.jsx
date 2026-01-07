import React from 'react'
import "./About.css"
import about from '/about.jpg'
import play from '/play.png'

const About = () => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about} alt="" className='about-img' />
            <img src={play} alt="" className='play-icon' />
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>Our university is dedicated to providing exceptional education and fostering innovation. We strive to create an environment where students can grow, learn, and contribute meaningfully to society.
            </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. A quam deleniti mollitia et, consequuntur, voluptates hic amet soluta laudantium iste animi id quis temporibus doloremque deserunt neque tempora itaque enim.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat molestias dolorem quam doloribus tempore deserunt, sit dolor quisquam praesentium iure consectetur.</p>
        </div>
    </div>
  )
}

export default About