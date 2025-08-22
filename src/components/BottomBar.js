import {Image, SafeAreaView, StyleSheet, TouchableOpacity, View} from 'react-native'

import {useEffect, useState} from 'react'
import Fonts from '../helper/Fonts'
import Responsive from '../helper/Responsive '
import {Colors} from '../helper/Colors'
import Screen from '../helper/Screen'
import {useNavigation} from '@react-navigation/native'
import {Shadow} from 'react-native-shadow-2'

const tab = [
  {
    id: 0,
    title: 'Home',
    img: require('../assets/images/homeImg.png'),
    screenName: Screen.HomeScreen
  },
  {
    id: 1,
    title: 'Cart',
    img: require('../assets/images/cartImg.png'),
    screenName: Screen.CartScreen
  },
  {
    id: 2,
    title: 'Notifi',
    img: require('../assets/images/notifiImg.png'),
    screenName: Screen.NotifyScreen
  },
  {
    id: 3,
    title: 'user',
    img: require('../assets/images/profileImg.png'),
    screenName: Screen.ProfileScreen
  }
]

const BottomBar = ({state}) => {
  const navigation = useNavigation()

  const [activeId, setActiveId] = useState(0)

  useEffect(() => {
    setActiveId(state.index)
  }, [state.index])

  const onPressTab = (item) => {
    navigation.navigate(item.screenName)
  }

  return (
    <>
      <Shadow style={styles.rootTabView} startColor={Colors.grayAA}>
        {tab.map((item) => {
          const isActive = item.id === activeId

          return (
            <TouchableOpacity
              style={styles.touchTab}
              onPress={() => onPressTab(item)}
              key={item.id.toString()}
            >
              <View style={[styles.viewTab, isActive && styles.activeTab]}>
                <Image
                  source={item.img}
                  style={[styles.tabImg, isActive && styles.activeTabIcon]}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          )
        })}
      </Shadow>

      <SafeAreaView style={styles.bottomSafeView} />
    </>
  )
}

const styles = StyleSheet.create({
  rootTabView: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    height: Responsive.verticalScale(60),
    borderTopLeftRadius: Responsive.moderateScale(20),
    borderTopRightRadius: Responsive.moderateScale(20)
  },
  tabTxt: {
    fontSize: Responsive.moderateScale(15),
    fontFamily: Fonts.semi_bold,
    color: Colors.black
  },
  touchTab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  activeTab: {
    backgroundColor: Colors.black,
    borderRadius: Responsive.moderateScale(60)
  },
  activeTabIcon: {
    tintColor: Colors.white
  },
  viewTab: {
    width: Responsive.scale(35),
    height: Responsive.scale(35),
    justifyContent: 'center',
    alignItems: 'center'
  },
  tabImg: {
    width: Responsive.scale(15),
    height: Responsive.scale(15),
    tintColor: Colors.black
  },
  bottomSafeView: {
    backgroundColor: Colors.white
  }
})
export default BottomBar
