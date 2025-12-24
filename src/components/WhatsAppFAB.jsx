import { useCallback } from 'react'

const PHONE_PLACEHOLDER = '91XXXXXXXXXX' // TODO: replace with your real number, e.g., 919876543210
const MESSAGE = encodeURIComponent('Hi I need an alteration service')

export default function WhatsAppFAB() {
  const onClick = useCallback(() => {
    const appUrl = `whatsapp://send?phone=${PHONE_PLACEHOLDER}&text=${MESSAGE}`
    const webUrl = `https://wa.me/${PHONE_PLACEHOLDER}?text=${MESSAGE}`
    // Try open app, then fallback
    const timeout = setTimeout(() => {
      window.open(webUrl, '_blank', 'noopener,noreferrer')
    }, 700)
    window.location.href = appUrl
    // If app opens, the navigation will cancel timeout in many cases; safe fallback
    setTimeout(() => clearTimeout(timeout), 1500)
  }, [])
  return (
    <button
      onClick={onClick}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-green-500 shadow-lg hover:shadow-xl transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-400 w-14 h-14 flex items-center justify-center"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white" aria-hidden="true">
        <path d="M19.11 17.48c-.28-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.62.14-.19.28-.71.88-.87 1.06-.16.18-.32.2-.6.07-.28-.14-1.18-.43-2.25-1.37-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.48.14-.16.18-.27.28-.46.09-.18.05-.34-.02-.48-.07-.14-.62-1.5-.85-2.05-.22-.53-.45-.46-.62-.46h-.53c-.18 0-.46.07-.71.34-.25.28-.93.91-.93 2.22 0 1.31.96 2.57 1.09 2.75.14.18 1.88 2.87 4.54 4.02.63.27 1.12.43 1.51.55.63.2 1.2.17 1.65.1.5-.07 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.12-.25-.2-.53-.34zM16.06 3C9.39 3 4 8.33 4 14.93c0 2.6.84 5.01 2.27 6.98L4 29l7.29-2.22c1.91 1.04 4.1 1.64 6.42 1.64 6.67 0 12.06-5.33 12.06-11.93C29.78 8.33 22.73 3 16.06 3z" />
      </svg>
    </button>
  )
}