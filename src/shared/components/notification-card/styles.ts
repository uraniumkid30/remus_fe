import { palette } from "@styles/palette";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: '#A1E2F7',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  creditBg: {
    backgroundColor: "#D1FADF", // Light green for credit
  },
  debitBg: {
    backgroundColor: "#FDE2E2", // Light red for debit
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  textContainer: {
    marginLeft: 12,
    flex: 1,
  },
  alertText: {
    fontSize: 16,
    fontFamily: 'Lato-Regular',
    color: palette.text,
  },
  dateText: {
    fontSize: 12,
    color: palette.timeDate,
    marginTop: 2,
    fontFamily: 'Lato-Regular',
  },
  amountText: {
    fontSize: 14,
    color: palette.icon,
    marginTop: 6,
    fontFamily: 'Lato-Regular',
  },
  linkText: {
    fontSize: 14,
    color: palette.accent,
    marginTop: 6,
    fontFamily: 'Lato-Regular',
  },
  topText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5
  }
});

export default styles;