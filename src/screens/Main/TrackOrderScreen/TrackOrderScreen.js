import {FlatList, Image, ScrollView, Text, TouchableOpacity, View} from 'react-native'
import AppContainer from '../../../components/AppContainer'
import styles from './TrackOrderStyle'
import CommonStyle from '../../../helper/CommonStyle'
import HeaderBar from '../../../components/HeaderBar'
import ImageFile from '../../../components/ImageFile'
import {useEffect, useState} from 'react'
import {useNavigation, useRoute} from '@react-navigation/native'
import Screen from '../../../helper/Screen'
import MapView, {Marker} from 'react-native-maps'

const trackInfo = [
  {
    id: 1,
    date: 'June 26',
    title: 'Package have been received',
    time: '11:00',
    trackPoint: 'Tamil Nadu'
  },
  {
    id: 2,
    date: 'June 25',
    title: 'Arrived at destination area',
    time: '20:30',
    trackPoint: 'end of tracking delivery tomorrow'
  },
  {
    id: 3,
    date: 'June 24',
    title: 'Accepted by GHL',
    time: '09:45',
    trackPoint: 'Delhi- India'
  },
  {
    id: 4,
    date: 'June 22',
    title: 'Arrived at destination',
    time: '13:05',
    trackPoint: 'Washington-Linois'
  }
]

const TrackOrderScreen = () => {
  const navigation = useNavigation()

  const onPressTrackOrder = () => {
    navigation.push(Screen.MapScreen, {
      lat: 22.26325,
      lng: 70.7855
    })
  }

  const region = {
    latitude: 22.26325,
    longitude: 70.7855,
    latitudeDelta: 0.0943,
    longitudeDelta: 0.0434
  }
  const locationPreview = () => {
    return (
      <MapView style={CommonStyle.flex} initialRegion={region}>
        <Marker
          title="Main Location"
          coordinate={{
            latitude: 22.26325,
            longitude: 70.7855
          }}
        ></Marker>
      </MapView>
    )
  }

  const changePickup = () => {
    return (
      <View style={styles.changeView}>
        <View style={CommonStyle.flex}>
          <Text style={styles.orderTxt}>
            You can change the pick-up time for your order by 10:00, 24 June
          </Text>
        </View>
        <TouchableOpacity style={styles.changeBtn}>
          <Text style={styles.changeTxt}>Change</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const renderHistory = ({item}) => {
    return (
      <View style={styles.hstMainView}>
        <View style={styles.space}>
          <Text style={styles.mainTxt}>{item?.date}</Text>
          <Text style={styles.subTxt}>{item.time}</Text>
        </View>
        <View style={styles.lineCircle}>
          <View style={styles.circleStyle} />
          <View style={styles.lineStyle} />
        </View>
        <View style={styles.space}>
          <Text style={styles.mainTxt}>{item?.title}</Text>
          <Text style={styles.subTxt}>{item?.trackPoint}</Text>
        </View>
      </View>
    )
  }
  return (
    <AppContainer>
      <HeaderBar isShowBack={true}></HeaderBar>
      <View style={CommonStyle.paddingStyle}>
        <View style={styles.mapView}>{locationPreview()}</View>

        <View style={styles.trackView}>
          <Text style={styles.colPointTxt}>Collection Point</Text>
          <View style={styles.infoTxt}>
            <View>
              <Text style={styles.timeTxt}>10:00-11:00 - 25 June 2024</Text>
              <Text style={styles.timeTxt}>3521 Nagercoil, India</Text>
            </View>
            <TouchableOpacity style={styles.compassView} onPress={onPressTrackOrder}>
              <Image source={ImageFile.compass} resizeMode="contain" style={styles.compassImg} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.lineView}>
          <View style={styles.line} />
        </View>
        {changePickup()}
        <View>
          <Text style={styles.historyTxt}>History</Text>
          <FlatList
            data={trackInfo}
            extraData={trackInfo}
            renderItem={renderHistory}
            key={(item) => item.id}
          />
        </View>
      </View>
    </AppContainer>
  )
}

export default TrackOrderScreen
