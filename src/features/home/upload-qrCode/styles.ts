import { StyleSheet } from 'react-native';
import { palette } from '@styles/palette.ts';

const styles = StyleSheet.create({
  innerBox: {
    position: 'absolute',
    top: 35, // Adjust to position inside SVG rectangle
    left: 35,
    right: 35,
    height: 210,
    backgroundColor: palette.lightBlueBg, // Semi-transparent blue
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20, // Optional rounded corners
  },
  text: {
    color: palette.text,
    fontSize: 12,
    fontFamily: 'Lato-Regular',
  },
  subText: {
    color: palette.icon,
    fontWeight: '400',
    fontSize: 12,
    fontFamily: 'Lato-Regular',
  },
  accountConfirmed: {
    backgroundColor: palette.lightBlueBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 20,
    borderRadius: 10,
    alignSelf: 'center',
  },
  accoutConfirmedText: {
    color: palette.icon,
    fontWeight: '500',
    fontSize: 16,
    fontFamily: 'Lato-Regular',
  },
  accoutConfirmedName: {
    color: palette.icon,
    fontWeight: '700',
    fontSize: 18,
    fontFamily: 'Lato-Regular',
    textAlign: 'center',
  },
});

export default styles;
