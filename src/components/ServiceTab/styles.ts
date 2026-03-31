import { StyleSheet } from "react-native";
import { C } from "../../theme/AppTheme";

const styles = StyleSheet.create({
    tabContent: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: C.text, marginBottom: 12 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 8, marginBottom: 12 },
   serviceCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.primary,
    padding: 14,
    backgroundColor: C.bg,
  },
  serviceCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  radioSelected: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 5,
    borderColor: C.primary,
    marginRight: 8,
  },
  serviceIconBg: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: '#FDEAEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceCardTitle: { fontSize: 15, fontWeight: '700', color: C.text },
  serviceCardSub: { fontSize: 12, color: C.textMuted },
  chevron: { fontSize: 16, color: C.textMuted , marginBottom:10},
  divider: { height: 1, backgroundColor: C.border, marginVertical: 10 },
  serviceRateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  serviceRateLabel: { fontSize: 13, color: C.textMuted },
  serviceRateValue: { fontSize: 15, fontWeight: '700', color: C.text },
  ageSectionLabel: { fontSize: 13, fontWeight: '600', color: C.text, marginBottom: 8 },

})

export default styles