import { Text, View } from "react-native";
import styles from "./styles";

const VerifiedBadge = () => (
  <View style={styles.badge}>
    <Text style={styles.badgeCheck}>✓</Text>
  </View>
);
export default VerifiedBadge