import {StyleSheet} from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    backgroundColor: palette.white,
    borderRadius: 12,
    padding: 24,
    paddingBottom: 40,
  },
  text: {
    fontSize: 16,
    fontFamily: 'Lato-Regular',
    color: palette.icon,
    lineHeight: 24,
  },
});

export default styles;
