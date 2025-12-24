// Vercel serverless function: Autocomplete via Geoapify
export default async function handler(req, res) {
  try {
    const key = process?.env?.GEOAPIFY_API_KEY || process.env.GEOAPIFY_API_KEY
    if (!key) return res.status(500).json({ error: 'Missing GEOAPIFY_API_KEY' })
    const q = (req.query.q || '').toString().trim()
    const limit = Number(req.query.limit || 5)
    if (!q) return res.status(400).json({ error: 'Query q required' })

    const url = new URL('https://api.geoapify.com/v1/geocode/autocomplete')
    url.searchParams.set('text', q)
    url.searchParams.set('limit', String(limit))
    url.searchParams.set('filter', 'countrycode:in')
    url.searchParams.set('apiKey', key)

    const r = await fetch(url.toString())
    if (!r.ok) {
      const text = await r.text()
      return res.status(r.status).json({ error: text })
    }
    const data = await r.json()
    const items =
      data.features?.map((f) => {
        const props = f.properties || {}
        return {
          label: props.formatted || props.address_line1 || '',
          city: props.city || props.county || '',
          area: props.suburb || props.neighbourhood || '',
          lat: f.geometry.coordinates[1],
          lon: f.geometry.coordinates[0]
        }
      }) || []
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300')
    return res.status(200).json(items)
  } catch (e) {
    return res.status(500).json({ error: e.message || 'Server error' })
  }
}