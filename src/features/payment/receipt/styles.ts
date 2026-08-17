import {palette} from '@styles/palette.ts';
import {Dimensions, StyleSheet} from 'react-native';

const U_SHAPE_HEIGHT = 50;
const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 250,
    right: 10,
    height: U_SHAPE_HEIGHT,
    backgroundColor: palette.lightBlueBg,
    borderBottomLeftRadius: width / 2.2,
    borderBottomRightRadius: width / 2.2,
    overflow: 'hidden',
  },
  profileContainer: {
    alignItems: 'center',
    position: 'absolute',
    top: -40,
    left: '55%',
    transform: [{translateX: -50}],
  },
  secondSection: {
    marginTop: 80,
    padding: 10,
  },
  debitCard: {
    width: 84,
    height: 84,
    borderRadius: 7,
    backgroundColor: '#FDE2E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  creditCard: {
    width: 84,
    height: 84,
    borderRadius: 7,
    backgroundColor: '#32F9001A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBackgrround: {
    width: 102,
    height: 100,
    borderRadius: 15,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 4,

    // Elevation for Android
    elevation: 5,
  },
  debitInitial: {
    fontSize: 32,
    fontFamily: 'Lato-Bold',
    color: '#D6336C',
  },
  creditInitial: {
    fontSize: 32,
    fontFamily: 'Lato-Bold',
    color: palette.receive,
  },
  debitText: {
    color: palette.notification,
    fontSize: 14,
  },
  creditText: {
    color: palette.receive,
    fontSize: 14,
  },
  receiptCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    elevation: 3,
    marginTop: 40,
  },
  // Capture area for the downloaded image. The avatar block is absolutely
  // positioned above the card (top: -40), so the wrapper adds top padding to
  // keep it fully in frame with a little breathing room above it.
  captureArea: {
    backgroundColor: '#F8FAFC',
    paddingTop: 16,
  },
  // Lets the receipt + share button scroll so the whole screen stays viewable
  // on smaller devices.
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  shareButtonWrap: {
    marginTop: 24,
  },
  name: {
    fontSize: 24,
    fontFamily: 'Lato-Bold',
    color: palette.text,
  },
  bank: {
    fontSize: 16,
    fontFamily: 'Lato-Bold',
    color: palette.text,
  },
  nameDate: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
  },
  bankContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    marginTop: 15
  },
  debitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    marginTop: 10,
  },
  date: {
    fontSize: 10,
    color: palette.lightBlack,
    fontFamily: 'Lato-Regular',
  },
  accountNUmber: {
    fontSize: 12,
    color: palette.lightBlack,
    fontFamily: 'Lato-Regular',
    marginTop: 7

  },
  divider: {
    borderBottomWidth: 2,
    borderBottomColor: palette.icon,
    borderStyle: 'dashed',
    marginVertical: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 7,
  },
  label: {
    fontSize: 12,
    color: palette.icon,
    fontFamily: 'Lato-Regular',

  },
  value: {
    fontSize: 16,
    color: palette.text,
    fontFamily: 'Lato-Bold',
  },
  boldValue: {
    fontWeight: 'bold',
  },
  statusPaid: {
    color: palette.success,
    fontFamily: 'Lato-Bold',
  },
  statusPending: {
    color: palette.pending,
    fontFamily: 'Lato-Bold',
  },
  paymentText: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
    color: '#555',
  },
  helpText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
  chatLink: {
    color: palette.accent,
    fontFamily: 'Lato-Regular',
  },
  shareButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalHeading: {
    color: palette.text,
    fontSize: 16,
    textAlign: 'center',
  },
  modalTextOne: {
    color: palette.text,
    fontSize: 16,
    fontFamily: 'Lato-Bold',
    marginBottom: 10

  },
  modalTextTwo: {
    color: palette.notification,
    fontSize: 16,
    fontFamily: 'Lato-Bold'

  },
  YesText: {
    color: palette.accent,
    fontSize: 16,
    fontFamily: 'Lato-Bold'

  },
  NoText: {
    color: palette.notification,
    fontSize: 16,
    fontFamily: 'Lato-Bold'

  },
  actionText: {
    flexDirection: 'column',
    // alignItems: 'center',
    justifyContent: 'center',
  },
  modalView: {
    backgroundColor: palette.white,
    borderRadius: 16,
    // paddingVertical: 20,
    paddingHorizontal: 30,
    paddingTop: 30,
    paddingBottom: 10,
  },
  closeX: {
    alignItems: 'flex-end',
  },
  actionButton: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 30,
  },
  action: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
    gap: 20,
  },
  deleteIcon: {
    backgroundColor: palette.white,
    padding: 10,
    borderRadius: 10,
    shadowColor: '#0099FF',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
});
export default styles;
