import {StyleSheet} from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Lato-Bold',
    color: palette.text,
    marginBottom: 16,
    marginTop: 8,
  },
  section: {
    backgroundColor: palette.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
});

export default styles;
