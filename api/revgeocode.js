// Vercel serverless function: Reverse geocoding via OpenStreetMap Nominatim
export default async function handler(req, res) {
  try {
    const { lat, lon } = req.query
    if (!lat || !lon) {
      return res.status(400).json({ error: 'Missing lat/lon' })
    }
    const url = new URL('https://nominatim.openstreetmap.org/reverse')
    url.searchParams.set('format', 'jsonv2')
    url.searchParams.set('lat', lat)
    url.searchParams.set('lon', lon)
    url.searchParams.set('addressdetails', '1')

    const response = await fetch(url.toString(), {
      headers: {
        'User-Agent': 'mr-finisher-site/1.0 (contact@placeholder.com)'
      }
    })
    if (!response.ok) {
      const text = await response.text()
      return res.status(response.status).json({ error: text })
    }
    const data = await response.json()
    const addr = data.address || {}
    const city = addr.city || addr.town || addr.village || addr.county || ''
    const area = addr.suburb || addr.neighbourhood || addr.hamlet || ''
    const state = addr.state || ''
    const country = addr.country || ''
    const label = data.display_name || [area, city, state, country].filter(Boolean).join(', ')
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300')
    return res.status(200).json({ city, area, state, country, label })
  } catch (e) {
    return res.status(500).json({ error: e.message || 'Server error' })
  }
}