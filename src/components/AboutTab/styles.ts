import {StyleSheet} from 'react-native';
import {C} from '../../theme/AppTheme';

const styles = StyleSheet.create({
  tabContent: {padding: 16},
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: C.text,
    marginBottom: 12,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  aboutIcon: {fontSize: 16, width: 24},
  aboutText: {fontSize: 14, color: C.text},
  bio: {
    fontSize: 14,
    color: C.text,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 4,
  },
  locationText: {fontSize: 14, color: C.text, fontWeight: '500'},
  locationSub: {fontSize: 13, color: C.textMuted, marginTop: 2},
  mutedBody: {fontSize: 14, color: C.textMuted},
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
});

export default styles;
