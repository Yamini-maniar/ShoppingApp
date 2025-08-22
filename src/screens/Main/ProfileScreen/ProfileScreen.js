import {FlatList, Image, ScrollView, Text, TouchableOpacity, View} from 'react-native'

import {styles} from './ProfileScreenStyle'
import ImageFile from '../../../components/ImageFile'
import HeaderBar from '../../../components/HeaderBar'
import Screen from '../../../helper/Screen'
import {useNavigation} from '@react-navigation/native'
import AppContainer from '../../../components/AppContainer'
import CommonStyle from '../../../helper/CommonStyle'

const settingList = [
  {
    id: 1,
    title: 'Personal Detail',
    img: ImageFile.userProfile,
    screenName: Screen.PersonDetailScreen
  },
  {
    id: 2,
    img: ImageFile.bag,
    title: 'My Order'
  },
  {
    id: 3,
    img: ImageFile.favImg,
    title: 'My Favorites',
    screenName: Screen.FavoriteScreen
  },
  {
    id: 4,
    img: ImageFile.truckImg,
    title: 'Shipping Address'
  },
  {
    id: 5,
    img: ImageFile.cardImg,
    title: 'My Card'
  },
  {
    id: 6,
    img: ImageFile.fillSetting,
    title: 'Setting'
  },
  {
    id: 7,
    img: ImageFile.trackOrder,
    title: 'Track Order',
    screenName: Screen.TrackOrderScreen
  }
]

const infoList = [
  {
    id: 1,
    img: ImageFile.faqsImg,
    title: 'FAQs',
    screenName: Screen.FAQsScreen
  },
  {
    id: 2,
    img: ImageFile.privacyPolicy,
    title: 'Privacy Policy',
    screenName: Screen.PrivacyPolicyScreen
  }
]

const ProfileScreen = () => {
  const navigation = useNavigation()

  const renderMyList = ({item}) => {
    return (
      <TouchableOpacity style={styles.commonStyle} onPress={() => onPressList(item.screenName)}>
        <View style={styles.common}>
          <View style={styles.imgBackStyle}>
            <Image source={item.img} style={styles.commonImgStyle} resizeMode="contain" />
          </View>
          <Text style={styles.personalTxt}>{item.title}</Text>
        </View>
        <View>
          <Image
            source={ImageFile.forwardImg}
            style={styles.forwardImgStyle}
            resizeMode="contain"
          />
        </View>
      </TouchableOpacity>
    )
  }

  const onPressList = (screen) => {
    if (screen) {
      navigation.push(screen)
    }
  }

  const onPressPersonProfile = () => {
    navigation.push('PersonDetailScreen')
  }
  return (
    <>
      <AppContainer>
        <View style={CommonStyle.paddingStyle}>
          <Text style={styles.userTitle}>User</Text>
        </View>
        <ScrollView>
          <View style={styles.rootContainer}>
            <View style={styles.firstView}>
              <TouchableOpacity style={styles.cmStyle} onPress={onPressPersonProfile}>
                <View>
                  <Image
                    source={ImageFile.personImg}
                    style={styles.personImgStyle}
                    resizeMode="contain"
                  />
                </View>
                <View>
                  <Text style={styles.userName}>Frcreation</Text>
                  <Text style={styles.userTxt}>Frcreation441@gmail.com</Text>
                </View>
              </TouchableOpacity>
            </View>
            <View style={styles.secondView}>
              <FlatList
                data={settingList}
                extraData={settingList}
                keyExtractor={(item) => item.id}
                renderItem={renderMyList}
                scrollEnabled={false}
              />
            </View>
            <View style={styles.secondView}>
              <FlatList
                data={infoList}
                extraData={infoList}
                keyExtractor={(item) => item.id}
                renderItem={renderMyList}
                scrollEnabled={false}
              />
            </View>
          </View>
        </ScrollView>
      </AppContainer>
    </>
  )
}

export default ProfileScreen
