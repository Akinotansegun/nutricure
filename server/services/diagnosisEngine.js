const { conditions, emergencyKeywords } = require('./conditionsData')

// ── Check for Emergency ───────────────────────────────
const checkEmergency = (text) => {
  const lower = text.toLowerCase()
  return emergencyKeywords.some(keyword => lower.includes(keyword))
}

// ── Extract Keywords from Text ────────────────────────
const extractKeywords = (text) => {
  const lower = text.toLowerCase()
  const words = lower.split(/[\s,.-]+/)
  return words
}

// ── Score Conditions Against Symptoms ─────────────────
const scoreConditions = (userText, additionalSymptoms = []) => {
  const lower      = userText.toLowerCase()
  const allInput   = `${lower} ${additionalSymptoms.join(' ').toLowerCase()}`

  const scored = conditions.map(condition => {
    let score = 0

    // Check keywords
    condition.keywords.forEach(keyword => {
      if (allInput.includes(keyword.toLowerCase())) {
        score += 3
      }
    })

    // Check symptoms
    condition.symptoms.forEach(symptom => {
      if (allInput.includes(symptom.toLowerCase())) {
        score += 2
      }
    })

    // Check condition name
    if (allInput.includes(condition.name.toLowerCase())) {
      score += 5
    }

    // Check category
    if (allInput.includes(condition.category.toLowerCase())) {
      score += 2
    }

    return { ...condition, score }
  })

  // Return sorted by score, filter out zero scores
  return scored
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score)
}

// ── Generate Follow-up Questions ──────────────────────
const generateFollowUpQuestions = (topConditions) => {
  const questions = []

  if (topConditions.length === 0) {
    return [
      'How long have you been experiencing these symptoms?',
      'On a scale of 1-10, how severe are your symptoms?',
      'Do you have any existing medical conditions?',
      'Are you currently taking any medications?',
      'How old are you and what is your gender?',
    ]
  }

  // Generic questions always asked
  questions.push('How long have you been experiencing these symptoms?')
  questions.push('On a scale of 1-10, how severe are your symptoms?')

  // Condition-specific questions
  const top = topConditions[0]

  if (top.category === 'Digestive Health') {
    questions.push('Do you experience symptoms after eating specific foods?')
    questions.push('Have you noticed any changes in your bowel movements?')
    questions.push('Do you experience nausea or vomiting?')
  }

  if (top.category === 'Cardiovascular Health') {
    questions.push('Do you have a family history of heart disease?')
    questions.push('Have you measured your blood pressure recently?')
    questions.push('Do you experience chest pain or shortness of breath?')
  }

  if (top.category === 'Metabolic Health') {
    questions.push('Do you experience excessive thirst or frequent urination?')
    questions.push('Have you had a recent blood sugar test?')
    questions.push('Do you have a family history of diabetes?')
  }

  if (top.category === 'Mental & Nervous Health') {
    questions.push('How is your sleep quality?')
    questions.push('Have you been under significant stress recently?')
    questions.push('Do you experience panic attacks or racing heart?')
  }

  if (top.category === 'Immunity & Infections') {
    questions.push('Do you have a fever? If so, what temperature?')
    questions.push('Have you been in contact with someone who is sick?')
    questions.push('Do you have any allergies?')
  }

  if (top.category === 'Skin Health') {
    questions.push('When did the skin issues first appear?')
    questions.push('Does anything make it better or worse?')
    questions.push('Do you have any known food allergies?')
  }

  if (top.category === 'Blood Health') {
    questions.push('Do you feel unusually tired even after rest?')
    questions.push('Have you noticed pale skin or gums?')
    questions.push('Do you follow a vegetarian or vegan diet?')
  }

  if (top.category === 'Musculoskeletal Health') {
    questions.push('Which specific joints or areas are affected?')
    questions.push('Is the pain worse in the morning or evening?')
    questions.push('Have you had any recent injuries?')
  }

  // Always add these
  questions.push('Do you have any existing medical conditions?')
  questions.push('Are you currently taking any medications?')

  // Return unique questions, max 5
  return [...new Set(questions)].slice(0, 5)
}

// ── Build Prescription ────────────────────────────────
const buildPrescription = (condition, userAge, userGender, severity) => {
  const base = condition.prescription

  // Adjust duration based on severity
  let duration = base.duration
  if (severity >= 8) {
    duration = 'Please consult a doctor immediately alongside these recommendations'
  } else if (severity >= 6) {
    duration = `${base.duration} — monitor closely`
  }

  return {
    conditionName:  condition.name,
    category:       condition.category,
    severity:       condition.severity,
    duration,
    summary:        base.summary,
    disclaimer: [
      '⚠️ This is a natural wellness recommendation, NOT a medical diagnosis.',
      '🏥 Please consult a qualified healthcare professional for proper diagnosis.',
      '🚨 If symptoms worsen or are severe, seek immediate medical attention.',
      '💊 Do not stop any prescribed medication without consulting your doctor.',
      '✅ These recommendations are complementary to, not a replacement for, medical care.',
    ],
    foods: {
      eat:   base.foods.eat,
      avoid: base.foods.avoid,
    },
    fruits:     base.fruits,
    herbs:      base.herbs,
    nutrients:  base.nutrients,
    mealPlan:   base.mealPlan,
    lifestyle:  base.lifestyle,
    emergency:  condition.emergency,
    emergencySymptoms: condition.emergencySymptoms || [],
  }
}

// ── Main Diagnosis Function ───────────────────────────
const diagnose = (symptomText, additionalInfo = {}) => {
  const { age, gender, severity = 5, additionalSymptoms = [] } = additionalInfo

  // Check emergency first
  if (checkEmergency(symptomText)) {
    return {
      type:      'emergency',
      message:   '🚨 EMERGENCY: Your symptoms may require immediate medical attention!',
      action:    'Please call emergency services or go to the nearest hospital immediately.',
      emergency: true,
    }
  }

  // Score conditions
  const scored = scoreConditions(symptomText, additionalSymptoms)

  if (scored.length === 0) {
    return {
      type:       'unclear',
      message:    'I need more information to provide accurate recommendations.',
      questions:  generateFollowUpQuestions([]),
      needsMore:  true,
    }
  }

  // Get top conditions
  const topConditions  = scored.slice(0, 3)
  const primaryMatch   = topConditions[0]

  // If score is too low, ask follow-up questions
  if (primaryMatch.score < 3) {
    return {
      type:      'needsInfo',
      message:   'Based on what you have described, I need a few more details.',
      questions: generateFollowUpQuestions(topConditions),
      needsMore: true,
    }
  }

  // Build prescription
  const prescription = buildPrescription(primaryMatch, age, gender, severity)

  return {
    type:            'diagnosis',
    primaryCondition: primaryMatch.name,
    confidence:       Math.min(Math.round((primaryMatch.score / 15) * 100), 92),
    alternativeConditions: topConditions.slice(1).map(c => ({
      name:     c.name,
      category: c.category,
    })),
    prescription,
    followUpQuestions: generateFollowUpQuestions(topConditions),
    needsMore: false,
  }
}

module.exports = { diagnose, checkEmergency, scoreConditions }