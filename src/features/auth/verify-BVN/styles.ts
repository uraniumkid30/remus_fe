import { palette } from '@styles/palette';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    code: {
        color: palette.accent
    },
    tect: {
        color: palette.text,
        fontFamily: "Lato-Regular"
    }
});

export default styles;
