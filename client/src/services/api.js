import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
})

// ── Symptoms & Diagnosis ──────────────────────────────
export const analyzeSymptoms    = (data) => api.post('/symptoms/analyze', data)
export const submitFollowUp     = (data) => api.post('/symptoms/followup', data)
export const quickCheck         = (sym)  => api.get(`/symptoms/quick/${sym}`)
export const getAllConditions    = ()     => api.get('/symptoms/conditions')

// ── Remedies ──────────────────────────────────────────
export const getRemedies            = (params) => api.get('/remedies', { params })
export const getRemedy              = (id)     => api.get(`/remedies/${id}`)
export const getRemediesByCondition = (id)     => api.get(`/remedies/condition/${id}`)
export const getRemedyCategories    = ()       => api.get('/remedies/meta/categories')

// ── Nutrition ─────────────────────────────────────────
export const getNutritionFoods  = (params) => api.get('/nutrition', { params })
export const getNutritionFood   = (id)     => api.get(`/nutrition/${id}`)
export const getNutritionTypes  = ()       => api.get('/nutrition/meta/types')

// ── Conditions ────────────────────────────────────────
export const getConditions           = (params) => api.get('/conditions', { params })
export const getCondition            = (id)     => api.get(`/conditions/${id}`)
export const getConditionsByCategory = (cat)    => api.get(`/conditions/category/${cat}`)
export const getConditionCategories  = ()       => api.get('/conditions/meta/categories')

export default api