const ATTEMPTS_KEY = 'connecthub_signup_attempts'

export function getAttempts(): number {
  const raw = localStorage.getItem(ATTEMPTS_KEY)
  return raw ? parseInt(raw, 10) : 0
}

export function incrementAttempts(): number {
  const next = getAttempts() + 1
  localStorage.setItem(ATTEMPTS_KEY, String(next))
  return next
}

export function shouldShowAltHome(): boolean {
  return getAttempts() >= 2
}
