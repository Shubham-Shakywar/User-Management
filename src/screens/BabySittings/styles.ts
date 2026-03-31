import {StyleSheet} from 'react-native';
import {C} from '../../theme/AppTheme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: C.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: C.bg,
  },
  backBtn: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {fontSize: 28, color: C.text, lineHeight: 32},
  headerTitle: {fontSize: 16, fontWeight: '500', color: C.text},
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    gap: 6,
  },
  filterIcon: {fontSize: 16, color: C.textMuted},
  filterLabel: {fontSize: 14, color: C.text, fontWeight: '500'},
  listContent: {paddingHorizontal: 16, paddingBottom: 24, gap: 12},
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.bg,
    borderRadius: 16,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: '#dbdbdb',
  },
  avatarWrap: {width: 60, height: 60, position: 'relative'},
  avatar: {width: 60, height: 60, borderRadius: 30},
  startImage: {width: 15, height: 15},

  cardInfo: {flex: 1},
  sitterName: {fontSize: 15, fontWeight: '600', color: C.text, marginBottom: 2},
  sitterMeta: {fontSize: 12, color: C.textMuted, marginBottom: 4},
  ratingRow: {flexDirection: 'row', alignItems: 'center'},

  ratingText: {fontSize: 12, color: C.textMuted, marginLeft: 5},
  reviewText: {fontSize: 12, color: C.textMuted},

  cardRight: {alignItems: 'flex-end', marginTop: 17},

  price: {fontSize: 20, fontWeight: '700', color: C.primary},
  priceLabel: {fontSize: 11, color: C.textMuted},
});
