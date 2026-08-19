const ONBOARDING_KEY = 'pokedex:onboarding-complete'

/** Plain localStorage flag — not a Pinia concern, unlike favorites persistence. */
export function useOnboarding() {
  function hasCompletedOnboarding(): boolean {
    return localStorage.getItem(ONBOARDING_KEY) === 'true'
  }

  function completeOnboarding(): void {
    localStorage.setItem(ONBOARDING_KEY, 'true')
  }

  return { hasCompletedOnboarding, completeOnboarding }
}
