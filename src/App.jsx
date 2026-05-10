import { useEffect, useRef, useState } from 'react'
import './App.css'

const CONFETTI_COLORS = ['#ff6eb4','#ffe066','#c084fc','#86efac','#7dd3fc','#ff3d7f','#ffb347','#fff']

function random(min, max) {
  return Math.random() * (max - min) + min
}

function Confetti() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let pieces = []

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 120; i++) {
      pieces.push({
        x: random(0, window.innerWidth),
        y: random(-window.innerHeight, 0),
        r: random(6, 14),
        d: random(1.5, 4),
        color: CONFETTI_COLORS[Math.floor(random(0, CONFETTI_COLORS.length))],
        tilt: random(-10, 10),
        tiltAngle: 0,
        tiltSpeed: random(0.05, 0.12),
        shape: Math.random() > 0.5 ? 'circle' : 'rect',
        opacity: random(0.7, 1)
      })
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pieces.forEach(p => {
        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.fillStyle = p.color
        ctx.translate(p.x, p.y)
        ctx.rotate((p.tilt * Math.PI) / 180)
        if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.r, 0, 2 * Math.PI)
          ctx.fill()
        } else {
          ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.5)
        }
        ctx.restore()
      })
    }

    function update() {
      pieces.forEach(p => {
        p.y += p.d
        p.tiltAngle += p.tiltSpeed
        p.tilt = Math.sin(p.tiltAngle) * 12
        if (p.y > window.innerHeight) {
          p.y = -14
          p.x = random(0, window.innerWidth)
        }
      })
    }

    function loop() {
      draw()
      update()
      animId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  )
}

function FloatingHearts() {
  const hearts = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${random(2, 96)}%`,
    animDuration: `${random(4, 9)}s`,
    animDelay: `${random(0, 6)}s`,
    size: `${random(18, 36)}px`,
    emoji: ['💖','💗','🌸','✨','🎀','💝','🌟','🎊','💕'][Math.floor(random(0, 9))]
  }))

  return (
    <div className="hearts-container">
      {hearts.map(h => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: h.animDuration,
            animationDelay: h.animDelay
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}

export default function App() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [visible, setVisible] = useState(false)
  const [currentImg, setCurrentImg] = useState(0)

  const images = [
    '/assets/img1.jpeg',
    '/assets/img2.jpeg',
    '/assets/img3.jpeg',
  ]

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  // Auto slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImg(prev => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleStart = () => {
    setStarted(true)
    if (audioRef.current) {
      audioRef.current.play().catch(() => {})
      setPlaying(true)
    }
  }

  const toggleMusic = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play().catch(() => {})
      setPlaying(true)
    }
  }

  return (
    <div className={`app ${visible ? 'app--visible' : ''}`}>
      <Confetti />
      <FloatingHearts />

      <audio ref={audioRef} src="/assets/song.mp3" loop />

      {/* Start Screen */}
      {!started && (
        <div className="start-screen">
          <div className="start-card">
            <div className="start-emoji">🎂</div>
            <h1 className="start-title">Ek Special Surprise Hai!</h1>
            <p className="start-sub">Minidol ke liye ❤️</p>
            <button className="start-btn" onClick={handleStart}>
               Open Surprise
            </button>
          </div>
        </div>
      )}

      {/* Main Birthday Page */}
      {started && (
        <div className="main-page">

          {/* Music Toggle */}
          <button className="music-btn" onClick={toggleMusic} title="Toggle Music">
            {playing ? '🎵' : '🔇'}
          </button>

          {/* Header */}
          <div className="header-section">
            <div className="stars-row">✨ 🌟 ✨ 🌟 ✨</div>
            <h1 className="main-title">Happy Birthday</h1>
            <h2 className="name-title">Minidol! 🎀</h2>
            <p className="bhai-msg">Tumhare Bhai Ki Taraf Se 💝</p>
          </div>

          {/* Cake Animation */}
          <div className="cake-section">
            <div className="cake-glow"></div>
            <img
              src="/assets/cake.gif"
              alt="Birthday Cake"
              className="cake-gif"
            />
            <p className="cake-text">🕯️ Make a wish! 🕯️</p>
          </div>

          {/* Photos Section */}
          <div className="photos-section">
            <h3 className="photos-title">Meri Piyaari Behan 💖</h3>
            <div className="photo-slideshow">
              {images.map((src, i) => (
                <div
                  key={i}
                  className={`photo-frame ${i === currentImg ? 'photo-frame--active' : ''}`}
                >
                  <img src={src} alt={`Minidol ${i + 1}`} className="photo-img" />
                </div>
              ))}
            </div>
            <div className="dots-row">
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === currentImg ? 'dot--active' : ''}`}
                  onClick={() => setCurrentImg(i)}
                />
              ))}
            </div>
          </div>

          {/* Message from Bhai */}
          <div className="message-section">
            <div className="message-card">
              <div className="message-icon">💌</div>
              <h3 className="message-heading">Mere Dil Ki Baat</h3>
              <p className="message-text">
                Meri pyaari Minidol,<br /><br />
                Aaj tumhara birthday hai aur tum itni special ho!
                Tum meri zindagi mein sunshine laati ho ☀️<br /><br />
                Tum jitni bhi badi hoti jao, mere liye hamesha
                meri choti si gudiya rahogi 🎀<br /><br />
                Allah tumhe hamesha khush rakhe, tumhara har sapna
                pura ho, aur tum hamesha muskurati raho 😊<br /><br />
                <strong>Tumhara Bhai ❤️</strong>
              </p>
            </div>
          </div>

          {/* Footer Wish */}
          <div className="footer-section">
            <div className="balloon-row">🎈 🎊 🎈 🎊 🎈</div>
            <p className="footer-text">Happy Birthday Minidol!</p>
            <p className="footer-sub">May all your dreams come true 🌟</p>
            <div className="balloon-row">🌸 💖 🌸 💖 🌸</div>
          </div>

        </div>
      )}
    </div>
  )
}
