import { palette } from '@styles/palette';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: '20%'
  },
  transactionView: {
    flexDirection: 'row',
    gap: 12,
  },
  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
  },
  transactionText: {
    fontFamily: 'Lato',
    fontSize: 16,
  },
  remText: {
    fontFamily: 'Lato',
    fontSize: 16,
    color: palette.accent,
  },
});

export default styles;
