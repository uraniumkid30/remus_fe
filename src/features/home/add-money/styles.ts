import {palette} from '@styles/palette';
import {Platform, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addShadow: {
    backgroundColor: 'rgba(50, 249, 0, 0.10)',
    shadowColor: 'rgba(31, 220, 0, 0.1)',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 4,
    shadowOpacity: 1,
  },
  withdrawShadow: {
    backgroundColor: '#FFE5F5',
    shadowColor: 'rgba(255, 110, 110, 0.1)',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 4,
    shadowOpacity: 1,
  },
  boxShadow: Platform.select({
    ios: {
      shadowColor: 'rgba(0, 153, 255, 0.05)',
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowRadius: 10,
      shadowOpacity: 1,
    },
    android: {
      elevation: 5,
      backgroundColor: '#fff',
    },
    default: {
      // Optional default values if none of the platforms match
      shadowColor: 'black',
      shadowOffset: {width: 0, height: 0},
      shadowRadius: 0,
      shadowOpacity: 0,
    },
  }),
  modalContainer: {
    paddingHorizontal: 40,
    paddingTop: 10,
    paddingBottom: 20,
    // padding: 20,
  },
  submodalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
    // padding: 20,
  },
  successmodalText: {
    fontSize: 30,
    textAlign: 'center',
    // marginVertical: 5,
    color: palette.text,
    fontFamily: 'Lato-Bold',
  },
  closeText: {
    fontSize: 16,
    textAlign: 'right',
    marginVertical: 12,
    color: palette.accent,
    fontFamily: 'Lato-Black',
  },
  statusDescription: {
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 12,
    color: palette.icon,
    fontFamily: 'Lato-Bold',
  },
  failedmodalText: {
    fontSize: 32,
    textAlign: 'center',
    // marginVertical: 5,
    color: palette.notification,
    fontFamily: 'Lato-Bold',
  },
  tryAgainText: {
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 8,
    color: palette.accent,
    fontFamily: 'Lato-Bold',
    textDecorationLine: 'underline',
  },
  imageSize: {
    width: 150,
    height: 150,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  cancelText: {
    color: '#0090E1',
    fontSize: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
});

export default styles;
