import { StyleSheet } from 'react-native';
import {palette} from '@styles/palette.ts';

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 52,
        backgroundColor: palette.white,
        borderRadius: 50,
        paddingHorizontal: 4,
        justifyContent: 'space-between',
        alignItems: 'center',
        columnGap: 8,
        borderWidth: 1,
        display: 'flex',
        flexDirection: 'row',
        borderColor: palette.secondaryOutline,
    },
});

export default styles;
