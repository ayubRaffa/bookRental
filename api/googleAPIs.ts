import axios from "axios"


const API_KEY = Bun.env.GCP_GEOCODING_KEY!

export default {
  async geocoding({ latitude, longitude }: { latitude: number, longitude: number }) {
    try {
      const { data } = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`)
      console.log('data', data)
      return data
    } catch (error) {
      console.log('error', error)
      return null
    }
  }
}