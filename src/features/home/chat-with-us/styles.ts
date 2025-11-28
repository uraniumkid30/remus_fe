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
    fontWeight: '400',
    color: palette.text,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '400',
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
  },
  // Recording Controls Styles
  recordingControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  recordingTimer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flex: 1,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: palette.red || '#FF0000',
    marginRight: 8,
  },
  recordingText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.text,
  },
  // Audio Preview Styles
  audioPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: palette.veryLightBlueBg,
    borderTopWidth: 1,
    borderTopColor: palette.buttonBorderColor,
  },
  audioInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 12,
  },
  playButton: {
    marginRight: 8,
  },
  audioIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  audioDuration: {
    fontSize: 14,
    fontWeight: '500',
    color: palette.text,
  },
  // Attachment Preview Styles
  attachmentPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: palette.veryLightBlueBg,
    borderTopWidth: 1,
    borderTopColor: palette.buttonBorderColor,
  },
  attachmentInfo: {
    flex: 1,
    marginRight: 10,
  },
  attachmentName: {
    fontSize: 14,
    fontWeight: '500',
    color: palette.text,
    marginBottom: 4,
  },
  attachmentSize: {
    fontSize: 12,
    color: palette.icon,
  },
  removeAttachment: {
    fontSize: 28,
    color: palette.icon,
    fontWeight: '300',
  },
  // Attachment Options Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  attachmentOptionsContainer: {
    backgroundColor: palette.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingBottom: 40,
  },
  attachmentOptionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  attachmentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: palette.veryLightBlueBg,
  },
  optionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: palette.veryLightBlueBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionIcon: {
    fontSize: 24,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    color: palette.text,
  },
});

export default styles;
