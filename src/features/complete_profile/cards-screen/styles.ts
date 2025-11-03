import {palette} from '@styles/palette.ts';
import {Dimensions, StyleSheet} from 'react-native';

const U_SHAPE_HEIGHT = 50;
const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    //   backgroundColor: '#F5FAFF',
    gap: 15,
    alignItems: 'center',
  },
  card: {
    width: 345,
    height: 98,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    overflow: 'hidden',
    gap: 20,
  },
  cardImage: {
    borderRadius: 12,
    resizeMode: 'cover',
  },
  cardNumber: {
    fontSize: 16,
    color: palette.text,
    fontFamily: 'Lato-Regular',
    flexShrink: 1,
  },
  cardDetails: {
    fontSize: 16,
    color: palette.text,
    marginTop: 5,
    fontFamily: 'Lato-Regular',
    flexShrink: 1,
  },
  brandLogo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#2D73F5',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 20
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
});

export default styles;
