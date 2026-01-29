import React from 'react'
import "./Signup.css"
import {Link} from 'react-router-dom'

const Signup = () => {
  return (
    <div className='addUser'>
            <h1>Sign UP</h1>
            <form className='addUserForm'>
                <div className='inputGroup'>
                        <label htmlFor="name">Name:</label>
                        <input type='text' id='name' autoComplete='off' placeholder='Enter your name'/>

                        <label htmlFor="name">Email:</label>
                        <input type='Email' id='Email' autoComplete='off' placeholder='Enter your Email'/>

                        <label htmlFor="name">Password:</label>
                        <input type='password' id='password' autoComplete='off' placeholder='Enter your Password'/>
                        <button type='submit' className='btn btn-success'>Sign Up</button>
                </div>
            </form>
            <div className='Login'>
               <p>Already have an account?</p>
               <Link to="/login" type='submit' className='btn btn-primary'>Login</Link>
            </div>
    </div>
  )
}

export default Signup