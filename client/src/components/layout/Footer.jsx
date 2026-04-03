import { Link } from 'react-router-dom'
import { FaLeaf, FaHeart } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer style={{ background:'rgba(4,10,2,0.98)',
                     borderTop:'1px solid rgba(74,124,47,0.2)' }}>

      {/* Newsletter */}
      <div style={{
        background:   'rgba(45,80,22,0.15)',
        borderBottom: '1px solid rgba(74,124,47,0.15)',
        padding:      '2.5rem 0'
      }}>
        <div className="container-fix" style={{ textAlign:'center' }}>
          <FaLeaf className="text-3xl mx-auto mb-3"
                  style={{ color:'var(--gold)', display:'block', margin:'0 auto 0.75rem' }} />
          <h3 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize:   '1.5rem',
            fontWeight: 700,
            color:      '#fff',
            marginBottom:'0.5rem'
          }}>
            Weekly Healing Wisdom
          </h3>
          <p style={{ color:'var(--muted)', fontSize:'0.875rem', marginBottom:'1.5rem' }}>
            Get natural remedies and Ayurvedic tips delivered to your inbox.
          </p>
          <div style={{
            display:       'flex',
            gap:           '0.75rem',
            maxWidth:      '448px',
            margin:        '0 auto'
          }}>
            <input type="email" placeholder="your@email.com"
                   className="nature-input" style={{ flex:1 }} />
            <button className="btn-gold" style={{
              fontSize:    '0.875rem',
              whiteSpace:  'nowrap',
              padding:     '0.75rem 1.25rem'
            }}>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-fix" style={{ paddingTop:'2.5rem', paddingBottom:'2.5rem' }}>
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap:                 '2rem',
          marginBottom:        '2rem'
        }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'1rem' }}>
              <div style={{
                width:      '40px',
                height:     '40px',
                borderRadius:'50%',
                background: 'linear-gradient(135deg,#2D5016,#4A7C2F)',
                display:    'flex',
                alignItems: 'center',
                justifyContent:'center'
              }}>
                <FaLeaf style={{ color:'#fff' }} />
              </div>
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize:   '1.25rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg,#4A7C2F,#C8A84B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                NutriCure
              </h2>
            </div>
            <p style={{
              color:        'var(--muted)',
              fontSize:     '0.875rem',
              lineHeight:   1.6,
              marginBottom: '1rem'
            }}>
              Bridging ancient Ayurvedic wisdom with modern nutritional science
              to help you heal naturally through food and nature.
            </p>
            <p style={{
              color:      'var(--gold)',
              fontFamily: 'Dancing Script, cursive',
              fontSize:   '1rem',
              fontStyle:  'italic'
            }}>
              "Let food be thy medicine" — Hippocrates
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h4 style={{
              fontWeight:   600,
              color:        '#fff',
              marginBottom: '1rem'
            }}>
              Navigate
            </h4>
            <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
              {[
                ['/',           'Home'        ],
                ['/diagnosis',  'AI Diagnosis'],
                ['/remedies',   'Remedies'    ],
                ['/nutrition',  'Nutrition'   ],
                ['/conditions', 'Conditions'  ],
              ].map(([path, label]) => (
                <Link key={path} to={path}
                  style={{ color:'var(--muted)', fontSize:'0.875rem',
                           textDecoration:'none', transition:'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#4A7C2F'}
                  onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                  🌿 {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Health Areas */}
          <div>
            <h4 style={{
              fontWeight:   600,
              color:        '#fff',
              marginBottom: '1rem'
            }}>
              Health Areas
            </h4>
            <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
              {[
                'Digestive Health',
                'Cardiovascular',
                'Immunity & Infections',
                'Mental Wellness',
                'Skin Health',
                'Joint & Bone Health',
                'Blood Health',
                'Metabolic Health',
              ].map(label => (
                <span key={label}
                  style={{ color:'var(--muted)', fontSize:'0.875rem' }}>
                  🍃 {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          background:   'rgba(200,168,75,0.08)',
          border:       '1px solid rgba(200,168,75,0.2)',
          borderRadius: '12px',
          padding:      '1rem',
          marginBottom: '1.5rem',
          textAlign:    'center'
        }}>
          <p style={{ color:'var(--gold)', fontSize:'0.75rem' }}>
            ⚠️ <strong>Medical Disclaimer:</strong> NutriCure provides natural
            wellness information only. It is NOT a substitute for professional
            medical advice. Always consult a qualified healthcare professional.
            In emergencies, call emergency services immediately.
          </p>
        </div>

        {/* Bottom Bar */}
        <div style={{
          display:        'flex',
          flexWrap:       'wrap',
          alignItems:     'center',
          justifyContent: 'space-between',
          gap:            '1rem',
          paddingTop:     '1.5rem',
          borderTop:      '1px solid rgba(74,124,47,0.15)'
        }}>
          <p style={{ color:'var(--muted)', fontSize:'0.75rem' }}>
            © 2026 NutriCure. All rights reserved.
          </p>
          <p style={{
            color:       'var(--muted)',
            fontSize:    '0.75rem',
            display:     'flex',
            alignItems:  'center',
            gap:         '0.25rem'
          }}>
            Made with <FaHeart style={{ color:'#ef4444', fontSize:'0.75rem' }} /> for natural healing
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer