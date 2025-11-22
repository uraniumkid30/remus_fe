import { palette } from '@styles/palette';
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
    top: 40,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 14,
    width: 130,
    zIndex: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  dropdownPressable: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  selectedItem: {
    backgroundColor: '#0099FF1A',
  },
  dropdownText: {
    fontSize: 15,
    fontFamily: 'Lato',
  },
});

export default styles;
