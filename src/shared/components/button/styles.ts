import { StyleSheet } from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
    base: {
        // backgroundColor: 'red'
    },
    contentContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        height: 52,
        borderRadius: 40,
    },
    primary: {
        // height: 52,
        // backgroundColor: '#007bff',
    },
    secondary: {
        borderWidth: 2,
        flexDirection: 'row',
        flex: 1,
        borderColor: palette.buttonBorderColor,
        backgroundColor: palette.white,
        alignItems: 'center',
        justifyContent: 'center',
        height: 52,
        borderRadius: 40,
    },
    pressed: {
        opacity: 0.7,
    },
    text: {
        fontSize: 16,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

export default styles;
