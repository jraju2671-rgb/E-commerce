import React, { useState } from 'react'
import { supabase } from '../../data/supabaseClient' // adjust the path based on your folder structure
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Submitting...')

    const { name, email, message } = formData

    // Insert data into Supabase
    const { data, error } = await supabase
      .from('contacts')
      .insert([{ name, email, message }]).select()

    if (error) {
      console.error('Error inserting data:', error)
      setStatus(' Something went wrong. Please try again.')
    } else {
      console.log('Data inserted successfully:', data)
      setStatus('✅ Thank you! Your message has been sent.')
      setFormData({ name: '', email: '', message: '' })
    }
  }

  return (
    <div className='main'>
    <div className='top'>
      <h1 className='tophead'>Contact Us<hr/></h1>
      <div className='contact-container'>
        <h2 className='contacth2'>We'd Love to Hear From You!</h2>
        <p className='contactp'>
          At VoltCart, we're committed to providing you with the best shopping experience possible.
          If you have any questions, feedback, or need assistance, our dedicated customer support team is here to help!
        </p>

        <div className='contact-details'>
          <p><strong>Email:</strong> <a href="mailto:support@voltcart.com">support@voltcart.com</a></p>
          <p><strong>Phone:</strong> +91 99887 76655</p>
          <p><strong>Address:</strong> 123 Volt Street, Bangalore, KA 562125, India</p>
          </div>
          </div>
<div className='forminputs'>
          <form className='inputs' onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className='inputfield'
              required
            /><br/>

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className='inputfield'
              required
            /><br/>

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className='textareafield'
              required
            ></textarea><br/>

            <button type="submit" className='submitbtn'>Submit</button>
          </form>

          {status && <p className='status'>{status}</p>}
          </div>

        </div>
          <div className='copyrights_container'>
          <p className='copyrights'>&copy; 2025 VoltCart. All rights reserved.</p>
            
          </div>
        </div>
      
    
  )
}

export default Contact
