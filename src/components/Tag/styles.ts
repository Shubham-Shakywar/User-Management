import { StyleSheet } from "react-native";
import { C } from "../../theme/AppTheme";

const styles = StyleSheet.create({
      tag: {
    backgroundColor: C.surface,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: C.border,
  },
  tagText: { fontSize: 12, color: C.text, fontWeight: '500' },
})

export default styles