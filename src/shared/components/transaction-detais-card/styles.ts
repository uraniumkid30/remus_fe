import { palette } from "@styles/palette";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#EAF4FF',
        padding: 20,
        borderRadius: 15,
        marginBottom: 10,

      },
      row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
      },
      secondRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
      },
      label: {
        fontSize: 16,
        color: palette.icon,
        fontFamily: 'Lato-Bold'
      },
      value: {
        fontSize: 16,
        color: palette.icon,
        fontFamily: 'Lato-Bold'
      },
      unpaidText: {
        color: palette.notification,
      },

})
export default styles
