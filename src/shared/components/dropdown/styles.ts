import {palette} from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 52,
    // backgroundColor: 'red',
    borderColor: '#99999980',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 20,

},
  dropDownItem: {
    paddingTop: 16,
  },
  dropDownText: {
    fontSize: 14,
    color: palette.text,
  },
  dropDownContainer: {
    position: 'absolute',
    zIndex: 1001,
    top: 40,
    backgroundColor: palette.white,
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 10,
    marginTop: 10,
    width: '100%',
    maxHeight: 220,
    elevation: 4,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  pressable: {
    flexDirection: 'row',
    alignItems:'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems:'center',
    gap: 10,
  },
  label:{
    color: palette.text,
    fontSize: 16,
    fontFamily: 'Lato-Regular'
  }
});
export default styles;
