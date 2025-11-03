import { palette } from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        marginTop: 15,
    },
    subContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#0090E1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    height: 55,
    borderRadius: 12,
  },
  currency: {
    borderWidth: 1,
    borderColor: '#32F9001A',
    borderRadius: 5,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
  },
  currencySymbol: {
    fontSize: 18,
    fontFamily: 'Lato-Bold',
    color: palette.text
  },
  textInput: {
    fontSize: 16,
    fontFamily: 'Lato-Bold',
    color: palette.text
  },
  label: {
    fontSize: 16,
    fontFamily: 'Lato-Bold',
    marginBottom: 7,
    color: palette.icon
  },
});

export default styles;

