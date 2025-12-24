import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [val, setVal] = useState(() => {
    try {
      const v = localStorage.getItem(key)
      return v ? JSON.parse(v) : initialValue
    } catch {
      return initialValue
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val))
    } catch {
      // Silently ignore errors when setting localStorage
    }
  }, [key, val])
  return [val, setVal]
}