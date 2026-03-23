import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState(null)
  const [status, setStatus] = useState('')
  const [suggestion, setSuggestion] = useState('')

  const getBMIStatus = (bmi) => {
    if (bmi < 18.5) return "Underweight 😟"
    if (bmi < 25) return "Normal weight ✅"
    if (bmi < 30) return "Overweight ⚠️"
    return "Obese 🚨"
  }

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter valid values")
      return
    }

    const h = parseFloat(height) / 100
    const w = parseFloat(weight)

    if (h <= 0 || w <= 0) {
      alert("Height and Weight must be positive")
      return
    }

    const bmiValue = w / (h * h)
    setBmi(bmiValue)

    const currentStatus = getBMIStatus(bmiValue)
    setStatus(currentStatus)

    // Suggestions with height info
    if (bmiValue < 18.5) {
      const minWeight = 18.5 * h * h
      setSuggestion(
        `Gain ${(minWeight - w).toFixed(2)} kg to reach normal weight 💪. 
        Also, height increase is limited, but good posture, stretching, and nutrition may help (if you're still growing) 😄`
      )
    } 
    else if (bmiValue >= 25) {
      const maxWeight = 24.9 * h * h
      setSuggestion(
        `Lose ${(w - maxWeight).toFixed(2)} kg to reach normal weight. 
        You can't reduce height 😄, but better posture can make you look taller!`
      )
    } 
    else {
      setSuggestion(
        "You are perfectly fit! 😄 Maintain your lifestyle. Good posture always helps you look taller!"
      )
    }
  }

  const reset = () => {
    setHeight('')
    setWeight('')
    setBmi(null)
    setStatus('')
    setSuggestion('')
  }

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <button onClick={calculateBMI}>Calculate BMI</button>
      <button onClick={reset}>Reset</button>

      {bmi !== null && (
        <div className="result">
          <h2>BMI: {bmi.toFixed(2)}</h2>
          <p>{status}</p>
          <p>{suggestion}</p>
        </div>
      )}
    </div>
  )
}

export default App