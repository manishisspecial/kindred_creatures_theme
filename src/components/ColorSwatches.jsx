import React, { useState, useEffect } from 'react'
import { colorSchemes, functionalColors } from '../data/colorSchemes'

const ColorSwatches = () => {
  const [selectedScheme, setSelectedScheme] = useState('option1')
  const [copiedHex, setCopiedHex] = useState(null)
  const [hoveredColor, setHoveredColor] = useState(null)
  const currentScheme = colorSchemes[selectedScheme]

  // Toast notification for copied hex
  useEffect(() => {
    if (copiedHex) {
      const timer = setTimeout(() => setCopiedHex(null), 2000)
      return () => clearTimeout(timer)
    }
  }, [copiedHex])

  const copyToClipboard = async (hex, e) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const ColorCard = ({ name, hex, usage, textColor = '#333333' }) => {
    const [isHovered, setIsHovered] = useState(false)
    const isCopied = copiedHex === hex

    return (
      <div 
        className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer group relative"
        onMouseEnter={() => {
          setIsHovered(true)
          setHoveredColor(hex)
        }}
        onMouseLeave={() => {
          setIsHovered(false)
          setHoveredColor(null)
        }}
      >
        {/* Glow effect on hover */}
        <div 
          className={`absolute inset-0 rounded-lg transition-opacity duration-300 ${
            isHovered ? 'opacity-20' : 'opacity-0'
          }`}
          style={{ 
            backgroundColor: hex,
            filter: 'blur(20px)',
            zIndex: 0
          }}
        />
        
        <div 
          className="h-32 w-full relative z-10 transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: hex }}
        >
          {/* Copy button overlay */}
          <div className={`absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={(e) => copyToClipboard(hex, e)}
              className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-lg font-semibold shadow-lg transform hover:scale-110 transition-transform"
            >
              {isCopied ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>
        </div>
        <div className="p-4 relative z-10">
          <h3 className="font-semibold text-lg mb-1 transition-colors duration-300" style={{ color: textColor }}>{name}</h3>
          <div className="flex items-center gap-2 mb-2">
            <p 
              className="text-sm font-mono cursor-pointer hover:font-bold transition-all"
              style={{ color: '#777777' }}
              onClick={(e) => copyToClipboard(hex, e)}
              title="Click to copy"
            >
              {hex}
            </p>
            {isCopied && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full animate-pulse">
                Copied!
              </span>
            )}
          </div>
          <p className="text-sm" style={{ color: '#777777' }}>{usage}</p>
        </div>
      </div>
    )
  }

  const ButtonPreview = ({ button }) => {
    const [isHovered, setIsHovered] = useState(false)
    const [isPressed, setIsPressed] = useState(false)
    
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
        <h3 className="font-semibold text-lg mb-4" style={{ color: '#333333' }}>{button.type}</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-4 flex-wrap">
            <button 
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 transform ${
                isPressed ? 'scale-95' : 'scale-100'
              } ${button.type !== 'Disabled' ? 'hover:shadow-lg active:scale-95' : ''}`}
              style={isHovered && button.hover !== 'none' ? button.hoverStyle : button.style}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => {
                setIsHovered(false)
                setIsPressed(false)
              }}
              onMouseDown={() => setIsPressed(true)}
              onMouseUp={() => setIsPressed(false)}
              disabled={button.type === 'Disabled'}
            >
              {button.type} Button
            </button>
            <div className="text-sm space-y-1" style={{ color: '#777777' }}>
              <p><span className="font-semibold">BG:</span> {button.bg}</p>
              <p><span className="font-semibold">Text:</span> {button.text}</p>
              <p><span className="font-semibold">Hover:</span> {button.hover}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const TextStylePreview = ({ style }) => {
    const [isHovered, setIsHovered] = useState(false)
    
    return (
      <div 
        className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="mb-2">
          <p 
            className={`text-2xl font-bold mb-1 transition-all duration-300 ${
              isHovered ? 'scale-105' : 'scale-100'
            }`}
            style={{ 
              color: style.color, 
              fontWeight: style.weight.split('-')[0] 
            }}
          >
            {style.type}
          </p>
          <p 
            className="text-base transition-all duration-300"
            style={{ 
              color: style.color, 
              fontWeight: style.weight.split('-')[0] 
            }}
          >
            Sample text demonstrating {style.type.toLowerCase()}
          </p>
        </div>
        <div className="mt-4 text-sm space-y-1" style={{ color: '#777777' }}>
          <p><span className="font-semibold">Color:</span> {style.color}</p>
          <p><span className="font-semibold">Weight:</span> {style.weight}</p>
          <p><span className="font-semibold">Usage:</span> {style.usage}</p>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
      style={{ backgroundColor: currentScheme.backgrounds[0].color }}
    >
      {/* Decorative gradient overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-5 z-0"
        style={{
          background: `radial-gradient(circle at 20% 50%, ${currentScheme.brandCore[0]?.hex || '#009688'} 0%, transparent 50%),
                       radial-gradient(circle at 80% 80%, ${currentScheme.brandCore[1]?.hex || '#C2185B'} 0%, transparent 50%)`
        }}
      />

      {/* Header */}
      <div 
        className="text-white rounded-lg shadow-lg p-8 mb-8 transition-all duration-500 relative overflow-hidden z-10"
        style={{ backgroundColor: currentScheme.headerBg }}
      >
        {/* Animated background gradient */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: `linear-gradient(135deg, ${currentScheme.brandCore[0]?.hex || '#009688'} 0%, ${currentScheme.brandCore[1]?.hex || '#C2185B'} 100%)`
          }}
        />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-6 mb-6">
            <div className="relative group">
              <img 
                src="/Kindred Creatures.jpeg" 
                alt="Kindred Creatures Logo" 
                className="h-20 w-20 object-contain rounded-lg bg-white p-2 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 rounded-lg bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 transition-all duration-300 hover:scale-105 inline-block">
                Kindred Creatures
              </h1>
              <p className="text-xl opacity-90">Full Website Color System</p>
            </div>
          </div>
          
          {/* Color Scheme Selector */}
          <div className="mt-6 pt-6 border-t border-white/20">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎨</span>
              Choose Color Scheme:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(colorSchemes).map(([key, scheme]) => (
                <button
                  key={key}
                  onClick={() => setSelectedScheme(key)}
                  className={`p-4 rounded-lg text-left transition-all duration-300 transform ${
                    selectedScheme === key 
                      ? 'bg-white/30 ring-2 ring-white scale-105 shadow-xl' 
                      : 'bg-white/10 hover:bg-white/20 hover:scale-[1.02]'
                  }`}
                >
                  <div className="font-semibold mb-1 flex items-center gap-2">
                    {selectedScheme === key && <span className="text-lg">✨</span>}
                    {scheme.name}
                  </div>
                  <div className="text-sm opacity-90">{scheme.description}</div>
                  {selectedScheme === key && (
                    <div className="mt-2 text-sm font-bold animate-pulse">✓ Selected</div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Current Scheme Info */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.01] relative overflow-hidden">
          <div 
            className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full -mr-16 -mt-16"
            style={{ backgroundColor: currentScheme.brandCore[0]?.hex || '#009688' }}
          />
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-2" style={{ color: currentScheme.textStyles[0].color }}>
              <span className="text-3xl">🌈</span>
              {currentScheme.name}
            </h2>
            <p className="text-lg" style={{ color: currentScheme.textStyles[2].color }}>
              {currentScheme.description}
            </p>
          </div>
        </div>

        {/* Brand Core */}
        <section className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3" style={{ color: currentScheme.textStyles[0].color }}>
            <span className="text-4xl">🎯</span>
            <span>1. Brand Core</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentScheme.brandCore.map((color) => (
              <ColorCard 
                key={color.name}
                name={color.name}
                hex={color.hex}
                usage={color.usage}
                textColor={currentScheme.textStyles[0].color}
              />
            ))}
          </div>
        </section>

        {/* Extended Neutrals */}
        <section className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3" style={{ color: currentScheme.textStyles[0].color }}>
            <span className="text-4xl">⚪</span>
            <span>2. Extended Neutrals</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentScheme.extendedNeutrals.map((color) => (
              <ColorCard 
                key={color.name}
                name={color.name}
                hex={color.hex}
                usage={color.usage}
                textColor={currentScheme.textStyles[0].color}
              />
            ))}
          </div>
        </section>

        {/* Functional Colors */}
        <section className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3" style={{ color: currentScheme.textStyles[0].color }}>
            <span className="text-4xl">⚡</span>
            <span>3. Functional Colors</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {functionalColors.map((color) => (
              <ColorCard 
                key={color.name}
                name={color.name}
                hex={color.hex}
                usage={color.usage}
                textColor={currentScheme.textStyles[0].color}
              />
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3" style={{ color: currentScheme.textStyles[0].color }}>
            <span className="text-4xl">🔘</span>
            <span>4. Buttons</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentScheme.buttons.map((button) => (
              <ButtonPreview key={button.type} button={button} />
            ))}
          </div>
        </section>

        {/* Text Styles */}
        <section className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3" style={{ color: currentScheme.textStyles[0].color }}>
            <span className="text-4xl">✍️</span>
            <span>5. Text Styles</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentScheme.textStyles.map((style) => (
              <TextStylePreview key={style.type} style={style} />
            ))}
          </div>
        </section>

        {/* Backgrounds & Layouts */}
        <section className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3" style={{ color: currentScheme.textStyles[0].color }}>
            <span className="text-4xl">🖼️</span>
            <span>6. Backgrounds & Layouts</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentScheme.backgrounds.map((bg) => (
              <div 
                key={bg.section} 
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] group"
              >
                <div 
                  className="h-24 w-full transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: bg.color }}
                />
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2" style={{ color: currentScheme.textStyles[0].color }}>
                    {bg.section}
                  </h3>
                  <p 
                    className="text-sm font-mono mb-2 cursor-pointer hover:font-bold transition-all"
                    style={{ color: '#777777' }}
                    onClick={(e) => copyToClipboard(bg.color, e)}
                    title="Click to copy"
                  >
                    {bg.color}
                  </p>
                  <p className="text-sm" style={{ color: '#777777' }}>{bg.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer 
        className="mt-16 text-white rounded-lg shadow-lg p-8 transition-all duration-500 relative overflow-hidden"
        style={{ backgroundColor: currentScheme.headerBg }}
      >
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: `linear-gradient(135deg, ${currentScheme.brandCore[0]?.hex || '#009688'} 0%, ${currentScheme.brandCore[1]?.hex || '#C2185B'} 100%)`
          }}
        />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <p className="opacity-90 text-lg">
            <span className="text-2xl mr-2">✨</span>
            Kindred Creatures Color System - {currentScheme.name}
            <span className="text-2xl ml-2">✨</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default ColorSwatches
