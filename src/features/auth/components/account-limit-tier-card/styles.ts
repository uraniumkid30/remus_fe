import {palette} from '@styles/palette';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  card: {
    // width: 100,
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  singleLimit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  tierBadge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tierIcon: {
    backgroundColor: palette.accent,
    borderRadius: '100%',
    padding: 8,
    marginRight: -11,
  },
  tierText: {
    fontSize: 14,
    fontWeight: '400',
    backgroundColor: palette.accent,
    color: palette.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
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
    marginVertical: 8
  },
});

export default styles;
