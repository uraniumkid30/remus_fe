// styles.ts
import { palette } from '@styles/palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  uploadBox: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    height: 208,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  image: {
    height: 208,
    width: '100%',
    borderRadius: 12,
  },
  plusCircle: {
    height: 56,
    width: 56,
    borderRadius: 56 / 2,
    borderWidth: 2,
    borderColor: palette.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
