import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    button: {
        width: '100%',
        height: 52,
        borderRadius: 50,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(161, 226, 247, 0.5)',
    },
    buttonText: {
        fontFamily: 'Lato',
        fontSize: 16,
        fontWeight: '700',
        marginLeft: 16,
        lineHeight: 16,
        textAlign: 'center',
        color: '#0099FF',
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
});

export default styles;
