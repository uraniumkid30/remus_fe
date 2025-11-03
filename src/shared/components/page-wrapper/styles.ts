import {Dimensions, Platform, StyleSheet} from 'react-native';
import {palette} from '@styles/palette.ts';

const U_SHAPE_HEIGHT = 230;
const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
        backgroundColor: palette.veryLightBlue,
    },
    gradientBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: U_SHAPE_HEIGHT,
        backgroundColor: palette.lightBlueBg,
        borderBottomLeftRadius: width / 2.2,
        borderBottomRightRadius: width / 2.2,
    },
    solidBackground: {
        position: 'absolute',
        top: U_SHAPE_HEIGHT,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: palette.veryLightBlue, // Adjust solid color
    },
    content: {
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? 0 : 20,
        paddingHorizontal: 20,
    },
});

export default styles;
