
import React, { useState } from 'react'
import './exploreMenu.css'
import { assets } from '../../assets/assets'

const moodList = [
    { name: 'All', emoji: '🍽️', subtitle: 'Everything tasty' },
    { name: 'Cheesy', emoji: '🧀', subtitle: 'Extra cheese please' },
    { name: 'Spicy', emoji: '🌶️', subtitle: 'Bring the heat' },
    { name: 'Sweet', emoji: '🍰', subtitle: 'Sugar cravings' },
    { name: 'Comfort', emoji: '🍔', subtitle: 'Feel-good food' },
    { name: 'Healthy', emoji: '🥗', subtitle: 'Fresh bites' }
]

const foodItems = [
    {
        image: assets.menu1,
        name: 'Crispy Chilli Bites',
        description: 'Crunchy, spicy and full of flavour!',
        category: ['Spicy', 'Comfort']
    },
    {
        image: assets.menu2,
        name: 'Veg Hakka Noodles',
        description: 'Wok-tossed noodles with fresh veggies.',
        category: ['Spicy', 'Comfort']
    },
    {
        image: assets.menu3,
        name: 'Veg Fried Rice',
        description: 'Fluffy rice tossed with colourful veggies.',
        category: ['Comfort', 'Healthy']
    },
    {
        image: assets.menu4,
        name: 'Crispy Chow Mein',
        description: 'A crunchy noodle treat with bold flavours.',
        category: ['Spicy']
    },
    {
        image: assets.menu5,
        name: 'Paneer Noodle Bowl',
        description: 'Noodles loaded with delicious paneer.',
        category: ['Cheesy', 'Comfort']
    },
    {
        image: assets.menu6,
        name: 'Steamed Momos',
        description: 'Soft dumplings with a tasty filling.',
        category: ['Comfort', 'Healthy']
    },
    {
        image: assets.menu7,
        name: 'Chilli Potato',
        description: 'Crispy potatoes tossed in spicy sauce.',
        category: ['Spicy']
    },
    {
        image: assets.menu8,
        name: 'Special Veg Thali',
        description: 'A complete Indian meal on one plate.',
        category: ['Comfort', 'Healthy']
    },
    {
        image: assets.menu9,
        name: 'Masala Dosa',
        description: 'Golden crispy dosa served with chutney.',
        category: ['Comfort']
    },
    {
        image: assets.menu10,
        name: 'Pepperoni Pizza',
        description: 'Cheesy pizza with delicious toppings.',
        category: ['Cheesy', 'Comfort']
    }
]

const ExploreMenu = () => {

    // Selected mood state
    const [selectedMood, setSelectedMood] = useState('All')

    // Filter food according to selected mood
    const filteredFoodItems = selectedMood === 'All'
        ? foodItems
        : foodItems.filter(food =>
            food.category.includes(selectedMood)
        )

    return (
        <section className="explore-menu" id="menu">

            <div className="explore-heading">
                <span className="explore-tag">
                    YOUR CRAVING, YOUR RULES
                </span>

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
                        <span className="mood-emoji">
                            {mood.emoji}
                        </span>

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

            <h2 className="food-title">Popular Bites 🍔</h2>

            <div className="food-grid">

                {filteredFoodItems.length > 0 ? (

                    filteredFoodItems.map((food) => (
                        <div className="food-card" key={food.name}>

                            <img
                                src={food.image}
                                alt={food.name}
                            />

                            <div className="food-info">
                                <h3>{food.name}</h3>
                                <p>{food.description}</p>
                            </div>

                        </div>
                    ))

                ) : (
                    <p className="empty-message">
                        No sweet treats added yet! 🍰
                    </p>
                )}

            </div>

        </section>
    )
}

export default ExploreMenu
