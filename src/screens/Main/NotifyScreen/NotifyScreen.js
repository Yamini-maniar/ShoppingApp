import {FlatList, Image, Text, View} from 'react-native'
import styles from './NotifyScreenStyle'
import ImageFile from '../../../components/ImageFile'
import AppContainer from '../../../components/AppContainer'
import CommonStyle from '../../../helper/CommonStyle'

const notifyData = [
  {
    id: 1,
    name: 'Kristine Jones',
    img: ImageFile.person1Img,
    comment:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
    hours: '2 hours ago'
  },
  {
    id: 2,
    name: 'Kia Hicks',
    img: ImageFile.person2Img,
    comment: 'There are many variations of passages of Lorem Ipsum available.',
    hours: '2 hours ago'
  },
  {
    id: 3,
    name: 'Cheryl Moretti',
    img: ImageFile.person3Img,
    comment:
      "If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing.",
    hours: '6 hours ago'
  },
  {
    id: 4,
    name: 'Cheryl Moretti',
    img: ImageFile.person4Img,
    comment:
      "If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing.",
    hours: '1 day ago'
  },
  {
    id: 5,
    name: 'Kristine Jones',
    img: ImageFile.person5Img,
    comment:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
    hours: '2 hours ago'
  },
  {
    id: 6,
    name: 'Cherry Jones',
    img: ImageFile.person3Img,
    comment:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
    hours: '4 hours ago'
  },
  {
    id: 7,
    name: 'Kay Jones',
    img: ImageFile.person1Img,
    comment:
      "If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing.",
    hours: '4 days ago'
  },
  {
    id: 8,
    name: 'Kristine Jones',
    img: ImageFile.person4Img,
    comment:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
    hours: '2 hours ago'
  }
]

const NotifyScreen = () => {
  const itemSeparatorList = () => {
    return <View style={styles.listSeparator} />
  }

  const readerNotifyData = ({item}) => {
    return (
      <View style={styles.mainView}>
        <Image source={item.img} resizeMode="cover" style={styles.imgStyle} />
        <View style={CommonStyle.flex}>
          <Text style={styles.cmtTxt}>
            <Text style={styles.nameStyle}>{item.name}</Text>
            <Text style={styles.commentStyle}>{item.comment}</Text>
          </Text>
          <Text style={styles.hourTxt}>{item.hours}</Text>
        </View>
      </View>
    )
  }
  return (
    <AppContainer>
      <View style={styles.rootContainer}>
        <View style={CommonStyle.paddingStyle}>
          <Text style={styles.notifyTxt}>Notification</Text>
        </View>
        <FlatList
          data={notifyData}
          extraData={notifyData}
          keyExtractor={(item) => item.id}
          renderItem={readerNotifyData}
          ItemSeparatorComponent={itemSeparatorList}
        />
      </View>
    </AppContainer>
  )
}

export default NotifyScreen
