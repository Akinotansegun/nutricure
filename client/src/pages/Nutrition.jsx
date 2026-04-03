import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaSearch, FaLeaf, FaTimes,
  FaCheckCircle, FaExclamationCircle
} from 'react-icons/fa'
import { GiMedicines, GiFruitBowl } from 'react-icons/gi'
import { getNutritionFoods, getNutritionTypes } from '../services/api'

const Nutrition = () => {
  const [foods,       setFoods]       = useState([])
  const [filtered,    setFiltered]    = useState([])
  const [types,       setTypes]       = useState([])
  const [loading,     setLoading]     = useState(true)
  const [search,      setSearch]      = useState('')
  const [activeType,  setActiveType]  = useState('All')
  const [selected,    setSelected]    = useState(null)

  useEffect(() => {
    Promise.all([
      getNutritionFoods(),
      getNutritionTypes()
    ]).then(([foodRes, typeRes]) => {
      setFoods(foodRes.data.data)
      setFiltered(foodRes.data.data)
      setTypes(['All', ...typeRes.data.data])
    }).catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = [...foods]
    if (search) {
      result = result.filter(f =>
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.type.toLowerCase().includes(search.toLowerCase()) ||
        f.healingProperties.some(p =>
          p.toLowerCase().includes(search.toLowerCase())
        )
      )
    }
    if (activeType !== 'All') {
      result = result.filter(f => f.type === activeType)
    }
    setFiltered(result)
  }, [search, activeType, foods])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <GiFruitBowl className="text-6xl mx-auto mb-4 float"
                      style={{ color:'var(--gold)' }} />
        <p style={{ color:'var(--muted)' }}>Loading nutrition database...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen py-8 container-fix">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
                  className="text-center mb-10">
        <GiFruitBowl className="text-5xl mx-auto mb-4"
                      style={{ color:'var(--gold)' }} />
        <h1 className="section-title text-white mb-3">
          Nutrition <span className="gradient-text">Intelligence</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color:'var(--muted)' }}>
          Discover the powerful healing properties of foods, herbs,
          spices and superfoods and how they target specific health conditions.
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
            placeholder="Search foods, herbs, healing properties..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="nature-input pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {types.map(type => (
            <button key={type}
              onClick={() => setActiveType(type)}
              className="px-4 py-2 rounded-full text-sm transition-all"
              style={{
                background: activeType === type
                  ? 'linear-gradient(135deg,#2D5016,#4A7C2F)'
                  : 'rgba(74,124,47,0.1)',
                color:  activeType === type ? '#fff' : 'var(--muted)',
                border: activeType === type
                  ? 'none'
                  : '1px solid rgba(74,124,47,0.2)'
              }}>
              {type}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Results count */}
      <p className="text-sm mb-6" style={{ color:'var(--muted)' }}>
        Showing <span className="text-white font-semibold">{filtered.length}</span> healing foods
      </p>

      {/* Foods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((food, i) => (
          <motion.div key={food.id}
            initial={{ opacity:0, y:30 }}
            animate={{ opacity:1, y:0  }}
            transition={{ delay: i * 0.07 }}
            onClick={() => setSelected(food)}
            className="nature-card overflow-hidden cursor-pointer group">

            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img src={food.image} alt={food.name}
                   className="w-full h-full object-cover transition-transform
                              duration-700 group-hover:scale-110" />
              <div className="absolute inset-0"
                   style={{ background:'linear-gradient(to top, rgba(4,10,2,0.9) 0%, transparent 60%)' }} />
              <div className="absolute top-3 left-3">
                <span className="badge badge-gold text-xs">{food.type}</span>
              </div>
              <div className="absolute bottom-3 left-3">
                <h3 className="text-white font-bold text-xl">{food.name}</h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">

              {/* Healing Properties */}
              <div className="mb-4">
                <p className="text-xs font-semibold mb-2 flex items-center gap-1"
                   style={{ color:'var(--gold)' }}>
                  <FaLeaf /> Healing Properties
                </p>
                <div className="space-y-1">
                  {food.healingProperties.slice(0, 3).map((prop, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs"
                         style={{ color:'var(--muted)' }}>
                      <FaCheckCircle className="text-green-500 shrink-0" />
                      {prop}
                    </div>
                  ))}
                  {food.healingProperties.length > 3 && (
                    <p className="text-xs" style={{ color:'var(--muted)' }}>
                      +{food.healingProperties.length - 3} more benefits...
                    </p>
                  )}
                </div>
              </div>

              {/* Nutrients */}
              <div className="mb-4">
                <p className="text-xs font-semibold mb-2"
                   style={{ color:'var(--muted)' }}>
                  Key Nutrients:
                </p>
                <div className="flex flex-wrap gap-1">
                  {food.nutrients.slice(0, 4).map((n, j) => (
                    <span key={j}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background:'rgba(139,69,19,0.2)', color:'#D4A96A' }}>
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* How to use preview */}
              <div className="rounded-lg p-3 mb-4"
                   style={{ background:'rgba(45,80,22,0.2)', border:'1px solid rgba(74,124,47,0.2)' }}>
                <p className="text-xs font-semibold mb-1" style={{ color:'#7CB95A' }}>
                  How to Use:
                </p>
                <p className="text-xs" style={{ color:'var(--muted)' }}>
                  {food.howToUse}
                </p>
              </div>

              <button
                className="w-full py-2 rounded-xl text-sm font-medium
                           flex items-center justify-center gap-2 transition-all"
                style={{ background:'rgba(74,124,47,0.2)', color:'#7CB95A',
                         border:'1px solid rgba(74,124,47,0.3)' }}>
                View Full Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Food Detail Modal */}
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
              className="w-full max-w-lg max-h-screen overflow-y-auto rounded-2xl"
              style={{ background:'#0A1A05', border:'1px solid rgba(74,124,47,0.3)' }}>

              {/* Image */}
              <div className="relative h-56">
                <img src={selected.image} alt={selected.name}
                     className="w-full h-full object-cover" />
                <div className="absolute inset-0"
                     style={{ background:'linear-gradient(to top, rgba(10,26,5,1), transparent 60%)' }} />
                <button onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full
                             flex items-center justify-center"
                  style={{ background:'rgba(0,0,0,0.6)', color:'#fff' }}>
                  <FaTimes />
                </button>
                <div className="absolute bottom-4 left-4">
                  <h2 className="text-2xl font-bold text-white">{selected.name}</h2>
                  <span className="badge badge-gold text-xs">{selected.type}</span>
                </div>
              </div>

              <div className="p-6">

                {/* All Healing Properties */}
                <div className="mb-5">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <FaLeaf style={{ color:'var(--gold)' }} />
                    All Healing Properties
                  </h4>
                  <div className="space-y-2">
                    {selected.healingProperties.map((prop, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm"
                           style={{ color:'var(--muted)' }}>
                        <FaCheckCircle className="text-green-500 shrink-0 text-xs" />
                        {prop}
                      </div>
                    ))}
                  </div>
                </div>

                {/* All Nutrients */}
                <div className="mb-5">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <GiMedicines style={{ color:'var(--gold)' }} />
                    Key Nutrients
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.nutrients.map((n, i) => (
                      <span key={i}
                        className="px-3 py-1 rounded-full text-sm"
                        style={{ background:'rgba(139,69,19,0.2)', color:'#D4A96A',
                                 border:'1px solid rgba(139,69,19,0.3)' }}>
                        {n}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Conditions */}
                <div className="mb-5">
                  <h4 className="font-bold text-white mb-3">
                    Conditions It Helps
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.conditions.map((c, i) => (
                      <span key={i} className="badge badge-green text-xs capitalize">
                        {c.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                </div>

                {/* How to Use */}
                <div className="rounded-xl p-4 mb-5"
                     style={{ background:'rgba(45,80,22,0.3)',
                              border:'1px solid rgba(74,124,47,0.3)' }}>
                  <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                    <GiFruitBowl style={{ color:'var(--gold)' }} />
                    How to Use
                  </h4>
                  <p className="text-sm" style={{ color:'var(--muted)' }}>
                    {selected.howToUse}
                  </p>
                </div>

                {/* Caution */}
                <div className="rounded-xl p-4"
                     style={{ background:'rgba(200,168,75,0.08)',
                              border:'1px solid rgba(200,168,75,0.2)' }}>
                  <h4 className="font-bold mb-2 flex items-center gap-2 text-sm"
                      style={{ color:'var(--gold)' }}>
                    <FaExclamationCircle /> Caution
                  </h4>
                  <p className="text-sm" style={{ color:'var(--muted)' }}>
                    {selected.caution}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Nutrition