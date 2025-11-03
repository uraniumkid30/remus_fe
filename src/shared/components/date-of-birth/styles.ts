import { palette } from "@styles/palette";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        width: "100%",
        borderColor: "#99999980",
        borderWidth: 1,
        borderRadius: 10,
        height: 52,
        marginBottom: 20,
      },
      field: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 10,
      },
      iconContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
      },
      label: {
        color: "#333",
        fontSize: 16,
        fontFamily: "Lato-Regular",
      },
});
export default styles;
