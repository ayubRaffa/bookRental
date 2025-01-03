import axios from "axios"



interface trueWay {
  results:
  {
    "address": string,
    "postal_code": string// "94105",
    "country": string// "United States",
    "region": string// "California",
    "area": string// "San Francisco County",
    "locality": string// "San Francisco",
    "neighborhood": string// "The East Cut",
    "street": string// "Howard Street",
    "house": string// "505",
    "location": {
      "lat": 37.787926,
      "lng": -122.396188
    },
    "location_type": "exact",
    "type": "poi"
  }[]

}

export default {
  async trueWayReverseGeocoding({ latitude, longitude }: { latitude: number, longitude: number }) {

    const options = {
      method: 'GET',
      url: 'https://trueway-geocoding.p.rapidapi.com/ReverseGeocode',
      params: {
        location: `${latitude},${longitude}`,
        language: 'fr'
      },
      headers: {
        'x-rapidapi-key': 'f09086e21dmsh9b0b02d6d53cda3p157f81jsn51b7981c42cc',
        'x-rapidapi-host': 'trueway-geocoding.p.rapidapi.com'
      }
    };

    try {
      const response = await axios.request<trueWay>(options);
      console.log(response.data);
      //todo
      const { } = response.data.results.map(e => ({
        e
      }))
    } catch (error) {
      console.error(error);
    }
  }
}