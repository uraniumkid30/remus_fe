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
    fontSize: 12,
  },
  chatText: {
    fontFamily: 'Lato',
    fontSize: 12,
    color: palette.accent,
  },
  helpChatView: {
    marginTop: '4%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
