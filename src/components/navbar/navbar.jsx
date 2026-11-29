
import React, { useState } from 'react'
import './navbar.css'
import { assets } from '../../assets/assets'

const Navbar = () => {

  const [active, setActive] = useState('Home')

  const menuItems = [
    'Home',
    'Menu',
    'Mobile App',
    'Contact Us'
  ]

  const handleNavigation = (item) => {
    setActive(item)

    const sectionIds = {
      'Home': 'home',
      'Menu': 'menu',
      'Mobile App': 'app-download',
      'Contact Us': 'footer'
    }

    const section = document.getElementById(sectionIds[item])

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="navbar">

      <img
        className="logo"
        src={assets.logo}
        alt="BiteRush Logo"
        onClick={() => handleNavigation('Home')}
      />

      <ul className="navbar-menu">

        {menuItems.map((item) => (
          <li
            key={item}
            onClick={() => handleNavigation(item)}
            className={active === item ? 'active' : ''}
          >
            {item}
          </li>
        ))}

      </ul>

      <div className="navbar-right">

        <img
          src={assets.basket_icon}
          alt="Shopping Basket"
        />

        <button>Sign In</button>

      </div>

    </div>
  )
}

export default Navbar
