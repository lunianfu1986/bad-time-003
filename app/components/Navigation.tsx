'use client'

import Link from 'next/link'

interface NavigationProps {
  scrollTo: (id: string) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  handleSearch: () => void
}

export default function Navigation({ 
  scrollTo, 
  searchTerm, 
  setSearchTerm, 
  handleSearch 
}: NavigationProps) {
  return (
    <nav className="top-nav" role="navigation" aria-label="Main navigation">
      <div className="nav-container">
        <Link href="/" className="logo" aria-label="Bad Time Simulator Home">
          💀 Bad Time <span>Simulator</span>
        </Link>
        
        <div className="nav-links">
          <button 
            onClick={() => scrollTo('game')} 
            aria-label="Jump to game section"
            className="nav-link-btn"
          >
            Game
          </button>
          <button 
            onClick={() => scrollTo('about')}
            aria-label="Jump to about section"
            className="nav-link-btn"
          >
            About
          </button>
          <button 
            onClick={() => scrollTo('controls')}
            aria-label="Jump to controls section"
            className="nav-link-btn"
          >
            Controls
          </button>
          <button 
            onClick={() => scrollTo('modes')}
            aria-label="Jump to game modes section"
            className="nav-link-btn"
          >
            Modes
          </button>
          <button 
            onClick={() => scrollTo('attacks')}
            aria-label="Jump to attacks section"
            className="nav-link-btn"
          >
            Attacks
          </button>
          <button 
            onClick={() => scrollTo('tips')}
            aria-label="Jump to tips section"
            className="nav-link-btn"
          >
            Tips
          </button>
          <button 
            onClick={() => scrollTo('faq')}
            aria-label="Jump to FAQ section"
            className="nav-link-btn"
          >
            FAQ
          </button>
        </div>

        <div className="search-box">
          <input 
            type="search"
            placeholder="Search sections..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            aria-label="Search website sections"
          />
          <button 
            onClick={handleSearch}
            aria-label="Execute search"
          >
            🔍
          </button>
        </div>
      </div>
    </nav>
  )
}
