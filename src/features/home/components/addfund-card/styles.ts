import {Platform, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    addShadow: {
        backgroundColor: 'rgba(50, 249, 0, 0.10)',
        shadowColor: 'rgba(31, 220, 0, 0.1)',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowRadius: 4,
        shadowOpacity: 1,
    },
    boxShadow: Platform.select({
        ios: {
            shadowColor: 'rgba(0, 153, 255, 0.15)',
            shadowOffset: {
                width: 2,
                height: 6,
            },
            shadowRadius: 6,
            shadowOpacity: 1,
        },
        android: {
            elevation: 5,
            backgroundColor: '#fff',
        },
        default: {
            // Optional default values if none of the platforms match
            shadowColor: 'black',
            shadowOffset: { width: 0, height: 0 },
            shadowRadius: 0,
            shadowOpacity: 0,
        },
    }),
});

export default styles;
