import React, { useState } from 'react'
import '../css/login.css'

export const Newfile = () => {

    const[action,setAction]=useState("Sign Up"); 
  return (
    <div className='container'>
        <div className='logo'>
         byopar
        </div>
        <div className='header'>
            <div className='text'>{action}</div>
            <div className='underline'></div>
            
        </div>
        <div className='imputs'>
             {action==="Login"?<div></div>:<div className='input'>
               <input type='text'placeholder='  Name'/>
            </div>}
            <div className='input'>
                <input type='email'placeholder='  E-mail Id'/>
            </div>
            <div className='input'>
                <input type='password'placeholder='  Password'/>
            </div>
        </div>
        {action==="Sign Up"?<div></div>:<div className="forget-password">lost Password?<span>Click Here</span></div>}
        <div className='submit-container'>
            <div className={action==="Login"?"submit gray":"submit"}onClick={()=>{setAction("Sign Up")}}>Sign Up</div>
            <div className={action==="Sign Up"?"submit gray":"submit"}onClick={()=>{setAction("Login")}}>Login </div>
        </div>
    </div>
  )
}
