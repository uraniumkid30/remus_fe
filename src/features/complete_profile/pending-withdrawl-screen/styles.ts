import {palette} from '@styles/palette';
import {Platform, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  closeText: {
    fontSize: 16,
    color: palette.accent,
    fontFamily: 'Lato-Black',
  },
  submodalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -50,
  },
  successmodalText: {
    fontSize: 24,
    textAlign: 'center',
    // marginVertical: 5,
    color: palette.text,
    fontFamily: 'Lato-Bold',
  },
  statusDescription: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
    color: palette.icon,
    fontFamily: 'Lato-Bold',
    lineHeight: 24,
  },
  failedmodalText: {
    fontSize: 32,
    textAlign: 'center',
    // marginVertical: 5,
    color: palette.notification,
    fontFamily: 'Lato-Bold',
  },
  tryAgainText: {
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 8,
    color: palette.accent,
    fontFamily: 'Lato-Bold',
    textDecorationLine: 'underline',
  },
  imageSize: {
    width: 330,
    height: 314,
  },
  button: {
    marginTop: 'auto',
  },
  contentContainer: {flex: 1, marginBottom: Platform.OS === 'ios' ? 20 : 30}
});
export default styles;
