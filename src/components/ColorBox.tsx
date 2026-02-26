import { useState } from 'react'

type ColorBoxProps = {
  initialColor?: string
  colorOptions?: string[]
}

function ColorBox({ initialColor = '#ff5733', colorOptions }: ColorBoxProps) {
  const [color, setColor] = useState(initialColor)

  const changeColor = () => {
    if (colorOptions && colorOptions.length > 0) {
      // Choisir une couleur aléatoire depuis colorOptions
      const random = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      setColor(random)
    } else {
      // Générer une couleur hex aléatoire
      const randomColor = '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')
      setColor(randomColor)
    }
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        width: '150px',
        height: '150px',
        backgroundColor: color,
        margin: '1rem auto'
      }} />
      <button onClick={changeColor}>Changer de couleur</button>
    </div>
  )
}

export default ColorBox