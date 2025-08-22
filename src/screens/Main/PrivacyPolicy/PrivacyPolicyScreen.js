import {StyleSheet, Text, View} from 'react-native'
import HeaderBar from '../../../components/HeaderBar'
import CommonStyle from '../../../helper/CommonStyle'
import AppContainer from '../../../components/AppContainer'
import {WebView} from 'react-native-webview'
import Fonts from '../../../helper/Fonts'
import Responsive from '../../../helper/Responsive '
import {Colors} from '../../../helper/Colors'

const PrivacyPolicy = () => {
  return (
    <AppContainer>
      <View style={CommonStyle.flex}>
        <HeaderBar isShowBack={true} />
        <Text style={styles.titleTxt}>PrivacyPolicy</Text>

        <WebView
          source={{uri: 'https://umd.nic.in/sra/sample_privacy_policy.html'}}
          style={styles.policyStyle}
        />
      </View>
    </AppContainer>
  )
}

export default PrivacyPolicy

const styles = StyleSheet.create({
  titleTxt: {
    position: 'absolute',
    top: Responsive.scale(15),
    left: Responsive.scale(60),
    fontFamily: Fonts.semi_bold,
    fontSize: Responsive.moderateScale(16),
    color: Colors.black
  },
  policyStyle: {
    marginLeft: Responsive.scale(20),
    marginRight: Responsive.scale(20),
    marginBottom: Responsive.scale(10)
  }
})
