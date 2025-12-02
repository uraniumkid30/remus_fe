import { palette } from '@styles/palette';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    imageSize: {
        width: 244,
        height: 200,
      },
      imageContainer: {
       marginTop: 40,
       alignItems: 'center'
      },
      secondSection: {
       marginTop: 20,
      },
      container: {
        marginTop: 15,
        marginBottom: 10,
      },
      row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
      },
      secondRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
      },
    
      label: {
        fontSize: 18,
        fontFamily: 'Lato-Bold',
        color: palette.icon,
    },
});

export default styles;
