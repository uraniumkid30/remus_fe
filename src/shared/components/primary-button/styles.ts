import { StyleSheet } from 'react-native';
import { palette } from '@styles/palette.ts';

const styles = StyleSheet.create({
  buttonText: {
    fontFamily: 'Lato',
    color: palette.white,
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 16,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  shadow: {
    backgroundColor: palette.accent,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default styles;
