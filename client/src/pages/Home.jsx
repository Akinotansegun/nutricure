import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaLeaf, FaArrowRight, FaStar, FaUsers,
  FaHeart, FaFlask, FaSeedling
} from 'react-icons/fa'
import { MdNaturePeople } from 'react-icons/md'
import { GiHerbsBundle, GiMedicines, GiFruitBowl } from 'react-icons/gi'
import { getRemedies, getAllConditions } from '../services/api'

// ── Hero Slides ───────────────────────────────────────
const heroSlides = [
  {
    image:    'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1600&q=80',
    title:    'Heal Naturally',
    subtitle: 'Through the Power of Food',
    desc:     'Ancient Ayurvedic wisdom meets modern nutritional science. Discover personalised natural remedies for your health concerns.',
    accent:   '#4A7C2F',
  },
  {
    image:    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1600&q=80',
    title:    'Food is Your',
    subtitle: 'Greatest Medicine',
    desc:     'Describe your symptoms and receive a personalised dietary prescription backed by centuries of natural healing knowledge.',
    accent:   '#C8A84B',
  },
  {
    image:    'https://images.unsplash.com/photo-1547592180-85f173990554?w=1600&q=80',
    title:    'Nature Has',
    subtitle: 'The Answer',
    desc:     'From herbs to fruits, discover how specific foods target specific conditions and restore your body to natural balance.',
    accent:   '#2D5016',
  },
  {
    image:    'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&q=80',
    title:    'Your Personalised',
    subtitle: 'Healing Journey',
    desc:     'Get detailed meal plans, herb prescriptions and lifestyle guidance tailored to your unique health needs.',
    accent:   '#8B4513',
  },
  {
    image:    'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=1600&q=80',
    title:    'Live Better',
    subtitle: 'Starting Today',
    desc:     'Join thousands discovering the transformative power of dietary healing. Your journey to natural wellness starts here.',
    accent:   '#4A7C2F',
  },
]

// ── Features ──────────────────────────────────────────
const features = [
  {
    icon:  MdNaturePeople,
    title: 'AI Symptom Diagnosis',
    desc:  'Describe your symptoms in plain language. Our intelligent engine analyses and matches to conditions with personalised prescriptions.',
    color: '#4A7C2F',
    link:  '/diagnosis',
  },
  {
    icon:  GiHerbsBundle,
    title: 'Natural Remedies Library',
    desc:  'Browse 100+ proven natural remedies with step-by-step preparation instructions and healing benefits.',
    color: '#C8A84B',
    link:  '/remedies',
  },
  {
    icon:  GiFruitBowl,
    title: 'Nutrition Intelligence',
    desc:  'Discover the healing properties of foods, fruits, herbs and spices and how they target specific health conditions.',
    color: '#8B4513',
    link:  '/nutrition',
  },
  {
    icon:  GiMedicines,
    title: 'Condition Encyclopedia',
    desc:  'Comprehensive guide to 10+ health conditions with full dietary protocols, meal plans and lifestyle recommendations.',
    color: '#2D5016',
    link:  '/conditions',
  },
]

// ── Stats ─────────────────────────────────────────────
const stats = [
  { icon: FaUsers,       value: '50,000+', label: 'People Healed Naturally' },
  { icon: GiHerbsBundle, value: '100+',    label: 'Natural Remedies'        },
  { icon: FaLeaf,        value: '10+',     label: 'Health Conditions'       },
  { icon: FaStar,        value: '4.9/5',   label: 'User Satisfaction'       },
]

// ── Testimonials ──────────────────────────────────────
const testimonials = [
  {
    name:      'Adaeze O.',
    location:  'Lagos, Nigeria',
    text:      'I struggled with high blood pressure for 3 years. After following NutriCure\'s dietary plan for 8 weeks, my readings are now normal. The beetroot and hibiscus protocol changed my life!',
    rating:    5,
    condition: 'Hypertension',
  },
  {
    name:      'Emeka T.',
    location:  'Abuja, Nigeria',
    text:      'My blood sugar was dangerously high. The bitter melon and fenugreek protocol recommended by NutriCure reduced my HbA1c from 9.2 to 6.8 in 12 weeks. Incredible!',
    rating:    5,
    condition: 'Diabetes',
  },
  {
    name:      'Fatima A.',
    location:  'Kano, Nigeria',
    text:      'Chronic joint pain kept me from my daily activities. The turmeric and ginger protocol gave me back my mobility within 6 weeks. Nature truly heals!',
    rating:    5,
    condition: 'Joint Pain',
  },
]

// ── Wisdom Quotes ─────────────────────────────────────
const wisdomQuotes = [
  { quote: 'Let food be thy medicine and medicine be thy food.',                                                                                                        author: 'Hippocrates'    },
  { quote: 'The doctor of the future will give no medicine, but will instruct in the care of the human frame, in diet, and in the cause and prevention of disease.',   author: 'Thomas Edison'  },
  { quote: 'He who has health has hope, and he who has hope has everything.',                                                                                           author: 'Arabian Proverb'},
]

const Home = () => {
  const [currentSlide,   setCurrentSlide]   = useState(0)
  const [remedies,       setRemedies]       = useState([])
  const [currentQuote,   setCurrentQuote]   = useState(0)

  useEffect(() => {
    const timer = setInterval(() =>
      setCurrentSlide(prev => (prev + 1) % heroSlides.length), 6000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setInterval(() =>
      setCurrentQuote(prev => (prev + 1) % wisdomQuotes.length), 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    getRemedies().then(r => setRemedies(r.data.data.slice(0, 4))).catch(() => {})
  }, [])

  const slide = heroSlides[currentSlide]

  return (
    <div>

      {/* ── HERO SECTION ── */}
      <section style={{ position:'relative', minHeight:'100vh',
                        display:'flex', alignItems:'center', overflow:'hidden' }}>

        {/* Background image */}
        <AnimatePresence mode="wait">
          <motion.div key={currentSlide}
            initial={{ opacity:0, scale:1.05 }}
            animate={{ opacity:1, scale:1    }}
            exit={{    opacity:0, scale:0.98 }}
            transition={{ duration:1.2 }}
            style={{ position:'absolute', inset:0, zIndex:0 }}>
            <img src={slide.image} alt="Nature healing"
                 style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            <div style={{
              position:   'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(4,10,2,0.92) 0%, rgba(10,26,5,0.75) 50%, rgba(4,10,2,0.85) 100%)'
            }} />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="container-fix" style={{
          position:           'relative',
          zIndex:             10,
          paddingTop:         '5rem',
          paddingBottom:      '5rem',
          display:            'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))',
          gap:                '3rem',
          alignItems:         'center'
        }}>

          {/* Left */}
          <motion.div key={`content-${currentSlide}`}
            initial={{ opacity:0, x:-50 }}
            animate={{ opacity:1, x:0   }}
            transition={{ duration:0.8, delay:0.3 }}>

            <div style={{
              display:      'inline-flex',
              alignItems:   'center',
              gap:          '0.5rem',
              padding:      '0.5rem 1rem',
              borderRadius: '50px',
              background:   'rgba(74,124,47,0.2)',
              border:       '1px solid rgba(74,124,47,0.4)',
              marginBottom: '1.5rem'
            }}>
              <FaLeaf style={{ color:'var(--gold)' }} />
              <span style={{ color:'var(--gold)', fontSize:'0.875rem' }}>
                Ancient Wisdom • Modern Science • Natural Healing
              </span>
            </div>

            <h1 className="section-title" style={{ color:'#fff', marginBottom:'0.5rem' }}>
              {slide.title}
            </h1>
            <h1 className="section-title gradient-text" style={{ marginBottom:'1.5rem' }}>
              {slide.subtitle}
            </h1>

            <p style={{
              fontSize:     '1.125rem',
              lineHeight:   1.7,
              color:        'var(--muted)',
              marginBottom: '2rem',
              maxWidth:     '520px'
            }}>
              {slide.desc}
            </p>

            <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', marginBottom:'2.5rem' }}>
              <Link to="/diagnosis" className="btn-gold"
                    style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem' }}>
                <MdNaturePeople style={{ fontSize:'1.125rem' }} />
                Start Free Diagnosis
              </Link>
              <Link to="/remedies" className="btn-primary"
                    style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem' }}>
                <GiHerbsBundle />
                Explore Remedies
                <FaArrowRight style={{ fontSize:'0.75rem' }} />
              </Link>
            </div>

            {/* Slide indicators */}
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
              {heroSlides.map((_, i) => (
                <button key={i} onClick={() => setCurrentSlide(i)}
                  style={{
                    width:        i === currentSlide ? '32px' : '8px',
                    height:       '8px',
                    borderRadius: '50px',
                    border:       'none',
                    cursor:       'pointer',
                    transition:   'all 0.3s ease',
                    background:   i === currentSlide ? 'var(--gold)' : 'rgba(255,255,255,0.3)'
                  }} />
              ))}
              <span style={{ fontSize:'0.75rem', color:'var(--muted)', marginLeft:'0.5rem' }}>
                {currentSlide + 1} / {heroSlides.length}
              </span>
            </div>
          </motion.div>

          {/* Right — Stats */}
          <motion.div
            initial={{ opacity:0, x:50 }}
            animate={{ opacity:1, x:0  }}
            transition={{ duration:0.8, delay:0.5 }}
            style={{
              display:             'grid',
              gridTemplateColumns: '1fr 1fr',
              gap:                 '1rem'
            }}>
            {stats.map(({ icon:Icon, value, label }, i) => (
              <motion.div key={i}
                initial={{ opacity:0, y:20 }}
                animate={{ opacity:1, y:0  }}
                transition={{ delay:0.6 + i * 0.1 }}
                className="glass-green float"
                style={{
                  borderRadius:  '1rem',
                  padding:       '1.5rem',
                  textAlign:     'center',
                  animationDelay:`${i * 0.5}s`
                }}>
                <Icon style={{ fontSize:'1.75rem', color:'var(--gold)',
                               display:'block', margin:'0 auto 0.75rem' }} />
                <p style={{ fontSize:'1.75rem', fontWeight:700,
                            color:'#fff', marginBottom:'0.25rem' }}>
                  {value}
                </p>
                <p style={{ fontSize:'0.75rem', color:'var(--muted)' }}>{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position:  'absolute', bottom:'2rem',
          left:      '50%', transform:'translateX(-50%)',
          zIndex:    10, textAlign:'center'
        }}>
          <motion.div
            animate={{ y:[0,10,0] }}
            transition={{ duration:2, repeat:Infinity }}>
            <p style={{ fontSize:'0.75rem', color:'var(--muted)', marginBottom:'0.5rem' }}>
              Scroll to explore
            </p>
            <div style={{
              width:'24px', height:'40px', borderRadius:'50px',
              border:'2px solid rgba(74,124,47,0.5)',
              display:'flex', alignItems:'flex-start',
              justifyContent:'center', padding:'4px', margin:'0 auto'
            }}>
              <motion.div
                animate={{ y:[0,12,0] }}
                transition={{ duration:1.5, repeat:Infinity }}
                style={{
                  width:'6px', height:'6px',
                  borderRadius:'50%', background:'var(--gold)'
                }} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HEALTH TIPS MARQUEE ── */}
      <div style={{
        padding:      '0.75rem 0',
        overflow:     'hidden',
        background:   'rgba(45,80,22,0.3)',
        borderTop:    '1px solid rgba(74,124,47,0.2)',
        borderBottom: '1px solid rgba(74,124,47,0.2)'
      }}>
        <div className="marquee-scroll" style={{ display:'flex', gap:'3rem', whiteSpace:'nowrap' }}>
          {[
            '🌿 Turmeric reduces inflammation',
            '🍋 Lemon water alkalises your body',
            '🫚 Ginger aids digestion',
            '🧄 Garlic is nature\'s antibiotic',
            '🍵 Green tea boosts metabolism',
            '🥑 Avocado feeds your brain',
            '🫐 Blueberries protect your heart',
            '🌱 Moringa is nature\'s multivitamin',
            '🍯 Raw honey is anti-bacterial',
            '🌰 Walnuts improve brain function',
            '🥦 Broccoli fights cancer cells',
            '🍎 An apple a day keeps the doctor away',
            '🌿 Turmeric reduces inflammation',
            '🍋 Lemon water alkalises your body',
            '🫚 Ginger aids digestion',
            '🧄 Garlic is nature\'s antibiotic',
          ].map((tip, i) => (
            <span key={i} style={{ fontSize:'0.875rem', fontWeight:500, color:'var(--gold)' }}>
              {tip}
            </span>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className="section-padding container-fix">
        <motion.div
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          style={{ textAlign:'center', marginBottom:'3.5rem' }}>
          <span className="badge badge-green" style={{ marginBottom:'1rem', display:'inline-flex' }}>
            Simple & Powerful
          </span>
          <h2 className="section-title" style={{ color:'#fff' }}>
            How <span className="gradient-text">NutriCure</span> Works
          </h2>
          <p style={{
            fontSize:'1.125rem', color:'var(--muted)',
            maxWidth:'560px', margin:'1rem auto 0'
          }}>
            Three simple steps to your personalised natural healing prescription
          </p>
        </motion.div>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap:                 '2rem',
          position:            'relative'
        }}>
          {[
            {
              step:  '01', icon: MdNaturePeople, color: '#4A7C2F',
              title: 'Describe Your Symptoms',
              desc:  'Tell us how you feel in plain language. Our AI asks follow-up questions for accurate analysis.',
            },
            {
              step:  '02', icon: FaFlask, color: '#C8A84B',
              title: 'AI Analyses & Diagnoses',
              desc:  'Our intelligent engine matches your symptoms to conditions using a comprehensive health database.',
            },
            {
              step:  '03', icon: GiFruitBowl, color: '#8B4513',
              title: 'Receive Your Prescription',
              desc:  'Get a detailed natural prescription with foods, herbs, meal plans and lifestyle recommendations.',
            },
          ].map(({ step, icon:Icon, title, desc, color }, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:30 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: i * 0.2 }}
              className="nature-card"
              style={{ padding:'2rem', textAlign:'center', position:'relative' }}>
              <div style={{
                position:        'absolute', top:'-16px',
                left:            '50%', transform:'translateX(-50%)',
                width:           '32px', height:'32px',
                borderRadius:    '50%',
                display:         'flex', alignItems:'center', justifyContent:'center',
                fontSize:        '0.75rem', fontWeight:'bold',
                background:      color, color:'#fff'
              }}>
                {step}
              </div>
              <div style={{
                width:'64px', height:'64px', borderRadius:'16px',
                display:'flex', alignItems:'center', justifyContent:'center',
                margin:'0.5rem auto 1.25rem',
                background:`${color}22`
              }}>
                <Icon style={{ fontSize:'1.75rem', color }} />
              </div>
              <h3 style={{ fontSize:'1.25rem', fontWeight:'bold', color:'#fff', marginBottom:'0.75rem' }}>
                {title}
              </h3>
              <p style={{ fontSize:'0.875rem', lineHeight:1.6, color:'var(--muted)' }}>
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ background:'rgba(45,80,22,0.05)' }}>
        <div className="section-padding container-fix">
          <motion.div
            initial={{ opacity:0, y:30 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            style={{ textAlign:'center', marginBottom:'3.5rem' }}>
            <span className="badge badge-gold"
                  style={{ marginBottom:'1rem', display:'inline-flex' }}>
              Everything You Need
            </span>
            <h2 className="section-title" style={{ color:'#fff' }}>
              Complete Natural <span className="gradient-text">Healing Platform</span>
            </h2>
          </motion.div>

          <div style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap:                 '1.5rem'
          }}>
            {features.map(({ icon:Icon, title, desc, color, link }, i) => (
              <motion.div key={i}
                initial={{ opacity:0, y:30 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }}
                transition={{ delay: i * 0.1 }}>
                <Link to={link} className="nature-card"
                      style={{ padding:'2rem', display:'flex', gap:'1.5rem',
                               textDecoration:'none' }}>
                  <div style={{
                    width:'56px', height:'56px', borderRadius:'16px',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    flexShrink:0, background:`${color}22`
                  }}>
                    <Icon style={{ fontSize:'1.5rem', color }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize:'1.125rem', fontWeight:'bold',
                                 color:'#fff', marginBottom:'0.5rem' }}>
                      {title}
                    </h3>
                    <p style={{ fontSize:'0.875rem', lineHeight:1.6,
                                color:'var(--muted)', marginBottom:'0.75rem' }}>
                      {desc}
                    </p>
                    <span style={{
                      fontSize:'0.875rem', color, display:'flex',
                      alignItems:'center', gap:'0.5rem'
                    }}>
                      Explore <FaArrowRight style={{ fontSize:'0.75rem' }} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED REMEDIES ── */}
      {remedies.length > 0 && (
        <section className="section-padding container-fix">
          <motion.div
            initial={{ opacity:0, y:30 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            style={{
              display:'flex', alignItems:'center',
              justifyContent:'space-between', marginBottom:'3rem',
              flexWrap:'wrap', gap:'1rem'
            }}>
            <div>
              <span className="badge badge-green"
                    style={{ marginBottom:'0.75rem', display:'inline-flex' }}>
                From Our Library
              </span>
              <h2 className="section-title" style={{ color:'#fff' }}>
                Featured <span className="gradient-text">Remedies</span>
              </h2>
            </div>
            <Link to="/remedies"
              style={{ display:'flex', alignItems:'center', gap:'0.5rem',
                       color:'var(--gold)', fontSize:'0.875rem', textDecoration:'none' }}>
              View All <FaArrowRight />
            </Link>
          </motion.div>

          <div style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap:                 '1.5rem'
          }}>
            {remedies.map((remedy, i) => (
              <motion.div key={remedy.id}
                initial={{ opacity:0, y:30 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }}
                transition={{ delay: i * 0.1 }}
                className="nature-card"
                style={{ overflow:'hidden' }}>
                <div style={{ position:'relative', height:'192px', overflow:'hidden' }}>
                  <img src={remedy.image} alt={remedy.name}
                       style={{ width:'100%', height:'100%', objectFit:'cover',
                                transition:'transform 0.5s ease' }} />
                  <div style={{
                    position:'absolute', inset:0,
                    background:'linear-gradient(to top, rgba(4,10,2,0.9), transparent)'
                  }} />
                  <div style={{ position:'absolute', bottom:'0.75rem', left:'0.75rem' }}>
                    <span className="badge badge-green" style={{ fontSize:'0.7rem' }}>
                      {remedy.category}
                    </span>
                  </div>
                  <div style={{ position:'absolute', top:'0.75rem', right:'0.75rem' }}>
                    <span className="badge badge-gold" style={{ fontSize:'0.7rem' }}>
                      {remedy.prepTime}
                    </span>
                  </div>
                </div>
                <div style={{ padding:'1.25rem' }}>
                  <h3 style={{ fontWeight:'bold', color:'#fff', marginBottom:'0.5rem' }}>
                    {remedy.name}
                  </h3>
                  <p style={{ fontSize:'0.75rem', lineHeight:1.6,
                              color:'var(--muted)', marginBottom:'0.75rem' }}>
                    {remedy.description.substring(0, 80)}...
                  </p>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'0.25rem' }}>
                    {remedy.tags.slice(0, 3).map((tag, j) => (
                      <span key={j} style={{
                        fontSize:'0.7rem', padding:'0.2rem 0.5rem',
                        borderRadius:'50px',
                        background:'rgba(74,124,47,0.15)', color:'#7CB95A'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ── WISDOM QUOTE ── */}
      <section style={{
        padding:    '5rem 0',
        background: 'rgba(45,80,22,0.1)',
        position:   'relative',
        overflow:   'hidden'
      }}>
        <div style={{
          position:'absolute', inset:0,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'9rem', opacity:0.05, pointerEvents:'none'
        }}>
          🍃
        </div>
        <div className="container-fix" style={{ textAlign:'center', position:'relative', zIndex:1 }}>
          <AnimatePresence mode="wait">
            <motion.div key={currentQuote}
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0  }}
              exit={{    opacity:0, y:-20 }}
              transition={{ duration:0.6 }}>
              <p style={{
                fontSize:   'clamp(1.5rem, 3vw, 2.5rem)',
                fontWeight: 'bold',
                color:      '#fff',
                marginBottom:'1.5rem',
                lineHeight: 1.4,
                fontFamily: 'Dancing Script, cursive'
              }}>
                "{wisdomQuotes[currentQuote].quote}"
              </p>
              <p style={{ fontSize:'1.125rem', color:'var(--gold)' }}>
                — {wisdomQuotes[currentQuote].author}
              </p>
            </motion.div>
          </AnimatePresence>
          <div style={{ display:'flex', justifyContent:'center', gap:'0.5rem', marginTop:'2rem' }}>
            {wisdomQuotes.map((_, i) => (
              <button key={i} onClick={() => setCurrentQuote(i)}
                style={{
                  width:'8px', height:'8px', borderRadius:'50%',
                  border:'none', cursor:'pointer', transition:'all 0.3s',
                  background: i === currentQuote ? 'var(--gold)' : 'rgba(255,255,255,0.2)'
                }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-padding container-fix">
        <motion.div
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          style={{ textAlign:'center', marginBottom:'3.5rem' }}>
          <span className="badge badge-gold"
                style={{ marginBottom:'1rem', display:'inline-flex' }}>
            Real Stories
          </span>
          <h2 className="section-title" style={{ color:'#fff' }}>
            Healing <span className="gradient-text">Testimonials</span>
          </h2>
          <p style={{
            marginTop:'1rem', maxWidth:'560px',
            margin:'1rem auto 0', color:'var(--muted)'
          }}>
            Real people who transformed their health through natural dietary healing
          </p>
        </motion.div>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap:                 '1.5rem'
        }}>
          {testimonials.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:30 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: i * 0.15 }}
              className="nature-card"
              style={{ padding:'1.5rem' }}>
              <div style={{ display:'flex', gap:'0.25rem', marginBottom:'1rem' }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <FaStar key={j} style={{ fontSize:'0.875rem', color:'var(--gold)' }} />
                ))}
              </div>
              <p style={{
                fontSize:'0.875rem', lineHeight:1.6,
                color:'var(--muted)', marginBottom:'1.25rem', fontStyle:'italic'
              }}>
                "{t.text}"
              </p>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <p style={{ fontWeight:600, color:'#fff', fontSize:'0.875rem' }}>{t.name}</p>
                  <p style={{ fontSize:'0.75rem', color:'var(--muted)' }}>{t.location}</p>
                </div>
                <span className="badge badge-green" style={{ fontSize:'0.7rem' }}>
                  {t.condition}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="section-padding container-fix">
        <motion.div
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="glass-green"
          style={{
            borderRadius: '24px',
            padding:      '4rem 2rem',
            textAlign:    'center',
            position:     'relative',
            overflow:     'hidden'
          }}>
          <div style={{
            position:'absolute', top:'1rem', left:'1rem',
            fontSize:'4rem', opacity:0.1
          }}>🌿</div>
          <div style={{
            position:'absolute', bottom:'1rem', right:'1rem',
            fontSize:'4rem', opacity:0.1
          }}>🍃</div>

          <FaHeart style={{
            fontSize:'2.5rem', color:'var(--gold)',
            display:'block', margin:'0 auto 1rem'
          }} />
          <h2 className="section-title" style={{ color:'#fff', marginBottom:'1rem' }}>
            Begin Your <span className="gradient-text">Healing Journey</span> Today
          </h2>
          <p style={{
            fontSize:'1.125rem', color:'var(--muted)',
            marginBottom:'2rem', maxWidth:'560px', margin:'0 auto 2rem'
          }}>
            Thousands of people have transformed their health naturally.
            Your personalised prescription is just a few clicks away — completely free.
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'1rem' }}>
            <Link to="/diagnosis" className="btn-gold"
                  style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem' }}>
              <MdNaturePeople style={{ fontSize:'1.125rem' }} />
              Start Free Diagnosis Now
            </Link>
            <Link to="/conditions" className="btn-primary"
                  style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem' }}>
              <FaLeaf /> Browse Conditions
            </Link>
          </div>
          <p style={{ fontSize:'0.75rem', color:'var(--muted)', marginTop:'1.5rem' }}>
            ⚠️ Natural wellness guidance only. Always consult a healthcare professional.
          </p>
        </motion.div>
      </section>

    </div>
  )
}

export default Home