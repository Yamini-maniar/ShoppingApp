import {StyleSheet} from 'react-native'
import Responsive from './Responsive '

const CommonStyle = StyleSheet.create({
  flex: {
    flex: 1
  },
  centerItem: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  paddingStyle: {
    padding: Responsive.scale(20)
  }
})

export default CommonStyle
