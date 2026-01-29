import React from 'react'
import "./Login.css"
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className='addUser'>
            <h3>Sign In</h3>
            <form className='addUserForm'>
                <div className='inputGroup'>
                        
                        <label htmlFor="name">Email:</label>
                        <input type='Email' id='Email' autoComplete='off' placeholder='Enter your Email'/>

                        <label htmlFor="name">Password:</label>
                        <input type='password' id='password' autoComplete='off' placeholder='Enter your Password'/>
                        <button type='submit' className='btn btn-primary'>Login</button>
                </div>
            </form>
            <div className='Login'>
               <p>Dont't have Account?</p>
               <Link to='/' type='submit' className='btn btn-success'>Sign Up </Link>
            </div>
    </div>
  )
}

export default Login