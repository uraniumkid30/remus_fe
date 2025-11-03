import {palette} from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor: '#EEF7FD',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: palette.accent,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
    borderColor: palette.secondaryOutline,
    borderWidth: 1,
  },
  notUpgradedCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: palette.accent,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: palette.accent,
    paddingHorizontal: 21,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingVertical: 14,
  },
  notUpgradedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 21,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingVertical: 14,
  },
  body: {
    padding: 20,
  },
  title: {
    fontSize: 16,
    color: palette.white,
    fontFamily: 'Lato-Bold',
  },
  notUpgratedTitle: {
    fontSize: 16,
    color: palette.accent,
    fontFamily: 'Lato-Bold',
  },
  singleLimit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tierIcon: {},
  tierText: {
    fontSize: 16,
    fontWeight: '400',
    backgroundColor: palette.accent,
    color: palette.white,
  },
  upgradeText: {
    fontSize: 16,
    fontWeight: '400',
    backgroundColor: '#EEF7FD',
    color: palette.accent,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
    fontFamily: 'Lato-Bold',
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: palette.icon,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#99999980',
    borderStyle: 'solid',
    marginVertical: 10,
  },
  linkText: {
    fontSize: 14,
    color: '#007BFF',
    marginTop: 6,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  indicator: {
    height: 6,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  activeIndicator: {
    width: 20,
    backgroundColor: '#007BFF',
  },
  inactiveIndicator: {
    width: 6,
    backgroundColor: '#C4C4C4',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
});

export default styles;
