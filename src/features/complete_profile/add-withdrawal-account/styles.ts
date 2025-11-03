import {palette} from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  accountName: {
    flexDirection: 'row',
    gap: 10,
    alignContent: 'center',
    marginBottom: 40,
  },
  name: {
    fontSize: 16,
    color: palette.accent,
    fontFamily: 'Lato-Regular',
  },
});
export default styles;
