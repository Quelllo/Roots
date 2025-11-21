import { cn } from "../../lib/utils"

export function createInput(element, className) {
  element.className = cn(
    "flex h-12 w-full rounded-sm border-2 border-input bg-white px-5 py-4 text-base text-foreground placeholder:text-muted-foreground",
    "ring-offset-background transition-all duration-300",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-0 focus-visible:shadow-lg",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "hover:border-accent/50",
    className
  )
  return element
}

export function createTextarea(element, className) {
  element.className = cn(
    "flex min-h-[120px] w-full rounded-sm border-2 border-input bg-white px-5 py-4 text-base text-foreground placeholder:text-muted-foreground",
    "ring-offset-background transition-all duration-300 resize-none",
    "focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-0 focus-visible:shadow-lg",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "hover:border-accent/50",
    className
  )
  return element
}

export function createLabel(element, className) {
  element.className = cn(
    "block text-sm font-display font-semibold uppercase tracking-wider mb-2",
    "text-primary-foreground/90",
    "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
    className
  )
  return element
}

