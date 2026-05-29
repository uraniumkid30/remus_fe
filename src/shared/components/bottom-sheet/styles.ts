import {palette} from '@styles/palette';
import {Dimensions, StyleSheet} from 'react-native';
const U_SHAPE_HEIGHT = 150;
const {width} = Dimensions.get('window');
const styles = StyleSheet.create({
  modalView: {
    backgroundColor: palette.white,
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
    width,
    overflow: 'hidden',
  },
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: U_SHAPE_HEIGHT,
    borderBottomLeftRadius: width / 1.8,
    borderBottomRightRadius: width / 1.8,
  },
  successBackground: {
    backgroundColor: palette.lightBlueBg,
  },
  failedBackground: {
    backgroundColor: palette.lightRed,
  },
});
export default styles;
