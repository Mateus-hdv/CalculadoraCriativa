
import { useState } from 'react'
import './App.css'

export default function App() {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState<string>('')
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')

  const keys = [
    '7','8','9','DEL',
    '4','5','6','+',
    '1','2','3','-',
    '.','0','=','*',
    'C','(',')','/'
  ]

  function handleKeyPress(k: string) {
  // Criar o som dentro do evento de clique
  const clickSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-1120.mp3')
  clickSound.volume = 0.4

  // Toca o som apenas se o usuário já interagiu
  const playSound = async () => {
    try {
      await clickSound.play()
    } catch (error) {
      console.warn('Som bloqueado até interação do usuário:', error)
    }
  }

  playSound()


// Força o Edge e Chrome a destravarem o som
document.body.addEventListener('click', () => {
  clickSound.play().catch(() => {})
}, { once: true })

clickSound.play().catch(() => {})
    if (k === 'C') return (setExpression(''), setResult(''))
    if (k === 'DEL') return setExpression(expression.slice(0, -1))
    if (k === '=') {
      try {
         // eslint-disable-next-line no-eval
  const r = eval(expression)
  setResult(String(r))
} catch {
  setResult('Erro')
      }
      return
    }
    setExpression(expression + k)
  }

  return (
    <div className={`app ${theme}`}>
      <div className="calculator">
        <div className="theme-toggle">
          <label>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
            />
            {theme === 'dark' ? '🌙' : '☀️'}
          </label>
        </div>

        <div className="display">
          <div className="expression">{expression || '0'}</div>
          <div className="result">{result !== null ? result : ''}</div>
        </div>

        <div className="keypad">
          {keys.map(k => (
            <button key={k} onClick={() => handleKeyPress(k)}>{k}</button>
          ))}
        </div>
      </div>
    </div>
  )
}