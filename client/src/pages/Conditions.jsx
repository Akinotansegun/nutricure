import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaSearch, FaLeaf, FaTimes,
  FaClock, FaExclamationTriangle,
  FaUtensils, FaHeart, FaArrowRight
} from 'react-icons/fa'
import { GiHerbsBundle, GiFruitBowl, GiMedicines } from 'react-icons/gi'
import { MdNaturePeople } from 'react-icons/md'
import { getConditions, getCondition, getConditionCategories } from '../services/api'
import { Link } from 'react-router-dom'

const severityColors = {
  mild:     { bg:'rgba(34,197,94,0.15)',  text:'#22c55e', label:'Mild'     },
  moderate: { bg:'rgba(234,179,8,0.15)',  text:'#eab308', label:'Moderate' },
  serious:  { bg:'rgba(239,68,68,0.15)',  text:'#ef4444', label:'Serious'  },
}

const Conditions = () => {
  const [conditions,   setConditions]   = useState([])
  const [filtered,     setFiltered]     = useState([])
  const [categories,   setCategories]   = useState([])
  const [loading,      setLoading]      = useState(true)
  const [search,       setSearch]       = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selected,     setSelected]     = useState(null)
  const [fullCondition,setFullCondition] = useState(null)
  const [loadingFull,  setLoadingFull]  = useState(false)

  useEffect(() => {
    Promise.all([
      getConditions(),
      getConditionCategories()
    ]).then(([conRes, catRes]) => {
      setConditions(conRes.data.data)
      setFiltered(conRes.data.data)
      setCategories(['All', ...catRes.data.data])
    }).catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = [...conditions]
    if (search) {
      result = result.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase()) ||
        c.symptoms.some(s => s.toLowerCase().includes(search.toLowerCase()))
      )
    }
    if (activeCategory !== 'All') {
      result = result.filter(c => c.category === activeCategory)
    }
    setFiltered(result)
  }, [search, activeCategory, conditions])

  const handleSelectCondition = async (condition) => {
    setSelected(condition)
    setLoadingFull(true)
    try {
      const res = await getCondition(condition.id)
      setFullCondition(res.data.data)
    } catch { setFullCondition(null) }
    finally  { setLoadingFull(false) }
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <GiMedicines className="text-6xl mx-auto mb-4 float"
                     style={{ color:'var(--gold)' }} />
        <p style={{ color:'var(--muted)' }}>Loading conditions...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen py-8 container-fix">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
                  className="text-center mb-10">
        <GiMedicines className="text-5xl mx-auto mb-4"
                     style={{ color:'var(--gold)' }} />
        <h1 className="section-title text-white mb-3">
          Health <span className="gradient-text">Conditions</span> Encyclopedia
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color:'var(--muted)' }}>
          Comprehensive natural dietary protocols for common health conditions —
          complete with meal plans, herbs and lifestyle guidance.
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
            placeholder="Search conditions, symptoms, categories..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="nature-input pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button key={cat}
              onClick={() => setActiveCategory(cat)}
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

      {/* Results count */}
      <p className="text-sm mb-6" style={{ color:'var(--muted)' }}>
        Showing <span className="text-white font-semibold">{filtered.length}</span> conditions
      </p>

      {/* Conditions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((condition, i) => {
          const sev = severityColors[condition.severity] || severityColors.mild
          return (
            <motion.div key={condition.id}
              initial={{ opacity:0, y:30 }}
              animate={{ opacity:1, y:0  }}
              transition={{ delay: i * 0.07 }}
              onClick={() => handleSelectCondition(condition)}
              className="nature-card p-6 cursor-pointer group">

              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                     style={{ background:'rgba(74,124,47,0.15)' }}>
                  <GiMedicines className="text-2xl" style={{ color:'var(--gold)' }} />
                </div>
                <span className="badge text-xs"
                      style={{ background: sev.bg, color: sev.text }}>
                  {sev.label}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">{condition.name}</h3>
              <p className="text-xs mb-3" style={{ color:'var(--gold)' }}>
                {condition.category}
              </p>
              <p className="text-sm leading-relaxed mb-4"
                 style={{ color:'var(--muted)' }}>
                {condition.description}
              </p>

              {/* Symptoms */}
              <div className="mb-4">
                <p className="text-xs font-semibold mb-2" style={{ color:'var(--muted)' }}>
                  Common Symptoms:
                </p>
                <div className="flex flex-wrap gap-1">
                  {condition.symptoms.slice(0, 4).map((sym, j) => (
                    <span key={j}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background:'rgba(74,124,47,0.1)', color:'#7CB95A',
                               border:'1px solid rgba(74,124,47,0.2)' }}>
                      {sym}
                    </span>
                  ))}
                </div>
              </div>

              <button
                className="w-full py-2 rounded-xl text-sm font-medium
                           flex items-center justify-center gap-2 transition-all
                           group-hover:gap-3"
                style={{ background:'rgba(74,124,47,0.2)', color:'#7CB95A',
                         border:'1px solid rgba(74,124,47,0.3)' }}>
                View Full Protocol <FaArrowRight className="text-xs" />
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Condition Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
            style={{ background:'rgba(0,0,0,0.9)' }}
            onClick={() => { setSelected(null); setFullCondition(null) }}>
            <motion.div
              initial={{ scale:0.9, opacity:0 }}
              animate={{ scale:1,   opacity:1 }}
              exit={{   scale:0.9, opacity:0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl max-h-screen overflow-y-auto rounded-2xl"
              style={{ background:'#0A1A05', border:'1px solid rgba(74,124,47,0.3)' }}>

              {/* Modal Header */}
              <div className="sticky top-0 z-10 p-6"
                   style={{ background:'#0A1A05', borderBottom:'1px solid rgba(74,124,47,0.2)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">
                      {selected.name}
                    </h2>
                    <span className="badge badge-green text-xs">
                      {selected.category}
                    </span>
                  </div>
                  <button onClick={() => { setSelected(null); setFullCondition(null) }}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background:'rgba(255,255,255,0.1)', color:'#fff' }}>
                    <FaTimes />
                  </button>
                </div>
              </div>

              <div className="p-6">
                {loadingFull ? (
                  <div className="text-center py-12">
                    <GiMedicines className="text-4xl mx-auto mb-3 float"
                                 style={{ color:'var(--gold)' }} />
                    <p style={{ color:'var(--muted)' }}>Loading full protocol...</p>
                  </div>
                ) : fullCondition ? (
                  <>
                    {/* Summary */}
                    <div className="rounded-xl p-4 mb-5"
                         style={{ background:'rgba(45,80,22,0.3)',
                                  border:'1px solid rgba(74,124,47,0.3)' }}>
                      <p className="text-sm" style={{ color:'var(--muted)' }}>
                        {fullCondition.prescription?.summary}
                      </p>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center gap-3 rounded-xl p-4 mb-5"
                         style={{ background:'rgba(200,168,75,0.08)',
                                  border:'1px solid rgba(200,168,75,0.2)' }}>
                      <FaClock style={{ color:'var(--gold)' }} className="shrink-0" />
                      <div>
                        <p className="text-white text-sm font-semibold">
                          Treatment Duration
                        </p>
                        <p className="text-sm" style={{ color:'var(--muted)' }}>
                          {fullCondition.prescription?.duration}
                        </p>
                      </div>
                    </div>

                    {/* Foods to Eat */}
                    <div className="prescription-section mb-4">
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <FaUtensils style={{ color:'#7CB95A' }} />
                        Foods to EAT
                      </h4>
                      <div className="grid grid-cols-1 gap-1">
                        {fullCondition.prescription?.foods.eat.slice(0, 8).map((food, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm"
                               style={{ color:'var(--muted)' }}>
                            <span className="text-green-400 shrink-0">✅</span>
                            {food}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Foods to Avoid */}
                    <div className="prescription-section mb-4">
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <FaExclamationTriangle style={{ color:'#ef4444' }} />
                        Foods to AVOID
                      </h4>
                      <div className="grid grid-cols-1 gap-1">
                        {fullCondition.prescription?.foods.avoid.map((food, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm"
                               style={{ color:'var(--muted)' }}>
                            <span className="text-red-400 shrink-0">❌</span>
                            {food}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Herbs */}
                    <div className="prescription-section mb-4">
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <GiHerbsBundle style={{ color:'var(--leaf)' }} />
                        Herbs & Spices
                      </h4>
                      <div className="space-y-1">
                        {fullCondition.prescription?.herbs.map((herb, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm"
                               style={{ color:'var(--muted)' }}>
                            <span className="shrink-0">🌿</span>
                            {herb}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Meal Plan */}
                    <div className="prescription-section mb-4">
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <FaUtensils style={{ color:'var(--gold)' }} />
                        Daily Meal Plan
                      </h4>
                      <div className="space-y-3">
                        {Object.entries(fullCondition.prescription?.mealPlan || {}).map(([time, meal]) => (
                          <div key={time} className="flex gap-3 items-start">
                            <span className="text-xs font-bold px-3 py-1 rounded-full
                                            capitalize shrink-0"
                                  style={{ background:'rgba(74,124,47,0.2)', color:'#7CB95A' }}>
                              {time}
                            </span>
                            <p className="text-sm" style={{ color:'var(--muted)' }}>{meal}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Lifestyle */}
                    <div className="prescription-section mb-6">
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <FaHeart style={{ color:'var(--gold)' }} />
                        Lifestyle Changes
                      </h4>
                      <div className="space-y-2">
                        {fullCondition.prescription?.lifestyle.map((tip, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm"
                               style={{ color:'var(--muted)' }}>
                            <span className="shrink-0">🌱</span>
                            {tip}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <Link to="/diagnosis"
                      onClick={() => { setSelected(null); setFullCondition(null) }}
                      className="btn-gold w-full flex items-center justify-center gap-2">
                      <MdNaturePeople />
                      Get Personalised Prescription
                      <FaArrowRight />
                    </Link>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p style={{ color:'var(--muted)' }}>
                      Could not load full protocol.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Conditions