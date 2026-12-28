import React from 'react'
import "./header.css"
import { Link } from 'react-router-dom'
export default function Header() {
  return (
    <header>
        <div className='logo'>
            <img src='./images/car(3) 1.png'/>
            <p className='cr'>Car Rental</p>
        </div>
        <div className='nav'>
            <Link to={"/"}><a>Home</a></Link>
            <Link to={"/showcards"}><a>Cards</a></Link>
            <Link to={"/register"}><a>Register</a></Link>
            <Link to={"/login"}><a>Auth</a></Link>            
            <Link to={"/addcar"}><a>add Cards</a></Link>            
        </div>
        <div className='contact'>
            <img src='./images/Icon+bg.png' />
            <span>
                <p>Need help?</p>
                <p>+996 247-1680</p>
            </span>
        </div>
    </header>
  )
}
