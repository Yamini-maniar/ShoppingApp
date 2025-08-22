import {Platform} from 'react-native'
import {PERMISSIONS, request} from 'react-native-permissions'

const getMapLocation = () => {
  return new Promise((resolve, reject) => {
    request(
      Platform.select({
        android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
      })
    )
      .then((response) => {
        if (response === 'granted') {
          resolve(true)
        } else {
          resolve(false)
        }
      })
      .catch(() => resolve(false))
  })
}

const Permission = {
  getMapLocation
}

export default Permission
