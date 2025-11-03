import { StyleSheet } from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
    innerBox: {
        position: 'absolute',
        top: 35, // Adjust to position inside SVG rectangle
        left: 35,
        right: 35,
        height: 210,
        backgroundColor:  palette.lightBlueBg, // Semi-transparent blue
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20, // Optional rounded corners
    },
    text: {
        color: palette.text,
        fontSize: 12,
        fontFamily: 'Lato-Regular',
    },
    subText: {
        color: palette.icon,
        fontWeight: '400',
        fontSize: 12,
        fontFamily: 'Lato-Regular',
    }
});

export default styles;
