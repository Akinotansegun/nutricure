import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaLeaf, FaArrowRight, FaSpinner, FaExclamationTriangle,
  FaCheckCircle, FaUtensils, FaSeedling, FaClock,
  FaHeart, FaPrint, FaRedo
} from 'react-icons/fa'
import { GiHerbsBundle, GiFruitBowl, GiMedicines } from 'react-icons/gi'
import { MdNaturePeople } from 'react-icons/md'
import { analyzeSymptoms, submitFollowUp } from '../services/api'
import toast from 'react-hot-toast'

const Diagnosis = () => {
  const [step,        setStep]        = useState(1)
  const [loading,     setLoading]     = useState(false)
  const [result,      setResult]      = useState(null)
  const [followUpAnswers, setFollowUpAnswers] = useState({})
  const [form, setForm] = useState({
    symptoms: '',
    age:      '',
    gender:   '',
    severity:  5,
  })

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  // ── Step 1: Submit symptoms ───────────────────────
  const handleSubmit = async () => {
    if (!form.symptoms || form.symptoms.trim().length < 10) {
      toast.error('Please describe your symptoms in more detail')
      return
    }
    setLoading(true)
    try {
      const res = await analyzeSymptoms({
        symptoms: form.symptoms,
        age:      form.age,
        gender:   form.gender,
        severity: parseInt(form.severity),
      })
      setResult(res.data.data)
      setStep(res.data.data.needsMore ? 2 : 3)
    } catch {
      toast.error('Analysis failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 2: Submit follow-up answers ─────────────
  const handleFollowUp = async () => {
    if (Object.keys(followUpAnswers).length === 0) {
      toast.error('Please answer at least one question')
      return
    }
    setLoading(true)
    try {
      const res = await submitFollowUp({
        originalSymptoms: form.symptoms,
        followUpAnswers,
        age:      form.age,
        gender:   form.gender,
        severity: parseInt(form.severity),
      })
      setResult(res.data.data)
      setStep(3)
    } catch {
      toast.error('Analysis failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const resetDiagnosis = () => {
    setStep(1)
    setResult(null)
    setFollowUpAnswers({})
    setForm({ symptoms:'', age:'', gender:'', severity:5 })
  }

  return (
    <div className="min-h-screen py-8"
         style={{ maxWidth:'900px', margin:'0 auto', padding:'2rem' }}>

      {/* Header */}
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
                  className="text-center mb-10">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
             style={{ background:'linear-gradient(135deg,#2D5016,#4A7C2F)' }}>
          <MdNaturePeople className="text-white text-4xl" />
        </div>
        <h1 className="section-title text-white mb-3">
          Natural <span className="gradient-text">Healing Diagnosis</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color:'var(--muted)' }}>
          Describe your symptoms and receive a personalised natural remedy prescription
          based on ancient Ayurvedic wisdom and modern nutritional science.
        </p>
      </motion.div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-4 mb-10">
        {[
          { n:1, label:'Your Symptoms'    },
          { n:2, label:'More Details'     },
          { n:3, label:'Your Prescription'},
        ].map(({ n, label }, i) => (
          <div key={n} className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                   style={{
                     background: step >= n
                       ? 'linear-gradient(135deg,#2D5016,#4A7C2F)'
                       : 'rgba(255,255,255,0.05)',
                     color:  step >= n ? '#fff' : 'var(--muted)',
                     border: step >= n
                       ? 'none'
                       : '1px solid rgba(255,255,255,0.1)'
                   }}>
                {step > n ? <FaCheckCircle /> : n}
              </div>
              <span className={`text-sm hidden md:block ${step >= n ? 'text-white' : ''}`}
                    style={{ color: step >= n ? 'var(--text)' : 'var(--muted)' }}>
                {label}
              </span>
            </div>
            {i < 2 && (
              <div className="w-12 h-0.5 mx-2 transition-all"
                   style={{ background: step > n ? 'var(--leaf)' : 'rgba(255,255,255,0.1)' }} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">

        {/* ── STEP 1: Symptom Input ── */}
        {step === 1 && (
          <motion.div key="step1"
            initial={{ opacity:0, x:50 }}
            animate={{ opacity:1, x:0  }}
            exit={{    opacity:0, x:-50 }}
            className="glass-green rounded-2xl p-8">

            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <FaLeaf style={{ color:'var(--gold)' }} />
              Describe How You Feel
            </h2>

            {/* Symptom textarea */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2"
                     style={{ color:'var(--muted)' }}>
                Describe your symptoms in detail
              </label>
              <textarea
                name="symptoms"
                value={form.symptoms}
                onChange={handleChange}
                placeholder="e.g. I have been experiencing persistent headaches for the past week, along with dizziness when I stand up quickly. I also feel unusually tired and my vision sometimes gets blurry..."
                rows={5}
                className="nature-input resize-none"
              />
              <p className="text-xs mt-1" style={{ color:'var(--muted)' }}>
                The more detail you provide, the more accurate your prescription will be.
              </p>
            </div>

            {/* Quick symptom buttons */}
            <div className="mb-6">
              <p className="text-sm mb-3" style={{ color:'var(--muted)' }}>
                Or select common symptoms:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Headache','Stomach pain','Joint pain','Fatigue',
                  'Bloating','High blood pressure','Poor sleep',
                  'Skin problems','Anxiety','Diabetes symptoms',
                  'Cold & flu','Anaemia'
                ].map(sym => (
                  <button key={sym}
                    onClick={() => setForm(p => ({
                      ...p,
                      symptoms: p.symptoms
                        ? `${p.symptoms}, ${sym.toLowerCase()}`
                        : sym
                    }))}
                    className="px-3 py-1.5 rounded-full text-sm transition-all hover:scale-105"
                    style={{
                      background:'rgba(74,124,47,0.15)',
                      color:'#7CB95A',
                      border:'1px solid rgba(74,124,47,0.3)'
                    }}>
                    🌿 {sym}
                  </button>
                ))}
              </div>
            </div>

            {/* Personal details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm mb-2" style={{ color:'var(--muted)' }}>
                  Age (optional)
                </label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="e.g. 35"
                  className="nature-input"
                />
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color:'var(--muted)' }}>
                  Gender (optional)
                </label>
                <select name="gender" value={form.gender} onChange={handleChange}
                  className="nature-input">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color:'var(--muted)' }}>
                  Severity: {form.severity}/10
                </label>
                <input
                  type="range"
                  name="severity"
                  min="1" max="10"
                  value={form.severity}
                  onChange={handleChange}
                  className="w-full mt-2"
                  style={{ accentColor:'var(--gold)' }}
                />
                <div className="flex justify-between text-xs mt-1"
                     style={{ color:'var(--muted)' }}>
                  <span>Mild</span>
                  <span>Severe</span>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="rounded-xl p-4 mb-6"
                 style={{ background:'rgba(200,168,75,0.08)', border:'1px solid rgba(200,168,75,0.2)' }}>
              <p className="text-xs" style={{ color:'var(--gold)' }}>
                ⚠️ NutriCure provides natural wellness guidance only.
                This is NOT a medical diagnosis. Always consult a healthcare professional
                for serious medical conditions. If you are experiencing a medical emergency,
                call emergency services immediately.
              </p>
            </div>

            <button onClick={handleSubmit} disabled={loading}
              className="btn-gold w-full flex items-center justify-center gap-3 text-lg"
              style={{ padding:'1rem' }}>
              {loading
                ? <><FaSpinner className="animate-spin" /> Analysing your symptoms...</>
                : <><MdNaturePeople className="text-xl" /> Analyse My Symptoms <FaArrowRight /></>
              }
            </button>
          </motion.div>
        )}

        {/* ── STEP 2: Follow-up Questions ── */}
        {step === 2 && result && (
          <motion.div key="step2"
            initial={{ opacity:0, x:50 }}
            animate={{ opacity:1, x:0  }}
            exit={{    opacity:0, x:-50 }}
            className="glass-green rounded-2xl p-8">

            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <FaLeaf style={{ color:'var(--gold)' }} />
              A Few More Details
            </h2>
            <p className="mb-6" style={{ color:'var(--muted)' }}>
              {result.message}
            </p>

            <div className="space-y-4 mb-8">
              {result.questions?.map((question, i) => (
                <div key={i}
                     className="rounded-xl p-4"
                     style={{ background:'rgba(10,26,5,0.5)', border:'1px solid rgba(74,124,47,0.2)' }}>
                  <label className="block text-sm font-medium text-white mb-2">
                    {i + 1}. {question}
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Your answer..."
                    className="nature-input resize-none text-sm"
                    onChange={e => setFollowUpAnswers(prev => ({
                      ...prev,
                      [question]: e.target.value
                    }))}
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(1)}
                className="btn-primary flex-1">
                Back
              </button>
              <button onClick={handleFollowUp} disabled={loading}
                className="btn-gold flex-1 flex items-center justify-center gap-2">
                {loading
                  ? <><FaSpinner className="animate-spin" /> Analysing...</>
                  : <><FaLeaf /> Get My Prescription</>
                }
              </button>
            </div>
          </motion.div>
        )}

        {/* ── STEP 3: Emergency ── */}
        {step === 3 && result?.type === 'emergency' && (
          <motion.div key="emergency"
            initial={{ opacity:0, scale:0.9 }}
            animate={{ opacity:1, scale:1   }}
            className="rounded-2xl p-8 text-center"
            style={{ background:'rgba(220,53,69,0.15)', border:'2px solid rgba(220,53,69,0.5)' }}>
            <FaExclamationTriangle className="text-6xl mx-auto mb-4 text-red-400" />
            <h2 className="text-3xl font-bold text-red-400 mb-4">
              Medical Emergency Detected
            </h2>
            <p className="text-lg text-white mb-4">{result.message}</p>
            <p className="text-xl font-bold text-red-300 mb-6">{result.action}</p>
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-6">
              <div className="rounded-xl p-4"
                   style={{ background:'rgba(220,53,69,0.2)' }}>
                <p className="text-sm text-red-300 font-bold">Nigeria</p>
                <p className="text-2xl font-bold text-white">{result.numbers?.nigeria}</p>
              </div>
              <div className="rounded-xl p-4"
                   style={{ background:'rgba(220,53,69,0.2)' }}>
                <p className="text-sm text-red-300 font-bold">International</p>
                <p className="text-lg font-bold text-white">{result.numbers?.international}</p>
              </div>
            </div>
            <button onClick={resetDiagnosis} className="btn-primary">
              Start New Diagnosis
            </button>
          </motion.div>
        )}

        {/* ── STEP 3: Full Prescription ── */}
        {step === 3 && result?.type === 'diagnosis' && result.prescription && (
          <motion.div key="prescription"
            initial={{ opacity:0, y:30 }}
            animate={{ opacity:1, y:0  }}>

            {/* Result Header */}
            <div className="glass-green rounded-2xl p-6 mb-6"
                 style={{ border:'1px solid rgba(74,124,47,0.4)' }}>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <FaCheckCircle style={{ color:'var(--leaf)' }} />
                    <span className="text-sm" style={{ color:'var(--muted)' }}>
                      Primary Condition Identified
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-1">
                    {result.primaryCondition}
                  </h2>
                  <p className="text-sm" style={{ color:'var(--muted)' }}>
                    {result.prescription.category}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold mb-1"
                       style={{ color:'var(--gold)' }}>
                    {result.confidence}%
                  </div>
                  <p className="text-xs" style={{ color:'var(--muted)' }}>
                    Match Confidence
                  </p>
                </div>
              </div>

              {/* Alternative conditions */}
              {result.alternativeConditions?.length > 0 && (
                <div className="mt-4 pt-4"
                     style={{ borderTop:'1px solid rgba(74,124,47,0.2)' }}>
                  <p className="text-xs mb-2" style={{ color:'var(--muted)' }}>
                    Also consider:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.alternativeConditions.map((c, i) => (
                      <span key={i} className="badge badge-green text-xs">
                        {c.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Disclaimer */}
            <div className="rounded-xl p-4 mb-6"
                 style={{ background:'rgba(200,168,75,0.08)', border:'1px solid rgba(200,168,75,0.3)' }}>
              {result.prescription.disclaimer.map((d, i) => (
                <p key={i} className="text-xs mb-1" style={{ color:'var(--gold)' }}>{d}</p>
              ))}
            </div>

            {/* Duration */}
            <div className="flex items-center gap-3 rounded-xl p-4 mb-6"
                 style={{ background:'rgba(45,80,22,0.3)', border:'1px solid rgba(74,124,47,0.3)' }}>
              <FaClock style={{ color:'var(--gold)' }} className="text-xl shrink-0" />
              <div>
                <p className="text-white font-semibold">Treatment Duration</p>
                <p style={{ color:'var(--muted)' }}>{result.prescription.duration}</p>
              </div>
            </div>

            {/* Foods to Eat */}
            <div className="prescription-section mb-4">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FaUtensils style={{ color:'#7CB95A' }} />
                Foods to EAT Daily
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {result.prescription.foods.eat.map((food, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm"
                       style={{ color:'var(--muted)' }}>
                    <span className="text-green-400 mt-0.5 shrink-0">✅</span>
                    {food}
                  </div>
                ))}
              </div>
            </div>

            {/* Foods to Avoid */}
            <div className="prescription-section mb-4">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FaExclamationTriangle style={{ color:'#ef4444' }} />
                Foods to AVOID
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {result.prescription.foods.avoid.map((food, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm"
                       style={{ color:'var(--muted)' }}>
                    <span className="text-red-400 mt-0.5 shrink-0">❌</span>
                    {food}
                  </div>
                ))}
              </div>
            </div>

            {/* Fruits */}
            <div className="prescription-section mb-4">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <GiFruitBowl style={{ color:'var(--gold)' }} />
                Healing Fruits Prescription
              </h3>
              <div className="space-y-2">
                {result.prescription.fruits.map((fruit, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm"
                       style={{ color:'var(--muted)' }}>
                    <span className="shrink-0">🍎</span>
                    {fruit}
                  </div>
                ))}
              </div>
            </div>

            {/* Herbs */}
            <div className="prescription-section mb-4">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <GiHerbsBundle style={{ color:'var(--leaf)' }} />
                Herbs & Spices Protocol
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {result.prescription.herbs.map((herb, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm"
                       style={{ color:'var(--muted)' }}>
                    <span className="shrink-0">🌿</span>
                    {herb}
                  </div>
                ))}
              </div>
            </div>

            {/* Nutrients */}
            <div className="prescription-section mb-4">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <GiMedicines style={{ color:'#8B4513' }} />
                Key Nutrients Needed
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {result.prescription.nutrients.map((nutrient, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm"
                       style={{ color:'var(--muted)' }}>
                    <span className="shrink-0">💊</span>
                    {nutrient}
                  </div>
                ))}
              </div>
            </div>

            {/* Meal Plan */}
            <div className="prescription-section mb-4">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FaUtensils style={{ color:'var(--gold)' }} />
                Daily Meal Plan
              </h3>
              <div className="space-y-3">
                {Object.entries(result.prescription.mealPlan).map(([time, meal]) => (
                  <div key={time} className="flex gap-4 items-start">
                    <span className="text-xs font-bold px-3 py-1 rounded-full capitalize shrink-0"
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
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FaHeart style={{ color:'var(--gold)' }} />
                Lifestyle Recommendations
              </h3>
              <div className="space-y-2">
                {result.prescription.lifestyle.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm"
                       style={{ color:'var(--muted)' }}>
                    <span className="shrink-0">🌱</span>
                    {tip}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <button onClick={() => window.print()}
                className="btn-primary flex items-center gap-2 flex-1">
                <FaPrint /> Print Prescription
              </button>
              <button onClick={resetDiagnosis}
                className="btn-gold flex items-center gap-2 flex-1">
                <FaRedo /> New Diagnosis
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Diagnosis