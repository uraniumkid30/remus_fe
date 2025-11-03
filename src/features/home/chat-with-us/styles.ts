import {palette} from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 20,
  },
  chatList: {
    paddingBottom: 50,
    paddingHorizontal: 20,
  },
  startChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 10,
    borderColor: '#0066FF',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: '#E6F0FF',
    position: 'absolute',
    bottom: 70,
  },
  btnText: {
    color: '#0066FF',
    fontWeight: '500',
    marginLeft: 6,
  },
  inputContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    gap: '3%',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    
    elevation: 6,
    bottom: 0,
    paddingBottom: 30,

  },
  recordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: palette.lightRed,
    shadowColor: '#000',
    gap: '3%',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    
    elevation: 6,
    bottom: 0,
    paddingBottom: 30,

  },
  subInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#e0e0e0',
  },
  // inputContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   paddingHorizontal: 16,
  //   paddingVertical: 10,
  //   backgroundColor: 'blue',
  //   shadowColor: '#000',
  //   shadowOffset: {
  //     width: 0,
  //     height: -2,
  //   },
  //   shadowOpacity: 0.1,
  //   shadowRadius: 4,
  //   elevation: 6,
  //   width: '100%',
  //   position: 'absolute',
  //   bottom: 0,
  //   left: 0,
  //   right: 0,
  // },
  input: {
    // flex: 1,
    width: '60%',
    marginHorizontal: 10,
    fontSize: 16,
    borderBottomColor: '#fff',
    borderBottomWidth: 2
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  backArrow: {
    fontSize: 24, // was 34 (too large)
    marginRight: 8,
    fontWeight: '700',
    color: palette.text,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  todayContainer: {
    alignSelf: 'center',
    borderWidth: 0.5,
    borderColor: '#99999980',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginBottom: 12,
  },
  todayText: {
    fontSize: 16,
    color: palette.icon,
    fontFamily: 'Lato-Bold',
  },
  sendIcon:{
    backgroundColor: palette.accent,
    padding: 12,
    borderRadius: '50%',
    marginTop: 15
  },
  sendRecordIcon:{
    backgroundColor: palette.white,
    padding: 12,
    borderRadius: '50%',
    marginTop: 15
  },
  deleteIconWrapper:{
    backgroundColor: palette.white,
    padding: 12,
    borderRadius: '50%',
    marginTop: 15
  },
  pauseIconWrapper:{
    backgroundColor: palette.white,
    padding: 12,
    borderRadius: '50%',
    marginTop: 15
  },
  emojiIcon:{
    marginTop: 15
  }
});

export default styles;
