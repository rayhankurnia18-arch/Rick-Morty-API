import axios from 'axios'

const API_BASE = 'https://rickandmortyapi.com/api'

export async function getCharacters(params = {}) {
  const response = await axios.get(`${API_BASE}/character`, { params })
  return response.data
}

export async function getLocations(params = {}) {
  const response = await axios.get(`${API_BASE}/location`, { params })
  return response.data
}

export async function getEpisodes(params = {}) {
  const response = await axios.get(`${API_BASE}/episode`, { params })
  return response.data
}

export async function getCharacterDetail(id) {
  const response = await axios.get(`${API_BASE}/character/${id}`)
  return response.data
}

export async function getLocationDetail(id) {
  const response = await axios.get(`${API_BASE}/location/${id}`)
  return response.data
}

export async function getEpisodeDetail(id) {
  const response = await axios.get(`${API_BASE}/episode/${id}`)
  return response.data
}

export async function sendDummyUser(payload) {
  const response = await axios.post('https://jsonplaceholder.typicode.com/users', payload)
  return response.data
}
