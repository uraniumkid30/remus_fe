import { palette } from "@styles/palette";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
      alignItems: "center",
      marginTop: 20,
      marginBottom: 10
    },
    profileContainer: {
      width: 100,
      height: 100,
      borderRadius: 60,
      borderWidth: 4,
      borderColor: "#66A9F4",
      overflow: "hidden",
      justifyContent: "center",
      alignItems: "center",
    },
    profileImage: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
    },
    uploadingOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(0,0,0,0.35)",
      justifyContent: "center",
      alignItems: "center",
    },
    cameraIcon: {
        position: "absolute",
        top: 75,
        left: 140,
        backgroundColor: palette.accent,
        padding: 5,
        borderRadius: 50,
        justifyContent: "center",
        alignItems: "center",
      },
  });

export default styles;
