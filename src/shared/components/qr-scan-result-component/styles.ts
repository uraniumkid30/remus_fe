import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    absolute: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -50 }, { translateY: -50 }],
        zIndex: 5
    },
});

export default styles;
