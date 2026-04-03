import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaSearch, FaClock, FaLeaf,
  FaStar, FaTimes, FaArrowRight
} from 'react-icons/fa'
import { GiHerbsBundle } from 'react-icons/gi'
import { getRemedies, getRemedyCategories } from '../services/api'

const Remedies = () => {
  const [remedies,    setRemedies]    = useState([])
  const [filtered,    setFiltered]    = useState([])
  const [categories,  setCategories]  = useState([])
  const [loading,     setLoading]     = useState(true)
  const [search,      setSearch]      = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selected,    setSelected]    = useState(null)

  useEffect(() => {
    Promise.all([
      getRemedies(),
      getRemedyCategories()
    ]).then(([remRes, catRes]) => {
      setRemedies(remRes.data.data)
      setFiltered(remRes.data.data)
      setCategories(['All', ...catRes.data.data])
    }).catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = [...remedies]
    if (search) {
      result = result.filter(r =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.tags.some(t => t.includes(search.toLowerCase()))
      )
    }
    if (activeCategory !== 'All') {
      result = result.filter(r => r.category === activeCategory)
    }
    setFiltered(result)
  }, [search, activeCategory, remedies])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <GiHerbsBundle className="text-6xl mx-auto mb-4 float"
                        style={{ color:'var(--gold)' }} />
        <p style={{ color:'var(--muted)' }}>Loading natural remedies...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen py-8 container-fix">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
                  className="text-center mb-10">
        <GiHerbsBundle className="text-5xl mx-auto mb-4"
                        style={{ color:'var(--gold)' }} />
        <h1 className="section-title text-white mb-3">
          Natural <span className="gradient-text">Remedies Library</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color:'var(--muted)' }}>
          Time-tested natural remedies with step-by-step preparation
          instructions and proven healing benefits.
        </p>
      </motion.div>

      {/* Search & Filter */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                  transition={{ delay:0.2 }}
                  className="glass-green rounded-2xl p-6 mb-8">
        <div className="relative mb-4">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2"
                    style={{ color:'var(--muted)' }} />
          <input
            type="text"
            placeholder="Search remedies, herbs, conditions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="nature-input pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm transition-all"
              style={{
                background: activeCategory === cat
                  ? 'linear-gradient(135deg,#2D5016,#4A7C2F)'
                  : 'rgba(74,124,47,0.1)',
                color:  activeCategory === cat ? '#fff' : 'var(--muted)',
                border: activeCategory === cat
                  ? 'none'
                  : '1px solid rgba(74,124,47,0.2)'
              }}>
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Results */}
      <p className="text-sm mb-6" style={{ color:'var(--muted)' }}>
        Showing <span className="text-white font-semibold">{filtered.length}</span> remedies
      </p>

      {/* Remedies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((remedy, i) => (
          <motion.div key={remedy.id}
            initial={{ opacity:0, y:30 }}
            animate={{ opacity:1, y:0  }}
            transition={{ delay: i * 0.07 }}
            onClick={() => setSelected(remedy)}
            className="nature-card overflow-hidden cursor-pointer group">

            {/* Image */}
            <div className="relative h-52 overflow-hidden">
              <img src={remedy.image} alt={remedy.name}
                   className="w-full h-full object-cover transition-transform
                              duration-700 group-hover:scale-110" />
              <div className="absolute inset-0"
                   style={{ background:'linear-gradient(to top, rgba(4,10,2,0.95) 0%, rgba(4,10,2,0.3) 60%, transparent 100%)' }} />

              {/* Badges */}
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="badge badge-green text-xs">{remedy.category}</span>
              </div>
              <div className="absolute top-3 right-3">
                <span className="badge badge-gold text-xs flex items-center gap-1">
                  <FaClock className="text-xs" /> {remedy.prepTime}
                </span>
              </div>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{remedy.name}</h3>
                <p className="text-xs" style={{ color:'var(--muted)' }}>
                  {remedy.difficulty}
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-sm leading-relaxed mb-4"
                 style={{ color:'var(--muted)' }}>
                {remedy.description}
              </p>

              {/* Benefits preview */}
              <div className="flex flex-wrap gap-1 mb-4">
                {remedy.benefits.slice(0, 3).map((benefit, j) => (
                  <span key={j}
                    className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                    style={{ background:'rgba(74,124,47,0.15)', color:'#7CB95A' }}>
                    <FaLeaf className="text-xs" /> {benefit}
                  </span>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {remedy.tags.slice(0, 4).map((tag, j) => (
                  <span key={j}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background:'rgba(200,168,75,0.1)', color:'var(--gold)' }}>
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                className="w-full py-2 rounded-xl text-sm font-medium
                           flex items-center justify-center gap-2 transition-all
                           hover:gap-3"
                style={{ background:'rgba(74,124,47,0.2)', color:'#7CB95A',
                         border:'1px solid rgba(74,124,47,0.3)' }}>
                View Full Recipe <FaArrowRight className="text-xs" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Remedy Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
            style={{ background:'rgba(0,0,0,0.85)' }}
            onClick={() => setSelected(null)}>
            <motion.div
              initial={{ scale:0.9, opacity:0 }}
              animate={{ scale:1,   opacity:1 }}
              exit={{   scale:0.9, opacity:0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl max-h-screen overflow-y-auto rounded-2xl"
              style={{ background:'#0A1A05', border:'1px solid rgba(74,124,47,0.3)' }}>

              {/* Modal Image */}
              <div className="relative h-64">
                <img src={selected.image} alt={selected.name}
                     className="w-full h-full object-cover" />
                <div className="absolute inset-0"
                     style={{ background:'linear-gradient(to top, rgba(10,26,5,1) 0%, transparent 60%)' }} />
                <button onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background:'rgba(0,0,0,0.5)', color:'#fff' }}>
                  <FaTimes />
                </button>
                <div className="absolute bottom-4 left-4">
                  <h2 className="text-2xl font-bold text-white">{selected.name}</h2>
                  <span className="badge badge-green text-xs">{selected.category}</span>
                </div>
              </div>

              <div className="p-6">

                {/* Meta */}
                <div className="flex gap-4 mb-6">
                  {[
                    { label:'Prep Time',   value: selected.prepTime   },
                    { label:'Difficulty',  value: selected.difficulty },
                    { label:'Frequency',   value: selected.frequency  },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex-1 text-center rounded-xl p-3"
                         style={{ background:'rgba(74,124,47,0.1)', border:'1px solid rgba(74,124,47,0.2)' }}>
                      <p className="text-xs mb-1" style={{ color:'var(--muted)' }}>{label}</p>
                      <p className="text-sm font-semibold text-white">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-6"
                   style={{ color:'var(--muted)' }}>
                  {selected.description}
                </p>

                {/* Ingredients */}
                <div className="mb-5">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <GiHerbsBundle style={{ color:'var(--gold)' }} />
                    Ingredients
                  </h4>
                  <div className="space-y-1">
                    {selected.ingredients.map((ing, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm"
                           style={{ color:'var(--muted)' }}>
                        <span className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ background:'var(--gold)' }} />
                        {ing}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instructions */}
                <div className="mb-5">
                  <h4 className="font-bold text-white mb-3">Preparation Steps</h4>
                  <div className="space-y-3">
                    {selected.instructions.map((step, i) => (
                      <div key={i} className="flex gap-3 text-sm">
                        <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                              style={{ background:'rgba(74,124,47,0.3)', color:'#7CB95A' }}>
                          {i + 1}
                        </span>
                        <p style={{ color:'var(--muted)' }}>{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-5">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <FaStar style={{ color:'var(--gold)' }} /> Benefits
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.benefits.map((b, i) => (
                      <span key={i} className="badge badge-green text-xs">{b}</span>
                    ))}
                  </div>
                </div>

                {/* Ayurvedic Note */}
                <div className="rounded-xl p-4 mb-5"
                     style={{ background:'rgba(200,168,75,0.08)', border:'1px solid rgba(200,168,75,0.2)' }}>
                  <p className="text-sm italic" style={{ color:'var(--gold)',
                     fontFamily:'Dancing Script, cursive', fontSize:'1rem' }}>
                    🌿 {selected.ayurvedicNote}
                  </p>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-3 rounded-xl p-4"
                     style={{ background:'rgba(45,80,22,0.3)', border:'1px solid rgba(74,124,47,0.3)' }}>
                  <FaClock style={{ color:'var(--gold)' }} />
                  <div>
                    <p className="text-white text-sm font-semibold">
                      Recommended Duration
                    </p>
                    <p className="text-sm" style={{ color:'var(--muted)' }}>
                      {selected.duration}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Remedies