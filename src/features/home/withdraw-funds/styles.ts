import { palette } from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    container: {
        marginTop: 25,
    },
  button: {
    marginTop: 20,
  },
  bottomText: {
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center', 
    marginTop: 50,
  },
  text: {
    textAlign: 'center',
    marginTop: 5,
    color: palette.icon,
    fontSize: 12,
    fontFamily: 'Lato-Regular'
  },
  contactUsText: {
    color: palette.accent,
    fontSize: 12,
    fontFamily: 'Lato-Regular'

  },
});
export default styles;
