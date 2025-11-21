import { createButton } from './components/ui/button.js'
import { createInput, createTextarea, createLabel } from './components/ui/input.js'
import { motion } from 'framer-motion'

// Initialize all buttons with Shadcn UI styling and animations
export function initializeButtons() {
  // Hero CTA buttons
  document.querySelectorAll('.cta-hero').forEach(btn => {
    createButton(btn, { variant: 'accent', size: 'xl' })
  })

  // Primary buttons
  document.querySelectorAll('.btn-primary').forEach(btn => {
    createButton(btn, { variant: 'default', size: 'lg' })
  })

  // Accent buttons
  document.querySelectorAll('.btn-accent').forEach(btn => {
    createButton(btn, { variant: 'accent', size: 'default' })
  })

  // Process button
  document.querySelectorAll('.btn-process').forEach(btn => {
    createButton(btn, { variant: 'default', size: 'lg' })
  })

  // Submit button
  document.querySelectorAll('.btn-submit').forEach(btn => {
    createButton(btn, { variant: 'accent', size: 'lg' })
  })

  // Nav links (ghost variant)
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.classList.add('transition-all', 'duration-300', 'hover:text-accent', 'focus-visible:text-accent', 'focus-visible:outline-2', 'focus-visible:outline-accent')
  })
}

// Initialize form inputs with Shadcn UI styling
export function initializeFormInputs() {
  document.querySelectorAll('.form-input:not(textarea)').forEach(input => {
    createInput(input)
  })

  document.querySelectorAll('textarea.form-input').forEach(textarea => {
    createTextarea(textarea)
  })

  document.querySelectorAll('.form-label').forEach(label => {
    createLabel(label)
  })
}

// Enhanced card animations with Framer Motion approach
export function initializeCardAnimations() {
  const cards = document.querySelectorAll('.service-card, .team-card, .card')
  
  cards.forEach((card, index) => {
    card.style.opacity = '0'
    card.style.transform = 'translateY(30px)'
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
            card.style.opacity = '1'
            card.style.transform = 'translateY(0)'
          }, index * 100) // Stagger animation
          observer.unobserve(card)
        }
      })
    }, { threshold: 0.1 })
    
    observer.observe(card)
  })
}

// Portfolio tile enhanced hover with smooth transitions
export function initializePortfolioTiles() {
  const tiles = document.querySelectorAll('.portfolio-tile')
  
  tiles.forEach(tile => {
    tile.addEventListener('mouseenter', () => {
      tile.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
    })
  })
}

// Smooth page transitions
export function initializePageTransitions() {
  document.body.style.opacity = '0'
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.body.style.transition = 'opacity 0.6s ease-in-out'
      document.body.style.opacity = '1'
    }, 100)
  })
}

// Enhanced scroll animations
export function initializeScrollAnimations() {
  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll, section')
  
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in')
        scrollObserver.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })
  
  elementsToAnimate.forEach(el => scrollObserver.observe(el))
}

// Initialize all components
export function initializeAllComponents() {
  initializeButtons()
  initializeFormInputs()
  initializeCardAnimations()
  initializePortfolioTiles()
  initializePageTransitions()
  initializeScrollAnimations()
}

