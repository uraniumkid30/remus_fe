import { StyleSheet } from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
    container: {
    },
    title: {
        fontSize: 32,
        fontFamily: 'Lato-Bold',
        color: palette.text,
        marginBottom: 12,
        lineHeight: 30,
    },
    subtitle: {
        fontSize: 16,
        fontFamily: 'Lato-Bold',
        color: palette.icon,
    },
});

export default styles;
