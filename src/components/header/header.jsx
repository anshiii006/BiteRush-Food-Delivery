
import React from 'react'
import './header.css'
import heroImage from '../../assets/hero.png'

const Header = () => {
  return (
    <div className="header">

      <div className="header-content">

        <span className="header-tag">
          GOOD FOOD, GOOD MOOD ✨
        </span>

        <h1>
          Cravings? <br />
          We've Got You <span>Covered!</span>
        </h1>

        <p>
          Delicious food, delivered fresh to your doorstep.
          Your favourite flavours are just a click away!
        </p>

        <button className="header-button">
          Explore Menu →
        </button>

      </div>

      <div className="header-image">
        <img src={heroImage} alt="Delicious food" />
      </div>

    </div>
  )
}

export default Header
