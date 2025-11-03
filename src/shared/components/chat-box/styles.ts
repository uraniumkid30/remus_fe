import { palette } from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    // maxWidth: '80%',
  },
  messageContainer: {
    maxWidth: '80%',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginVertical: 5,
  },
  receiver: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
    borderBottomRightRadius: 0,
  },
  sender: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1FDF2',
    borderBottomLeftRadius: 0,
  },
  textContainer: {
    paddingBottom: 5,
  },
   receiverMessageText: {
    fontSize: 16,
    color: palette.text,
    fontFamily: 'Lato-Bold'
  },
  senderMessageText: {
    fontSize: 16,
    color: palette.white,
    fontFamily: 'Lato-Bold'
  },
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 5,
    // backgroundColor: '#0084FF',
    borderRadius: 10,
  },
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 5,
    // backgroundColor: '#0084FF',
    borderRadius: 10,
  },
  mainFileContainer: {
    flexDirection: 'row',
    // alignItems: 'center',
    // padding: 10,
    gap: 5,
    // backgroundColor: 'red',
    // borderRadius: 10,
  },
  senderIconStyle: {
    padding: 13,
    backgroundColor: '#FFFFFF1A',
    borderRadius: 50,
  },
  receiverIconStyle: {
    padding: 13,
    backgroundColor: '#3333331A',
    borderRadius: 50,
  },
  senderTextStyle: {
    paddingTop: 15,
    paddingBottom: 15,
    paddingLeft: 10,
    paddingRight: 29,
    backgroundColor: '#FFFFFF1A',
    borderRadius: 10,
    fontFamily: 'Lato-Bold'

  },
  receiverTextStyle: {
    paddingTop: 15,
    paddingBottom: 15,
    paddingLeft: 10,
    paddingRight: 29,
    backgroundColor: '#3333331A',
    borderRadius: 10,
    fontFamily: 'Lato-Bold'

  },
  senderAudioStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 15,
    paddingBottom: 15,
    paddingLeft: 10,
    paddingRight: 29,
    backgroundColor: '#FFFFFF1A',
    borderRadius: 10,
    width: '73%',
  },
  receiverAudioStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 15,
    width: '73%',
    paddingBottom: 15,
    paddingLeft: 10,
    paddingRight: 29,
    backgroundColor: '#3333331A',
    borderRadius: 10,
  },
  senderFileText: {
    color: '#fff',
    marginLeft: 10,
    fontFamily: 'Lato-Bold'
  },
  receiverFileText: {
    color: '#4C4C4C',
    marginLeft: 10,
    fontFamily: 'Lato-Bold'
  },
  receiverFileSize: {
    color: '#4C4C4C',
    fontSize: 10,
    fontFamily: 'Lato-Regular'
  },
  senderFileSize: {
    color: '#fff',
    fontSize: 10,
    fontFamily: 'Lato-Regular'
  },
  audioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 5,
    borderRadius: 10,
    maxWidth: '100%',
  },
  audioWaveform: {
    flex: 1,
    height: 10,
    marginLeft: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
   receiverText: {
    fontSize: 12,
    color: '#666',
    alignSelf: 'flex-start',
    marginTop: 5,
    marginBottom: 15,
    borderWidth: 0.5,
    borderColor: '#99999980',
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  senderText: {
    fontSize: 12,
    color: '#666',
    alignSelf: 'flex-end',
    marginTop: 5,
    marginBottom: 15,
    borderWidth: 0.5,
    borderColor: '#99999980',
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  downloadFileIcon:{
    backgroundColor: palette.accent,
    padding: 12,
    borderRadius: '50%',
    marginTop: 15
  },
});
export default styles;
