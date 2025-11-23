'use client'

import Link from 'next/link'
import { useState, useCallback, useEffect } from 'react'
import Navigation from './components/Navigation'
import GameContainer from './components/GameContainer'
import Footer from './components/Footer'
import { attacks } from './utils/constants'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 加载超时处理
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false)
        setError('Game loading timeout. Please refresh the page.')
      }
    }, 20000) // 20秒超时

    return () => clearTimeout(timeout)
  }, [isLoading])

  // 监听全屏变化
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const reloadGame = useCallback(() => {
    setIsLoading(true)
    setError(null)
    const iframe = document.getElementById('gameFrame') as HTMLIFrameElement
    if (iframe) {
      iframe.src = iframe.src
    }
  }, [])

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // 添加高亮效果
      el.classList.add('highlight-section')
      setTimeout(() => el.classList.remove('highlight-section'), 2000)
    }
  }, [])

  const handleSearch = useCallback(() => {
    if (!searchTerm) return
    
    // 模糊搜索支持
    const sections = ['game', 'about', 'controls', 'modes', 'attacks', 'tips', 'faq']
    const normalizedSearch = searchTerm.toLowerCase().trim()
    
    const match = sections.find(section => 
      section.includes(normalizedSearch) || normalizedSearch.includes(section)
    )
    
    if (match) {
      scrollTo(match)
      setSearchTerm('')
    } else {
      alert('Section not found. Try: Game, About, Controls, Modes, Attacks, Tips, or FAQ')
    }
  }, [searchTerm, scrollTo])

  const toggleFullscreen = useCallback(async () => {
    try {
      const gameContainer = document.getElementById('game-container')
      if (!gameContainer) return

      if (!document.fullscreenElement) {
        await gameContainer.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (error) {
      console.error('Fullscreen error:', error)
      // 降级到CSS全屏
      setIsFullscreen(!isFullscreen)
    }
  }, [isFullscreen])

  return (
    <>
      <Navigation 
        scrollTo={scrollTo}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
      />

      <main id="main-content" className="container">
        <GameContainer 
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          isFullscreen={isFullscreen}
          toggleFullscreen={toggleFullscreen}
          reloadGame={reloadGame}
          error={error}
        />

        {/* About Section */}
        <section id="about" className="content-section">
          <h2>About Bad Time Simulator</h2>
          <p>
            Bad Time Simulator is an intense browser-based recreation of the legendary Sans boss fight from Undertale. 
            This game requires exceptional agility and control skills to beat Sans - one of gaming's most challenging final bosses. 
            Your mission is to keep your heart (soul) from being hurt by Sans' devastating attacks while finding opportunities to strike back.
          </p>
          <p>
            Experience the iconic soundtrack "Megalovania" combined with "Monty on the Run" themes, creating an 
            intense rhythm that perfectly matches the fast-paced action. This unique audio experience will keep your 
            adrenaline pumping throughout the entire battle.
          </p>
          
          <div className="info-box warning">
            <h4>⚠️ Difficulty Warning</h4>
            <p>
              This is an extremely difficult game that will test even veteran gamers. Control skills, pattern recognition, 
              and quick reflexes are essential. Remember: Don't trust Sans' friendly demeanor - he can instantly defeat you 
              when you let your guard down!
            </p>
          </div>

          <h3>Who is Sans?</h3>
          <p>
            Sans is the iconic skeleton character from Undertale, recognizable by his blue jacket and laid-back attitude. 
            Despite his friendly appearance, Sans is the game's ultimate challenge - a final boss with terrifying abilities. 
            He can manipulate bones, summon devastating Gaster Blasters (dragon skull lasers), control gravity, and utilize 
            teleportation. In Bad Time Simulator, Sans pulls out all the stops to defeat you.
          </p>
        </section>

        {/* Controls Section */}
        <section id="controls" className="content-section">
          <h2>How to Play - Game Controls</h2>
          
          <div className="feature-grid">
            <div className="feature-card">
              <h4>⬆️⬇️⬅️➡️ Arrow Keys</h4>
              <p>Move your soul (red heart) in any direction to dodge Sans' deadly attacks</p>
            </div>
            <div className="feature-card">
              <h4>Z Key</h4>
              <p>Confirm selections in menus / Execute attacks during battle</p>
            </div>
            <div className="feature-card">
              <h4>X Key</h4>
              <p>Cancel current operation / Go back in menus</p>
            </div>
            <div className="feature-card">
              <h4>C Key</h4>
              <p>Open the battle menu to access items and options</p>
            </div>
          </div>

          <h3>Soul Modes Explained</h3>
          <p>
            Master both soul modes to survive! Your heart will switch between these modes during battle, 
            requiring quick adaptation to different movement mechanics:
          </p>
          
          <div className="feature-grid">
            <div className="feature-card">
              <h4>🔵 Blue Soul Mode (Gravity Mode)</h4>
              <p>
                Your heart is affected by gravity and can jump. Hold arrow keys to control jump height and direction. 
                This mode requires precise timing to avoid ground-based bone attacks while navigating platforms.
              </p>
            </div>
            <div className="feature-card">
              <h4>❤️ Red Soul Mode (Free Movement)</h4>
              <p>
                The default mode offering complete 360-degree freedom of movement. Your heart can float freely, 
                allowing for quick dodges in any direction - essential for surviving complex bullet hell patterns.
              </p>
            </div>
          </div>

          <div className="info-box">
            <h4>⚔️ Sans' Signature Attacks</h4>
            <p><strong>Gaster Blasters:</strong> Massive dragon skulls that fire devastating laser beams. Watch for the jaw opening animation!</p>
            <p><strong>Bone Attacks:</strong> Projectile bones come from all directions - white bones hurt on contact, blue bones only hurt if you're moving.</p>
            <p><strong>Gravity Manipulation:</strong> Sans can flip gravity, throwing you in different directions across the battle box.</p>
            <p><strong>Platform Sequences:</strong> Navigate moving platforms while dodging bones in Blue Soul mode.</p>
          </div>
        </section>

        {/* Game Modes Section */}
        <section id="modes" className="content-section">
          <h2>Game Modes</h2>
          <p>
            Choose from multiple game modes to match your skill level or practice specific challenges. 
            Each mode offers a unique way to experience the Sans fight:
          </p>
          
          <div className="feature-grid">
            <div className="feature-card">
              <h4>🎮 Normal Mode</h4>
              <p>
                The complete Sans fight experience featuring all 24 attacks across two intense phases. 
                This is the authentic Undertale Genocide Route battle - the ultimate challenge!
              </p>
            </div>
            <div className="feature-card">
              <h4>📚 Practice Mode</h4>
              <p>
                Practice specific attack patterns without starting from the beginning. Perfect for mastering 
                difficult sections or learning attack rhythms before attempting the full fight.
              </p>
            </div>
            <div className="feature-card">
              <h4>♾️ Endless Mode</h4>
              <p>
                Test your endurance! Face endless waves of randomized attacks and see how long you can survive. 
                Compete for the highest survival time!
              </p>
            </div>
            <div className="feature-card">
              <h4>🎯 Single Attack Mode</h4>
              <p>
                Experience any specific attack from the battle, even the later ones you haven't reached yet. 
                Great for studying advanced attack patterns.
              </p>
            </div>
            <div className="feature-card">
              <h4>🛠️ Custom Attack Mode</h4>
              <p>
                Create your own custom attack sequences and patterns! Design unique challenges and test your skills 
                against combinations not found in the original game.
              </p>
            </div>
          </div>
        </section>

        {/* Attacks Section */}
        <section id="attacks" className="content-section">
          <h2>Sans' 24 Attack Patterns</h2>
          <p>
            Sans has 24 distinct attack patterns divided into two phases. The second phase features significantly 
            harder attacks with faster speeds and more complex patterns. Learning to recognize and counter each 
            attack is key to victory!
          </p>
          
          <h3>Phase One - Introduction (13 Attacks)</h3>
          <div className="attack-list">
            {attacks.phase1.map((attack, index) => (
              <div key={index} className="attack-item">
                <span className="attack-number">{index + 1}</span>
                {attack}
              </div>
            ))}
          </div>

          <h3>Phase Two - Final Challenge (11 Harder Attacks)</h3>
          <div className="attack-list">
            {attacks.phase2.map((attack, index) => (
              <div key={index} className="attack-item phase-2">
                <span className="attack-number">{index + 14}</span>
                {attack}
              </div>
            ))}
          </div>
        </section>

        {/* Tips Section */}
        <section id="tips" className="content-section">
          <h2>Pro Tips & Winning Strategies</h2>
          
          <h3>Understanding the Battle System</h3>
          <p>
            Your soul (heart) is your life force - if it's destroyed, you lose. Sans attacks relentlessly with minimal 
            breaks between patterns. Stay focused, watch for attack telegraphs, and react quickly. Every frame counts 
            in this pixel-perfect bullet hell battle!
          </p>

          <h3>Health Management Strategy</h3>
          <p>
            The battle menu contains four options: Fight, Act, Item, and Mercy. Your inventory includes crucial healing items. 
            Use them strategically - don't waste powerful heals when you only need minor recovery!
          </p>
          
          <div className="feature-grid">
            <div className="feature-card">
              <h4>🥩 Steak</h4>
              <p>Restores a moderate amount of health. Good for mid-battle recovery.</p>
            </div>
            <div className="feature-card">
              <h4>📖 Legendary Hero</h4>
              <p>Major HP restoration - save this for critical moments in phase 2!</p>
            </div>
            <div className="feature-card">
              <h4>📄 Face Steak</h4>
              <p>Additional recovery option. Use wisely as items are limited.</p>
            </div>
            <div className="feature-card">
              <h4>⚡ Instant Noodles</h4>
              <p>Quick healing option. Better when used at full speed (outside battle menu).</p>
            </div>
          </div>

          <h3>How to Win the Battle</h3>
          <p>
            Sans seems invincible, but he has a weakness: stamina. After his "special attack" (where he falls asleep), 
            you'll get your chance to strike. However, this is a trap! If you attack while he's sleeping, he'll wake up 
            and you'll have to survive more attacks. The secret is to wait patiently until the battle truly ends.
          </p>

          <div className="info-box success">
            <h4>🎬 Victory & The Ending</h4>
            <p>
              When you finally defeat Sans, the battle ends with a powerful cinematic moment. Your soul will disappear, 
              and you'll face the consequences of your actions in this dark timeline. This is the "bad time" the title 
              promised - victory comes with a heavy price.
            </p>
          </div>

          <h3>Advanced Techniques</h3>
          <div className="tips-list">
            <div className="tip-item">
              <h4>🎯 Pattern Recognition</h4>
              <p>Each attack has tells and patterns. Memorize them to react instinctively.</p>
            </div>
            <div className="tip-item">
              <h4>⚡ Minimal Movement</h4>
              <p>Don't over-dodge! Small, precise movements are safer than wild reactions.</p>
            </div>
            <div className="tip-item">
              <h4>🧘 Stay Calm</h4>
              <p>Panic leads to mistakes. Breathe, focus, and trust your practice.</p>
            </div>
            <div className="tip-item">
              <h4>📖 Learn from Failure</h4>
              <p>Every death teaches you something. Analyze what went wrong and adapt.</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="content-section">
          <h2>Frequently Asked Questions</h2>
          
          <div className="faq-list">
            <div className="faq-item">
              <h3>Is Bad Time Simulator free to play?</h3>
              <p>
                Yes! Bad Time Simulator is completely free to play in your web browser. No downloads, 
                no registration, and no hidden costs. Just click and start playing!
              </p>
            </div>

            <div className="faq-item">
              <h3>Do I need to play Undertale first?</h3>
              <p>
                While playing Undertale enhances the experience with context and emotional impact, it's not 
                required. Bad Time Simulator works as a standalone challenge for anyone who loves difficult 
                boss battles and bullet hell games.
              </p>
            </div>

            <div className="faq-item">
              <h3>Can I play on mobile devices?</h3>
              <p>
                The game is optimized for desktop browsers with keyboard controls. While it may load on mobile 
                devices, the touch controls are not ideal for the precision required. We recommend playing on 
                a computer for the best experience.
              </p>
            </div>

            <div className="faq-item">
              <h3>How long does it take to beat Sans?</h3>
              <p>
                For most players, it takes many attempts over several hours or even days to defeat Sans. 
                The fight typically lasts 5-10 minutes per attempt if you survive to the end. Don't get 
                discouraged - persistence pays off!
              </p>
            </div>

            <div className="faq-item">
              <h3>Are there any cheats or easy modes?</h3>
              <p>
                Bad Time Simulator maintains the original difficulty without easy modes. However, you can 
                use Practice Mode to master individual attacks before attempting the full battle. This is 
                the "intended" way to improve without compromising the challenge.
              </p>
            </div>

            <div className="faq-item">
              <h3>What makes this different from other Sans simulators?</h3>
              <p>
                This simulator focuses on accuracy and authenticity, replicating the original Undertale 
                fight as closely as possible. We've carefully recreated attack patterns, timing, and 
                mechanics to provide the most faithful Sans experience available in a browser.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
