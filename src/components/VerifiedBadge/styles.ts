import { StyleSheet } from "react-native";
import { C } from "../../theme/AppTheme";

const styles = StyleSheet.create({
    badge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: C.badge,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: C.white,
  },
  badgeCheck: { fontSize: 9, color: C.white, fontWeight: '700' },

})

export default styles