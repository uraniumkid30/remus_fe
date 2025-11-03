import { palette } from "@styles/palette.ts";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    cardContainer: {
    alignItems: 'center',
    },
    card: {
      width: 345,
      height: 174,
      padding: 20,
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 30,
    },
    cardImage: {
      borderRadius: 12,
      resizeMode: 'cover',
    },
    cardTitle: {
      fontSize: 32,
      fontFamily: 'Lato-Bold',
    },
    cardDescription: {
      fontSize: 16,
      marginTop: 20,
      color: palette.icon,
      fontFamily: 'Lato-Regular',
      lineHeight: 24
    },
  });
export default styles
