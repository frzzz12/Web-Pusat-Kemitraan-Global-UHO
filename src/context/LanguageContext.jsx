import { useState, useEffect, useCallback } from 'react'
import { LANGUAGES, NAV_TRANSLATIONS } from '../data/languages'
import { LanguageContext } from './useLanguage'

const STORAGE_KEY = 'uho_lang'
const INCLUDED_CODES = LANGUAGES.map((l) => l.code).join(',')

function setGoogTransCookie(targetCode) {
  const host = window.location.hostname
  if (!targetCode || targetCode === 'id') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host};`
    return
  }
  const value = `/id/${targetCode}`
  document.cookie = `googtrans=${value}; path=/;`
  if (host && host !== 'localhost') {
    document.cookie = `googtrans=${value}; path=/; domain=.${host};`
  }
}

function triggerGoogleCombo(targetCode) {
  const combo = document.querySelector('.goog-te-combo')
  if (!combo) return false

  if (targetCode === 'id') {
    const bannerFrame = document.querySelector('iframe.goog-te-banner-frame')
    const restoreBtn = bannerFrame?.contentDocument?.querySelector('button[id*="restore"], a[id*="restore"]')
    if (restoreBtn) {
      restoreBtn.click()
      return true
    }
  }

  combo.value = targetCode
  combo.dispatchEvent(new Event('change', { bubbles: true }))
  return true
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return LANGUAGES.some((l) => l.code === saved) ? saved : 'id'
    } catch {
      return 'id'
    }
  })

  // Keep <html lang="..."> synced with selected language
  useEffect(() => {
    document.documentElement.lang = lang
    setGoogTransCookie(lang)
  }, [lang])

  // Load Google Translate engine quietly in the background so page content
  // can translate seamlessly across all 10 languages when online.
  useEffect(() => {
    if (typeof window === 'undefined') return

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return
      const container = document.getElementById('google_translate_element')
      if (!container || container.childElementCount > 0) return

      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'id',
          includedLanguages: INCLUDED_CODES,
          autoDisplay: false,
        },
        'google_translate_element'
      )

      // Apply saved language once widget finishes mounting
      setTimeout(() => {
        try {
          const saved = window.localStorage.getItem(STORAGE_KEY)
          if (saved && saved !== 'id') {
            triggerGoogleCombo(saved)
          }
        } catch {
          // ignore storage access issues
        }
      }, 450)
    }

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script')
      script.id = 'google-translate-script'
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  const setLanguage = useCallback((code) => {
    if (!LANGUAGES.some((l) => l.code === code)) return
    setLangState(code)
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // ignore storage access issues
    }
    setGoogTransCookie(code)

    if (!triggerGoogleCombo(code)) {
      // Retry shortly in case Google Translate widget is still initializing
      setTimeout(() => triggerGoogleCombo(code), 500)
    }
  }, [])

  const currentLanguage = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]
  const t = NAV_TRANSLATIONS[lang] || NAV_TRANSLATIONS.id

  return (
    <LanguageContext.Provider value={{ lang, currentLanguage, setLanguage, t, languages: LANGUAGES }}>
      {/* Offscreen container for Google Translate engine */}
      <div
        id="google_translate_element"
        aria-hidden="true"
        className="fixed -left-[9999px] top-0 w-px h-px overflow-hidden"
      />
      {children}
    </LanguageContext.Provider>
  )
}
