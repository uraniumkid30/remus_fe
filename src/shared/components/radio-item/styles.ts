import {StyleSheet} from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: palette.white,
    marginBottom: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  iconContainer: {
    marginRight: 12,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Lato-Regular',
    color: palette.text,
    flex: 1,
  },
  radioWrapper: {
    marginLeft: 'auto',
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: palette.icon,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.white,
  },
  radioOuterSelected: {
    borderColor: palette.deeperAccent,
    backgroundColor: palette.deeperAccent,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: palette.white,
  },
});

export default styles;
