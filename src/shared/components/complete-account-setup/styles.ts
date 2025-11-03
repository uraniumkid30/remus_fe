import { palette } from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    container: {
        backgroundColor: palette.lightBlueBg,
        borderRadius: 70,
        // margin: 16,
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingVertical: 20,
        // height: 90,
      },
      backgroundImage: {
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'white'
      },
      backgroundImageStyle: {
        borderRadius: 15, // Optional for rounded corners
      },
      centerImage: {
        // resizeMode: 'contain',
        // alignSelf: 'center',
      },
      content: {
        flexDirection: 'row',
        // alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        position: 'relative',
      },
      textContainer: {
        flex: 1,
      },
      title: {
        color: palette.text,
        fontSize: 14,
        fontFamily: 'Lato-Regular',
        marginBottom: 8,
      },
      sideImage: {
        // width: 60,
        // height: 60,
        // marginLeft: 16,
      },
});
export default styles;
