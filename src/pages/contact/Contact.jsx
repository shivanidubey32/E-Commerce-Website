import React from 'react'
import "./Contact.css"
function Contact() {
  return (
    <div className='contact'>
      <form action="https://formspree.io/f/xpqyyore" method='POST'>
        <input type="text"  placeholder='Enter your Name...' name='username'required/>
        <input type="text" placeholder='Email' name='email' required />
        <textarea name="message" id="" placeholder='Message' required></textarea>
        <button>Submit</button>
      </form>
    </div>

  )
}

export default Contact
