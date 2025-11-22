import { palette } from '@styles/palette';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    // justifyContent: 'space-between',
  },

  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
  },
  helpText: {
    fontFamily: 'Lato',
    fontSize: 14,
  },
  chatText: {
    fontFamily: 'Lato',
    fontSize: 14,
    color: palette.accent,
  },
  helpChatView: {
    marginTop: '12%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
