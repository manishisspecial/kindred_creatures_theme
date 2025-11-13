// Color Scheme Definitions

export const colorSchemes = {
  option1: {
    name: 'Option 1: Logo Colors (Original)',
    description: 'Exact logo colors - Teal, Magenta, Yellow - vibrant and true to brand',
    brandCore: [
      { name: 'Primary Teal', hex: '#009688', usage: 'Main brand color — buttons, links, icons, highlights' },
      { name: 'Accent Magenta', hex: '#C2185B', usage: 'CTA highlights, hover states, badges' },
      { name: 'Support Yellow', hex: '#FBC02D', usage: 'Icons, notifications, accent highlights' },
      { name: 'Neutral Cream', hex: '#FAF5EF', usage: 'Background for pages and sections' },
      { name: 'Text Dark Gray', hex: '#333333', usage: 'Primary text' },
    ],
    extendedNeutrals: [
      { name: 'Light Gray', hex: '#EAEAEA', usage: 'Borders, dividers, background boxes' },
      { name: 'Medium Gray', hex: '#777777', usage: 'Secondary text' },
      { name: 'Off White', hex: '#FFFFFF', usage: 'Cards, inner containers' },
    ],
    buttons: [
      { 
        type: 'Primary', 
        bg: '#009688', 
        text: '#FFFFFF', 
        hover: '#00796B', 
        border: 'none',
        style: { backgroundColor: '#009688', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#00796B' }
      },
      { 
        type: 'Secondary', 
        bg: '#C2185B', 
        text: '#FFFFFF', 
        hover: '#AD1457', 
        border: 'none',
        style: { backgroundColor: '#C2185B', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#AD1457' }
      },
      { 
        type: 'Outline', 
        bg: 'transparent', 
        text: '#009688', 
        hover: '#E0F2F1', 
        border: '#009688',
        style: { backgroundColor: 'transparent', color: '#009688', border: '2px solid #009688' },
        hoverStyle: { backgroundColor: '#E0F2F1' }
      },
      { 
        type: 'Disabled', 
        bg: '#E0E0E0', 
        text: '#9E9E9E', 
        hover: 'none', 
        border: 'none',
        style: { backgroundColor: '#E0E0E0', color: '#9E9E9E', cursor: 'not-allowed' },
        hoverStyle: {}
      },
    ],
    textStyles: [
      { type: 'Heading (H1-H3)', color: '#333333', weight: '600-700', usage: 'Page & section titles' },
      { type: 'Body Text', color: '#444444', weight: '400', usage: 'Paragraphs' },
      { type: 'Muted Text', color: '#777777', weight: '400', usage: 'Descriptions, captions' },
      { type: 'Link Text', color: '#009688', weight: '500', usage: 'Navigation, inline links' },
      { type: 'CTA Text', color: '#C2185B', weight: '600', usage: 'Buttons, highlights' },
    ],
    backgrounds: [
      { section: 'Main Background', color: '#FAF5EF', description: 'Soft neutral tone' },
      { section: 'Header/Footer', color: '#009688', description: 'Strong brand identity' },
      { section: 'Card/Container', color: '#FFFFFF', description: 'Clean contrast' },
      { section: 'Hover State', color: '#E0F2F1', description: 'Subtle interactivity feedback' },
    ],
    headerBg: '#009688',
  },
  
  option2: {
    name: 'Option 2: Softer Muted',
    description: 'Softer, muted versions of logo colors - gentle and approachable',
    brandCore: [
      { name: 'Primary Teal (Soft)', hex: '#26A69A', usage: 'Main brand color — buttons, links, icons, highlights' },
      { name: 'Accent Magenta (Soft)', hex: '#E91E63', usage: 'CTA highlights, hover states, badges' },
      { name: 'Support Yellow (Soft)', hex: '#FFD54F', usage: 'Icons, notifications, accent highlights' },
      { name: 'Neutral Cream', hex: '#FAF5EF', usage: 'Background for pages and sections' },
      { name: 'Text Dark Gray', hex: '#333333', usage: 'Primary text' },
    ],
    extendedNeutrals: [
      { name: 'Light Gray', hex: '#EAEAEA', usage: 'Borders, dividers, background boxes' },
      { name: 'Medium Gray', hex: '#777777', usage: 'Secondary text' },
      { name: 'Off White', hex: '#FFFFFF', usage: 'Cards, inner containers' },
    ],
    buttons: [
      { 
        type: 'Primary', 
        bg: '#26A69A', 
        text: '#FFFFFF', 
        hover: '#00897B', 
        border: 'none',
        style: { backgroundColor: '#26A69A', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#00897B' }
      },
      { 
        type: 'Secondary', 
        bg: '#E91E63', 
        text: '#FFFFFF', 
        hover: '#C2185B', 
        border: 'none',
        style: { backgroundColor: '#E91E63', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#C2185B' }
      },
      { 
        type: 'Outline', 
        bg: 'transparent', 
        text: '#26A69A', 
        hover: '#E0F2F1', 
        border: '#26A69A',
        style: { backgroundColor: 'transparent', color: '#26A69A', border: '2px solid #26A69A' },
        hoverStyle: { backgroundColor: '#E0F2F1' }
      },
      { 
        type: 'Disabled', 
        bg: '#E0E0E0', 
        text: '#9E9E9E', 
        hover: 'none', 
        border: 'none',
        style: { backgroundColor: '#E0E0E0', color: '#9E9E9E', cursor: 'not-allowed' },
        hoverStyle: {}
      },
    ],
    textStyles: [
      { type: 'Heading (H1-H3)', color: '#333333', weight: '600-700', usage: 'Page & section titles' },
      { type: 'Body Text', color: '#444444', weight: '400', usage: 'Paragraphs' },
      { type: 'Muted Text', color: '#777777', weight: '400', usage: 'Descriptions, captions' },
      { type: 'Link Text', color: '#26A69A', weight: '500', usage: 'Navigation, inline links' },
      { type: 'CTA Text', color: '#E91E63', weight: '600', usage: 'Buttons, highlights' },
    ],
    backgrounds: [
      { section: 'Main Background', color: '#FAF5EF', description: 'Soft neutral tone' },
      { section: 'Header/Footer', color: '#26A69A', description: 'Gentle brand identity' },
      { section: 'Card/Container', color: '#FFFFFF', description: 'Clean contrast' },
      { section: 'Hover State', color: '#E0F2F1', description: 'Subtle interactivity feedback' },
    ],
    headerBg: '#26A69A',
  },

  option3: {
    name: 'Option 3: Deeper Rich',
    description: 'Deeper, richer versions of logo colors - bold and confident',
    brandCore: [
      { name: 'Primary Teal (Deep)', hex: '#00695C', usage: 'Main brand color — buttons, links, icons, highlights' },
      { name: 'Accent Magenta (Deep)', hex: '#AD1457', usage: 'CTA highlights, hover states, badges' },
      { name: 'Support Yellow (Deep)', hex: '#F9A825', usage: 'Icons, notifications, accent highlights' },
      { name: 'Neutral Cream', hex: '#FAF5EF', usage: 'Background for pages and sections' },
      { name: 'Text Dark Gray', hex: '#333333', usage: 'Primary text' },
    ],
    extendedNeutrals: [
      { name: 'Light Gray', hex: '#EAEAEA', usage: 'Borders, dividers, background boxes' },
      { name: 'Medium Gray', hex: '#777777', usage: 'Secondary text' },
      { name: 'Off White', hex: '#FFFFFF', usage: 'Cards, inner containers' },
    ],
    buttons: [
      { 
        type: 'Primary', 
        bg: '#00695C', 
        text: '#FFFFFF', 
        hover: '#004D40', 
        border: 'none',
        style: { backgroundColor: '#00695C', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#004D40' }
      },
      { 
        type: 'Secondary', 
        bg: '#AD1457', 
        text: '#FFFFFF', 
        hover: '#880E4F', 
        border: 'none',
        style: { backgroundColor: '#AD1457', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#880E4F' }
      },
      { 
        type: 'Outline', 
        bg: 'transparent', 
        text: '#00695C', 
        hover: '#B2DFDB', 
        border: '#00695C',
        style: { backgroundColor: 'transparent', color: '#00695C', border: '2px solid #00695C' },
        hoverStyle: { backgroundColor: '#B2DFDB' }
      },
      { 
        type: 'Disabled', 
        bg: '#E0E0E0', 
        text: '#9E9E9E', 
        hover: 'none', 
        border: 'none',
        style: { backgroundColor: '#E0E0E0', color: '#9E9E9E', cursor: 'not-allowed' },
        hoverStyle: {}
      },
    ],
    textStyles: [
      { type: 'Heading (H1-H3)', color: '#333333', weight: '600-700', usage: 'Page & section titles' },
      { type: 'Body Text', color: '#444444', weight: '400', usage: 'Paragraphs' },
      { type: 'Muted Text', color: '#777777', weight: '400', usage: 'Descriptions, captions' },
      { type: 'Link Text', color: '#00695C', weight: '500', usage: 'Navigation, inline links' },
      { type: 'CTA Text', color: '#AD1457', weight: '600', usage: 'Buttons, highlights' },
    ],
    backgrounds: [
      { section: 'Main Background', color: '#FAF5EF', description: 'Soft neutral tone' },
      { section: 'Header/Footer', color: '#00695C', description: 'Bold brand identity' },
      { section: 'Card/Container', color: '#FFFFFF', description: 'Clean contrast' },
      { section: 'Hover State', color: '#B2DFDB', description: 'Subtle interactivity feedback' },
    ],
    headerBg: '#00695C',
  },

  option4: {
    name: 'Option 4: Balanced Extended',
    description: 'Logo colors with extended complementary palette - versatile and complete',
    brandCore: [
      { name: 'Primary Teal', hex: '#009688', usage: 'Main brand color — buttons, links, icons, highlights' },
      { name: 'Accent Magenta', hex: '#C2185B', usage: 'CTA highlights, hover states, badges' },
      { name: 'Support Yellow', hex: '#FBC02D', usage: 'Icons, notifications, accent highlights' },
      { name: 'Complementary Cyan', hex: '#00BCD4', usage: 'Additional accent for variety' },
      { name: 'Neutral Cream', hex: '#FAF5EF', usage: 'Background for pages and sections' },
      { name: 'Text Dark Gray', hex: '#333333', usage: 'Primary text' },
    ],
    extendedNeutrals: [
      { name: 'Light Gray', hex: '#EAEAEA', usage: 'Borders, dividers, background boxes' },
      { name: 'Medium Gray', hex: '#777777', usage: 'Secondary text' },
      { name: 'Off White', hex: '#FFFFFF', usage: 'Cards, inner containers' },
    ],
    buttons: [
      { 
        type: 'Primary', 
        bg: '#009688', 
        text: '#FFFFFF', 
        hover: '#00796B', 
        border: 'none',
        style: { backgroundColor: '#009688', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#00796B' }
      },
      { 
        type: 'Secondary', 
        bg: '#C2185B', 
        text: '#FFFFFF', 
        hover: '#AD1457', 
        border: 'none',
        style: { backgroundColor: '#C2185B', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#AD1457' }
      },
      { 
        type: 'Tertiary', 
        bg: '#00BCD4', 
        text: '#FFFFFF', 
        hover: '#0097A7', 
        border: 'none',
        style: { backgroundColor: '#00BCD4', color: '#FFFFFF' },
        hoverStyle: { backgroundColor: '#0097A7' }
      },
      { 
        type: 'Outline', 
        bg: 'transparent', 
        text: '#009688', 
        hover: '#E0F2F1', 
        border: '#009688',
        style: { backgroundColor: 'transparent', color: '#009688', border: '2px solid #009688' },
        hoverStyle: { backgroundColor: '#E0F2F1' }
      },
      { 
        type: 'Disabled', 
        bg: '#E0E0E0', 
        text: '#9E9E9E', 
        hover: 'none', 
        border: 'none',
        style: { backgroundColor: '#E0E0E0', color: '#9E9E9E', cursor: 'not-allowed' },
        hoverStyle: {}
      },
    ],
    textStyles: [
      { type: 'Heading (H1-H3)', color: '#333333', weight: '600-700', usage: 'Page & section titles' },
      { type: 'Body Text', color: '#444444', weight: '400', usage: 'Paragraphs' },
      { type: 'Muted Text', color: '#777777', weight: '400', usage: 'Descriptions, captions' },
      { type: 'Link Text', color: '#009688', weight: '500', usage: 'Navigation, inline links' },
      { type: 'CTA Text', color: '#C2185B', weight: '600', usage: 'Buttons, highlights' },
    ],
    backgrounds: [
      { section: 'Main Background', color: '#FAF5EF', description: 'Soft neutral tone' },
      { section: 'Header/Footer', color: '#009688', description: 'Strong brand identity' },
      { section: 'Card/Container', color: '#FFFFFF', description: 'Clean contrast' },
      { section: 'Hover State', color: '#E0F2F1', description: 'Subtle interactivity feedback' },
    ],
    headerBg: '#009688',
  },
}

// Functional colors remain the same across all schemes
export const functionalColors = [
  { name: 'Success Green', hex: '#4CAF50', usage: 'Success messages, confirmations' },
  { name: 'Warning Amber', hex: '#FFC107', usage: 'Warnings, attention banners' },
  { name: 'Error Red', hex: '#F44336', usage: 'Errors, delete actions, validation alerts' },
  { name: 'Info Blue', hex: '#2196F3', usage: 'Information or tips' },
]

