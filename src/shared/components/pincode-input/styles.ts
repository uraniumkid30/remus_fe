import { StyleSheet } from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
    container: {
        marginBottom: 10,
    },
    cellContainer: {
        columnGap: 14,
        justifyContent: 'center',
    },
    cellRoot: {
        height: 64,
        flex: 1,
        maxWidth: 72,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: palette.inputBorderInactive,
        borderWidth: 1,
        borderRadius: 60,
    },
    cellText: {
        color: palette.text,
        fontSize: 24,
        textAlign: 'center',
        fontFamily: 'Lato-Bold',
    },
    containerError: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    errorMessage: {
        marginLeft: 10,
        color: palette.completeRegWine,
        fontSize: 9,
        fontFamily: 'Lato-Light',
    },
});

export default styles;
