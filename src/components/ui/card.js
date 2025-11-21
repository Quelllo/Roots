import { cn } from "../../lib/utils"

const cardVariants = {
  base: "rounded-sm border bg-card text-card-foreground shadow-sm transition-all duration-500",
  hover: "hover:shadow-2xl hover:-translate-y-2",
  interactive: "cursor-pointer transform hover:scale-[1.02]",
}

export function createCard(element, { interactive = false, className } = {}) {
  const classes = [
    cardVariants.base,
    cardVariants.hover,
    interactive && cardVariants.interactive,
    className
  ].filter(Boolean)
  
  element.className = cn(...classes)
  return element
}

export function createCardHeader(element, className) {
  element.className = cn("flex flex-col space-y-1.5 p-6", className)
  return element
}

export function createCardTitle(element, className) {
  element.className = cn(
    "text-2xl font-display font-black leading-none tracking-tight text-card-foreground",
    className
  )
  return element
}

export function createCardDescription(element, className) {
  element.className = cn("text-sm text-muted-foreground", className)
  return element
}

export function createCardContent(element, className) {
  element.className = cn("p-6 pt-0", className)
  return element
}

export function createCardFooter(element, className) {
  element.className = cn("flex items-center p-6 pt-0", className)
  return element
}

