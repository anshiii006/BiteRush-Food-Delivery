
import React, { useState } from 'react'
import './exploreMenu.css'

const menuList = [
    { name: 'All', icon: '🍽️' },
    { name: 'Pizza', icon: '🍕' },
    { name: 'Burger', icon: '🍔' },
    { name: 'Rolls', icon: '🌯' },
    { name: 'Sandwich', icon: '🥪' },
    { name: 'Biryani', icon: '🍛' },
    { name: 'Pasta', icon: '🍝' },
    { name: 'Desserts', icon: '🍰' },
    { name: 'Drinks', icon: '🥤' }
]

const ExploreMenu = () => {

    const [category, setCategory] = useState('All')

    return (
        <div className="explore-menu">

            <h2>Explore Our Menu</h2>

            <p className="explore-menu-text">
                Discover delicious dishes made for every craving.
                Choose your favourite and let the food adventure begin!
            </p>

            <div className="explore-menu-list">

                {menuList.map((item, index) => {
                    return (
                        <div
                            onClick={() => setCategory(item.name)}
                            key={index}
                            className="explore-menu-item"
                        >

                            <div className={`category-icon ${category === item.name ? 'active' : ''}`}>
                                <span>{item.icon}</span>
                            </div>

                            <p>{item.name}</p>

                        </div>
                    )
                })}

            </div>

            <hr />

        </div>
    )
}

export default ExploreMenu
