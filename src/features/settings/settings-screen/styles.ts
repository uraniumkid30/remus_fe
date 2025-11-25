import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    shadowStyle: Platform.select({
            ios: {
                shadowColor: 'rgba(0, 153, 255, 0.15)',
                shadowOffset: {
                    width: 0,
                    height: 6,
                },
                shadowRadius: 6,
                shadowOpacity: 1,
            },
            android: {
                elevation: 4,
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
