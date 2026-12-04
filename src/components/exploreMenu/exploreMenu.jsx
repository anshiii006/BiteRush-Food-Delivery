
import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import './exploreMenu.css'

const moodList = [
    { name: 'All', emoji: '🍽️', subtitle: 'Everything tasty' },
    { name: 'Cheesy', emoji: '🧀', subtitle: 'Extra cheese please' },
    { name: 'Spicy', emoji: '🌶️', subtitle: 'Bring the heat' },
    { name: 'Sweet', emoji: '🍰', subtitle: 'Sugar cravings' },
    { name: 'Comfort', emoji: '🍔', subtitle: 'Feel-good food' },
    { name: 'Healthy', emoji: '🥗', subtitle: 'Fresh bites' },
]
const foodItems = [
    assets.menu1,
    assets.menu2,
    assets.menu3,
    assets.menu4,
    assets.menu5,
    assets.menu6,
    assets.menu7,
    assets.menu8,
    assets.menu9,
    assets.menu10
]
const ExploreMenu = () => {

    const [selectedMood, setSelectedMood] = useState('All')

    return (
        <section className="explore-menu" id="explore-menu">

            <div className="explore-heading">
                <span className="explore-tag">YOUR CRAVING, YOUR RULES</span>
                <h2>What's your <span>food mood?</span></h2>
                <p>Pick a vibe. We'll find your bite.</p>
            </div>

            <div className="mood-list">
                {moodList.map((mood) => (
                    <div
                        key={mood.name}
                        onClick={() => setSelectedMood(mood.name)}
                        className={`mood-card ${
                            selectedMood === mood.name ? 'selected' : ''
                        }`}
                    >
                        <span className="mood-emoji">{mood.emoji}</span>
                        <h3>{mood.name}</h3>
                        <p>{mood.subtitle}</p>
                    </div>
                ))}
            </div>

            <p className="selected-message">
                {selectedMood === 'All'
                    ? 'Explore all your favourite bites! 🍟'
                    : `Showing the ${selectedMood.toLowerCase()} mood! ✨`}
            </p>
<div className="food-grid">

    {foodItems.map((image, index) => (

        <div className="food-card" key={index}>

            <img
                src={image}
                alt={`Food ${index + 1}`}
            />

            <h3>Food Item {index + 1}</h3>

        </div>

    ))}

</div>
        </section>
    )
}

export default ExploreMenu
