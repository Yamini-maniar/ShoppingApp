import MapView, {Marker} from 'react-native-maps'
import CommonStyle from '../../helper/CommonStyle'
import {useEffect, useState} from 'react'
import {useNavigation, useRoute} from '@react-navigation/native'
import Screen from '../../helper/Screen'
import Permission from '../../helper/Permission'
import Geolocation from '@react-native-community/geolocation'

const MapScreen = () => {
  const route = useRoute()
  const navigation = useNavigation()
  const [selectedLocation, setSelectedLocation] = useState({
    lat: route?.params?.lat,
    lng: route?.params?.lng
  })
  const [pickupLocation, setPickupLocation] = useState()
  console.log('pickupLocation', pickupLocation)

  const region = {
    latitude: selectedLocation?.lat,
    longitude: selectedLocation?.lng,
    latitudeDelta: 0.0943,
    longitudeDelta: 0.0434
  }

  useEffect(() => {
    const isMapAccess = Permission.getMapLocation()
    if (isMapAccess) {
      Geolocation.getCurrentPosition((info) => {
        setPickupLocation({
          lng: info.coords.longitude,
          lat: info.coords.latitude
        })
      })
    }
  }, [])

  const onPressLocation = (event) => {
    const lat = event?.nativeEvent?.coordinate?.latitude
    const lng = event?.nativeEvent?.coordinate?.longitude

    setPickupLocation({lat: lat, lng: lng})
  }

  return (
    <MapView style={CommonStyle.flex} initialRegion={region} onPress={onPressLocation}>
      <Marker
        coordinate={{latitude: selectedLocation?.lat, longitude: selectedLocation?.lng}}
      ></Marker>
      <Marker coordinate={{latitude: pickupLocation?.lat, longitude: pickupLocation?.lng}}></Marker>
    </MapView>
  )
}

export default MapScreen
