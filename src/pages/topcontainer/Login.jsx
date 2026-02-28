import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import  './Login.css';
import { supabase } from '../../data/supabaseClient';
const Login = () => {
  const navigate= useNavigate()
  const [ email, setEmail]=useState('')
  const [password, setPassword]= useState('')
  const [error, setError]= useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    const {data, error} = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error){
      setError(error.message)
    } else{
      setError('')
      console.log('User Logged in:',data.user)
      navigate('/')
    }
    }
  

  return (
    <div className='login_background'>
      <div className='log'>
      <h1 className='log_title'>VoltCart</h1>
      <form className='form_fields' onSubmit={handleLogin}>
        <input className='inputfields' type="text" placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)}required />
        <input className='inputfields' type="password" placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)}required />
        <button className='login_button' type="submit">Login</button>
        {error && <p className='error_text'>{error}</p>}
        <p>Don't have an account? <Link className='logbutton' to="/signup">Sign up</Link></p>
      </form>
      </div>
    </div>
  )
}

export default Login