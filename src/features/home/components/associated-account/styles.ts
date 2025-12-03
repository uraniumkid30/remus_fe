import { palette } from '@styles/palette';
import { StyleSheet } from 'react-native';


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedContainer: {
    borderColor: palette.accent,
    backgroundColor: '#EEF7FD',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  accountNumber: {
    marginTop: 4,
    fontSize: 14,
    color: '#777',
  },
});
export default styles