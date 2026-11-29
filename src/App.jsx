
import React from 'react'
import Navbar from './components/navbar/navbar'
import Header from './components/header/header'
import ExploreMenu from './components/exploreMenu/exploreMenu'

function App() {
  return (
    <div className="app">

      <div id="home">
        <Navbar />
        <Header />
      </div>

      <div id="menu">
        <ExploreMenu />
      </div>

      <div id="app-download">
        {/* Mobile App section will be added later */}
      </div>

      <div id="footer">
        {/* Footer will be added in Step 2 */}
      </div>

    </div>
  )
}

export default App
