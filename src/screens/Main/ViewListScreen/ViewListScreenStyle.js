import {StyleSheet} from 'react-native';
import Responsive from '../../../helper/Responsive ';
import {Colors} from '../../../helper/Colors';

export const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    paddingHorizontal: Responsive.scale(20),
    paddingBottom: Responsive.scale(10),
    backgroundColor: Colors.white,
  },
  headerBg: {
    backgroundColor: Colors.white,
  },
});
