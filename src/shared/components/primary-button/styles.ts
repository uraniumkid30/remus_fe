import { StyleSheet } from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
    buttonText: {
        fontFamily: 'Lato',
        color: palette.white,
        fontSize: 16,
        fontWeight: '900',
        lineHeight: 16,
        textAlign: 'center',
        marginHorizontal: 16
    },
    shadow: {
        shadowColor: 'rgba(0, 153, 255, 0.05)',
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowRadius: 10,
        shadowOpacity: 1,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

export default styles;
