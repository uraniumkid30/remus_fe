import { palette } from "@styles/palette";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    modalContainer: {
      paddingHorizontal: 40,
      // paddingTop: 10,
      paddingBottom: 20
        // padding: 20,
      },
      submodalContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10
        // padding: 20,
      },
      successmodalText: {
        fontSize: 28,
        textAlign: 'center',
        // marginVertical: 5,
        color: palette.text,
        fontFamily: 'Lato-Bold',
      },
      closeText: {
        fontSize: 16,
        textAlign: 'right',
        marginVertical: 12,
        color: palette.accent,
        fontFamily: 'Lato-Black',
      },
      statusDescription: {
        fontSize: 18,
        textAlign: 'center',
        marginVertical: 12,
        color: palette.icon,
        fontFamily: 'Lato-Bold',
      },
      failedmodalText: {
        fontSize: 28,
        textAlign: 'center',
        marginBottom: 12,
        color: palette.notification,
        fontFamily: 'Lato-Bold',
      },
      tryAgainText: {
        fontSize: 18,
        textAlign: 'center',
        marginVertical: 8,
        color: palette.accent,
        fontFamily: 'Lato-Bold',
        textDecorationLine: "underline",
      },
      imageSize:{
        width: 120,
        height: 120
      },
})
export default styles;

