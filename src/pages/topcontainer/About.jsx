import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className='about-container'>
      <h1 className='tophead'>About VoltCart<hr/></h1>
      <div className='welcome'>
        <p>Welcome to <span className='voltcart'><strong>VoltCart</strong></span> — your one-stop destination for everything you love! We’re passionate about bringing you the best deals, latest trends, and high-quality products all in one place. Our mission is simple — to make online shopping faster, safer, and more enjoyable.</p>
      </div>
      <div className='mission'>
        <h2 className='missionh2'>💡Our Mission</h2>
        <p className='values-list'>At VoltCart, we believe that shopping should be a delightful experience. Our mission is to provide a seamless and personalized shopping journey for our customers. We strive to offer a diverse range of products, from everyday essentials to unique finds, all while ensuring top-notch customer service.</p>
      </div>
      <div className='values'>
        <h2 className='missionh2'>🛍️Our Values</h2>
        <ul className='values-list'>
          <li><strong>Customer-Centric:</strong> Your satisfaction is our top priority. We listen to your feedback and continuously improve our services to meet your needs.</li>
          <li><strong>Quality Assurance:</strong> We carefully curate our product selection to ensure that you receive only the best quality items.</li>
          <li><strong>Innovation:</strong> We embrace technology and innovation to enhance your shopping experience and make it more convenient.</li>
          <li><strong>Sustainability:</strong> We are committed to promoting sustainable practices and offering eco-friendly products whenever possible.</li>
        </ul>
      </div>
      <div className='team'>
        <h2 className='missionh2'>Meet the Team</h2>
        <p className='values-list'>Behind VoltCart is a dedicated team of professionals who are passionate about e-commerce and customer satisfaction. From our tech wizards to our customer service heroes, everyone at VoltCart is committed to making your shopping experience exceptional.</p>
      </div>
      <div className='contact'>
        <h2 className='missionh2'>📧Get in touch</h2>
        <p className='values-list'>We’d love to hear from you! Whether you have questions, feedback, or just want to say hello, feel free to reach out to us at <a href="mailto:support@voltcart.com">support@voltcart.com</a>.</p>
      </div>
    </div>
  )
}

export default About