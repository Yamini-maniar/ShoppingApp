import {ActivityIndicator, StyleSheet, View} from 'react-native'

const Loader = ({isLoading}) => {
  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size={'large'} />
      </View>
    )
  }
  return null
}

export default Loader

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    position: 'absolute',
    zIndex: 100,
    width: '100%',
    height: '100%'
  }
})
