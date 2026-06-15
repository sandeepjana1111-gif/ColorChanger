import React, { useState } from 'react'
import ColorApp from './components/ColorApp'

const App = () => {
  const [color, setColor] = useState('gray')

  const colors = ['Orange', 'Blue', 'Red', 'Yellow', 'Cyan', 'Pink', 'Green']

  return (
    <div
      className="flex justify-center flex-col items-center min-h-screen duration-700 "
      style={{ backgroundColor: color }}
    >
      <ColorApp setColor={setColor} colors={colors} />
    </div>
  )
}

export default App
