// Requirement: App layout shell
// Scenario: Sidebar and MainContent render in correct layout structure

import { render } from '@testing-library/react'
import App from '../../App'
import Sidebar from './Sidebar'
import MainContent from './MainContent'

// ─── App ──────────────────────────────────────────────────────────────────────

describe('App layout shell', () => {
  it('renders without crashing', () => {
    // Arrange

    // Act
    const { container } = render(<App />)

    // Assert
    expect(container.firstChild).not.toBeNull()
  })

  it('contains an <aside> element (Sidebar)', () => {
    // Arrange
    render(<App />)

    // Act
    const aside = document.querySelector('aside')

    // Assert
    expect(aside).not.toBeNull()
  })

  it('contains a <main> element (MainContent)', () => {
    // Arrange
    render(<App />)

    // Act
    const main = document.querySelector('main')

    // Assert
    expect(main).not.toBeNull()
  })

  it('root element has flex layout class', () => {
    // Arrange
    const { container } = render(<App />)

    // Act
    const root = container.firstChild as HTMLElement

    // Assert
    expect(root.classList.contains('flex')).toBe(true)
  })
})

// ─── Sidebar ──────────────────────────────────────────────────────────────────

// Requirement: App layout shell
// Scenario: Sidebar renders with correct Tailwind structure
describe('Sidebar', () => {
  it('renders an <aside> element', () => {
    // Arrange

    // Act
    const { container } = render(<Sidebar />)

    // Assert
    expect(container.querySelector('aside')).not.toBeNull()
  })

  it('has the w-56 fixed-width class', () => {
    // Arrange
    const { container } = render(<Sidebar />)

    // Act
    const aside = container.querySelector('aside') as HTMLElement

    // Assert
    expect(aside.classList.contains('w-56')).toBe(true)
  })

  it('has the flex-col class for vertical stacking', () => {
    // Arrange
    const { container } = render(<Sidebar />)

    // Act
    const aside = container.querySelector('aside') as HTMLElement

    // Assert
    expect(aside.classList.contains('flex-col')).toBe(true)
  })

  it('has the bg-white class', () => {
    // Arrange
    const { container } = render(<Sidebar />)

    // Act
    const aside = container.querySelector('aside') as HTMLElement

    // Assert
    expect(aside.classList.contains('bg-white')).toBe(true)
  })
})

// ─── MainContent ──────────────────────────────────────────────────────────────

// Requirement: App layout shell
// Scenario: MainContent renders with correct Tailwind structure
describe('MainContent', () => {
  it('renders a <main> element', () => {
    // Arrange

    // Act
    const { container } = render(<MainContent />)

    // Assert
    expect(container.querySelector('main')).not.toBeNull()
  })

  it('has the flex-1 class (fills remaining horizontal space)', () => {
    // Arrange
    const { container } = render(<MainContent />)

    // Act
    const main = container.querySelector('main') as HTMLElement

    // Assert
    expect(main.classList.contains('flex-1')).toBe(true)
  })

  it('has the overflow-hidden class', () => {
    // Arrange
    const { container } = render(<MainContent />)

    // Act
    const main = container.querySelector('main') as HTMLElement

    // Assert
    expect(main.classList.contains('overflow-hidden')).toBe(true)
  })
})
