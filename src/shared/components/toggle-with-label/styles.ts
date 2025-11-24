import {StyleSheet} from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Lato-Regular',
    color: palette.text,
    marginLeft: 12,
    marginRight: 8,
  },
  toggleWrapper: {
    marginLeft: 'auto',
  },
  toggleContainer: {
    width: 48,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    position: 'relative',
  },
  toggleActive: {
    backgroundColor: palette.deeperAccent,
  },
  toggleInactive: {
    backgroundColor: '#D1D5DB',
  },
  toggleDisabled: {
    opacity: 0.5,
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: palette.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default styles;
