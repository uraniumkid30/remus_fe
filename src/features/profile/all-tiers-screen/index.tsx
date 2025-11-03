import {Tier} from '@features/auth/components/account-limit-tier-card';
import PageWrapper from '@shared/components/page-wrapper';
import React from 'react';
import {Dimensions, FlatList, Text, View} from 'react-native';
import styles from './styles';
import {SvgXml} from 'react-native-svg';
import {upgradeTierIcon} from '@assets/svgs/SvgConstants';

const AllTiersScreen = () => {
  const {width: screenWidth} = Dimensions.get('window');

  const tiers: Tier[] = [
    {
      id: 1,
      tierName: 'Tier 1',
      dailyLimit: 'NGN 50,000.00',
      maxBalance: 'NGN 300,000.00',
      isUpgradable: true,
    },
    {
      id: 2,
      tierName: 'Tier 2',
      dailyLimit: 'NGN 200,000.00',
      maxBalance: 'NGN 500,000.00',
      isUpgradable: false,
    },
    {
      id: 3,
      tierName: 'Tier 3',
      dailyLimit: 'NGN 5,000,000.00',
      maxBalance: 'Unlimited',
      isUpgradable: false,
    },
  ];

  // eslint-disable-next-line react/no-unstable-nested-components
  const SingleTier = ({item, index}: {item: Tier; index: number}) => {
    const currentTier = item;
    const prevTier = tiers[index - 1];

    let badgeContent = null;

    if (currentTier.isUpgradable) {
      badgeContent = (
        <View style={styles.tierBadge}>
          <View style={styles.tierIcon}>
            <SvgXml xml={upgradeTierIcon} />
          </View>
          <Text style={styles.tierText}>Your tier</Text>
        </View>
      );
    } else if (prevTier && prevTier.isUpgradable) {
      badgeContent = <Text style={styles.upgradeText}>Upgrade</Text>;
    }
    return (
      <View style={[item?.isUpgradable ? styles.card : styles.notUpgradedCard, {width: screenWidth - 50}]}>
        <View style={item?.isUpgradable ? styles.header : styles.notUpgradedHeader}>
          <Text style={item?.isUpgradable ? styles.title : styles.notUpgratedTitle}>{item?.tierName}</Text>
          {badgeContent}
        </View>

        <View style={styles.body}>
          <View style={styles.singleLimit}>
            <Text style={styles.label}>Daily Transaction Limit</Text>
            <Text style={styles.value}>{item.dailyLimit}</Text>
          </View>
          <View style={styles.singleLimit}>
            <Text style={styles.label}>Maximum Account Balance</Text>
            <Text style={styles.value}>{item.maxBalance}</Text>
          </View>
          <View style={styles.divider} />
        </View>
      </View>
    );
  };

  return (
    <PageWrapper title={'Account Tiers'}>
      <View className={'flex-1 -mt-10'}>
        <View className={'h-8'} />
        <FlatList
          data={tiers}
          keyExtractor={item => item.id.toString()}
          renderItem={({item, index}) => (
            <SingleTier item={item} index={index} />
          )}
          contentContainerStyle={{paddingBottom: 20}}
        />
      </View>
    </PageWrapper>
  );
};

export default AllTiersScreen;
