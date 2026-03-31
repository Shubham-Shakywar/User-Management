import {StyleSheet} from 'react-native';
import {C} from '../../theme/AppTheme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: C.bg,
  },
  heroWrap: {position: 'relative', height: 220},
  heroImage: {width: '100%', height: 220},
  heroBtn: {
    position: 'absolute',
    top: 36,
    width: 36,
    height: 36,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBtnLeft: {left: 16},
  heroBtnRight: {right: 16},
  backBtnText: {fontSize: 20, color: C.text, marginBottom:10},
    heroBtnText: {fontSize: 20, color: C.text, lineHeight: 24},
  profileBody: {backgroundColor: C.bg, paddingBottom: 100},
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    marginTop: -28,
    marginBottom: 8,
  },
  profileNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  profileAvatarWrap: {position: 'relative'},
  profileAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: C.white,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: C.text,
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  messageBtn: {
    backgroundColor: C.primary,
    paddingHorizontal: 34,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 20,
    marginRight: 10,
  },
  messageBtnText: {color: C.white, fontWeight: '600', fontSize: 14},
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    marginBottom: 4,
    marginTop: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    position: 'relative',
  },
  tabLabel: {fontSize: 14, color: C.textMuted, fontWeight: '500'},
  tabLabelActive: {color: C.primary, fontWeight: '600'},
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: '20%',
    right: '20%',
    height: 2,
    backgroundColor: C.primary,
    borderRadius: 1,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: C.text,
    marginBottom: 12,
  },

  ctaWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingHorizontal:25,
    paddingBottom: 28,
    backgroundColor: C.bg,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },
  ctaBtn: {
    backgroundColor: C.primary,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  ctaBtnText: {color: C.white, fontSize: 14, fontWeight: '700'},
  mutedBody:{
    
  }
});
