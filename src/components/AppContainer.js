import {SafeAreaView, StatusBar, StyleSheet, View} from 'react-native'
import {Colors} from '../helper/Colors'

import CommonStyle from '../helper/CommonStyle'

const AppContainer = ({backgroundColor, isHeaderShow, isBottomShow, children}) => {
  return (
    <View style={CommonStyle.flex}>
      {isHeaderShow && <SafeAreaView style={{backgroundColor: backgroundColor}} />}

      <StatusBar barStyle={'dark-content'} backgroundColor={backgroundColor} />

      <View style={styles.rootContainer}>{children}</View>

      {isBottomShow && <SafeAreaView style={{backgroundColor: backgroundColor}} />}
    </View>
  )
}

AppContainer.defaultProps = {
  backgroundColor: Colors.white,
  isHeaderShow: true,
  isBottomShow: true
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Colors.white
  }
})

export default AppContainer
