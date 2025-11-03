import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        position: 'relative',
    },
    bgImage: {
        flex: 0.8,
        resizeMode: 'cover',
        justifyContent: 'center',
        marginBottom: 'auto',

        // linear-gradient(181deg, rgba(0, 153, 255, 0.00) 66.04%, #09F 77.17%);
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
});

export default styles;
