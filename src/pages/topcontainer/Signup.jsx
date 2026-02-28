import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase} from '../../data/supabaseClient'
import './Login.css';

// import { Link } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true)
    setError('')

    const { data,error} = await supabase.auth.signUp({
      email,
      password,
      options: {
        data:{ full_name: fullname },
      },
    });
    if (!error && data?.user) {
    await supabase.from('Sign up profiles').insert([
      {
        id: data.user.id,       // same as Supabase Auth UID
        full_name: fullname,
        email: email,
      },
    ]);
  }
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      alert('Sign Up succesfull! Please log in now with your credentials')
      navigate('/login')
    }
  }
  
  return (
    <div>
        <div className='login_background'>
      <div className='log'>
      <h1 className='log_title'>VoltCart</h1>
      <form className='form_fields' onSubmit={handleSignup}>
        <input className='inputfields' type="text" placeholder='Your Full Name'  value={fullname} onChange={(e) => setFullname(e.target.value)} required/>
        <input className='inputfields' type="text" placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className='inputfields' type="password" placeholder='Create a password' value={password} onChange={(e) => setPassword(e.target.value)} required />
        <input className='inputfields' type="password" placeholder='Confirm your password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required/>
        <button className='login_button' type='submit' disabled={loading}>{loading ? 'Signing Up...': 'Sign Up'}</button>
        {error && <p className='error_message'>{error}</p>}
        <p>Already have an account? <a className='logbutton' href="/login">Login</a></p>
        </form>
        </div>  
    </div>
    </div>
  )
}

export default Signup