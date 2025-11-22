import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginTop: 12,
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    headerText: {
        fontSize: 16,
        fontFamily: 'Lato',
    },
    headerPressable: {
        flexDirection: 'row',
        alignItems: 'center',

    },
    headerPressableText: {
        fontSize: 16,
        fontFamily: 'Lato-700',
        marginRight: 10,
    },
    footer: {
        height: 80,
        backgroundColor: 'transparent',
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageText: {
        color: '#555',
        textAlign: 'center',
        fontSize: 12,
        fontFamily: 'Lato',
        marginTop: 3,
    },
    dropdown: {
        position: 'absolute',
        top: 30,
        right: 0,
        borderWidth: 1,
        width: 100,
        zIndex: 3,
        backgroundColor: 'white',
    },
    dropdownPressable: {
        paddingTop: 20,
        borderBottomColor: 'black',
        borderBottomWidth: 2,
        textAlign: 'center',
    },
});

export default styles;
