import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaLeaf } from 'react-icons/fa'
import { MdNaturePeople } from 'react-icons/md'
import { GiHerbsBundle, GiMedicines } from 'react-icons/gi'

const navLinks = [
  { path:'/',           label:'Home',         icon:FaLeaf         },
  { path:'/diagnosis',  label:'AI Diagnosis', icon:MdNaturePeople },
  { path:'/remedies',   label:'Remedies',     icon:GiHerbsBundle  },
  { path:'/nutrition',  label:'Nutrition',    icon:GiMedicines    },
  { path:'/conditions', label:'Conditions',   icon:GiMedicines    },
]

const Navbar = () => {
  const [isOpen,   setIsOpen]   = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* ── Top Announcement Bar ── */}
      <div style={{
        width:        '100%',
        background:   'rgba(45,80,22,0.8)',
        borderBottom: '1px solid rgba(74,124,47,0.3)',
        padding:      '0.5rem 0'
      }}>
        <div className="container-fix" style={{ textAlign:'center' }}>
          <p style={{
            color:      'var(--gold)',
            fontFamily: 'Dancing Script, cursive',
            fontSize:   '0.95rem'
          }}>
            "When diet is correct, medicine is of no need;
            when diet is incorrect, medicine is of no use." — Ayurvedic Proverb
          </p>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav style={{
        position:       'sticky',
        top:            0,
        zIndex:         50,
        background:     scrolled ? 'rgba(6,15,3,0.97)' : 'rgba(6,15,3,0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom:   '1px solid rgba(74,124,47,0.2)',
        boxShadow:      scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
        transition:     'all 0.3s ease'
      }}>
        <div className="container-fix" style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          paddingTop:     '0.75rem',
          paddingBottom:  '0.75rem'
        }}>

          {/* ── Logo ── */}
          <Link to="/" style={{
            display:        'flex',
            alignItems:     'center',
            gap:            '0.75rem',
            textDecoration: 'none'
          }}>
            <div style={{
              width:          '40px',
              height:         '40px',
              borderRadius:   '50%',
              background:     'linear-gradient(135deg,#2D5016,#4A7C2F)',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              flexShrink:     0,
              transition:     'transform 0.3s ease'
            }}>
              <FaLeaf style={{ color:'#fff', fontSize:'1rem' }} />
            </div>
            <div>
              <h1 style={{
                fontFamily:           'Playfair Display, serif',
                fontSize:             '1.25rem',
                fontWeight:           700,
                background:           'linear-gradient(135deg,#4A7C2F,#C8A84B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                margin:               0,
                lineHeight:           1.2
              }}>
                NutriCure
              </h1>
              <p style={{
                color:      'var(--muted)',
                fontSize:   '0.65rem',
                margin:     0,
                lineHeight: 1.2
              }}>
                Nature's Healing Intelligence
              </p>
            </div>
          </Link>

          {/* ── Desktop Navigation Links ── */}
          <div style={{
            display:    'none',
            alignItems: 'center',
            gap:        '0.25rem'
          }} className="desktop-nav">
            {navLinks.map(({ path, label, icon:Icon }) => {
              const active = location.pathname === path
              return (
                <Link key={path} to={path}
                  style={{
                    display:        'flex',
                    alignItems:     'center',
                    gap:            '0.5rem',
                    padding:        '0.5rem 1rem',
                    borderRadius:   '50px',
                    fontSize:       '0.875rem',
                    fontWeight:     500,
                    textDecoration: 'none',
                    transition:     'all 0.2s ease',
                    background:     active ? 'rgba(74,124,47,0.25)' : 'transparent',
                    color:          active ? '#7CB95A' : 'var(--muted)',
                    border:         active
                      ? '1px solid rgba(74,124,47,0.4)'
                      : '1px solid transparent'
                  }}>
                  <Icon style={{ fontSize:'0.75rem' }} />
                  {label}
                </Link>
              )
            })}
          </div>

          {/* ── Desktop CTA Button ── */}
          <div style={{ display:'none' }} className="desktop-cta">
            <Link to="/diagnosis" className="btn-gold"
              style={{
                display:    'inline-flex',
                alignItems: 'center',
                gap:        '0.5rem',
                padding:    '0.6rem 1.5rem',
                fontSize:   '0.875rem'
              }}>
              <MdNaturePeople /> Start Diagnosis
            </Link>
          </div>

          {/* ── Mobile Menu Button ── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background:   'rgba(74,124,47,0.1)',
              border:       'none',
              borderRadius: '8px',
              padding:      '0.5rem',
              cursor:       'pointer',
              color:        'var(--text)',
              fontSize:     '1.25rem',
              display:      'flex',
              alignItems:   'center',
              justifyContent:'center'
            }}
            className="mobile-menu-btn">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity:0, height:0 }}
              animate={{ opacity:1, height:'auto' }}
              exit={{   opacity:0, height:0 }}
              style={{
                borderTop: '1px solid rgba(74,124,47,0.2)',
                overflow:  'hidden'
              }}>
              <div className="container-fix" style={{ paddingTop:'1rem', paddingBottom:'1rem' }}>
                <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                  {navLinks.map(({ path, label, icon:Icon }) => (
                    <Link key={path} to={path}
                      onClick={() => setIsOpen(false)}
                      style={{
                        display:        'flex',
                        alignItems:     'center',
                        gap:            '0.75rem',
                        padding:        '0.75rem 1rem',
                        borderRadius:   '12px',
                        textDecoration: 'none',
                        color:          'var(--text)',
                        background:     location.pathname === path
                          ? 'rgba(74,124,47,0.2)'
                          : 'transparent',
                        transition:     'all 0.2s ease'
                      }}>
                      <Icon style={{ color:'var(--gold)' }} />
                      {label}
                    </Link>
                  ))}
                  <Link to="/diagnosis"
                    onClick={() => setIsOpen(false)}
                    className="btn-gold"
                    style={{
                      marginTop:      '0.5rem',
                      textAlign:      'center',
                      fontSize:       '0.875rem',
                      textDecoration: 'none',
                      display:        'flex',
                      alignItems:     'center',
                      justifyContent: 'center',
                      gap:            '0.5rem'
                    }}>
                    <MdNaturePeople /> Start Free Diagnosis
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Responsive Styles ── */}
      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav  { display: flex !important;  }
          .desktop-cta  { display: block !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  )
}

export default Navbar