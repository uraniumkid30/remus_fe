import {Platform, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    withdrawShadow: {
        backgroundColor: '#FFE5F5',
        shadowColor: 'rgba(255, 110, 110, 0.1)',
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
