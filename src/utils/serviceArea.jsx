import { haversineKm } from './haversine.jsx'

const JABALPUR = { lat: 23.1815, lon: 79.9864 }
const RADIUS_KM = 25

export function isServiceableByCoords(lat, lon) {
  if (lat == null || lon == null) return false
  return haversineKm(lat, lon, JABALPUR.lat, JABALPUR.lon) <= RADIUS_KM
}

export function isCityJabalpur(city = '') {
  return city.toLowerCase().includes('jabalpur')
}