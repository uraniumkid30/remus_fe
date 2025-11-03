import React, {useRef, useState} from 'react';
import {Dimensions, FlatList, Text, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {SvgXml} from 'react-native-svg';
import {chevronArrowRight, tierIcon} from '@assets/svgs/SvgConstants';
import {useNavigation} from '@react-navigation/native';

export interface Tier {
  id: number;
  tierName: string;
  dailyLimit: string;
  maxBalance: string;
  isUpgradable: boolean;
}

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
    isUpgradable: true,
  },
  {
    id: 3,
    tierName: 'Tier 3',
    dailyLimit: 'NGN 5,000,000.00',
    maxBalance: 'Unlimited',
    isUpgradable: false,
  },
];

const AccountLimitCarousel: React.FC = () => {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const {width: screenWidth} = Dimensions.get('window');

  const handleScroll = (event: any) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x /
        event.nativeEvent.layoutMeasurement.width,
    );
    setCurrentIndex(index);
  };

  const handleSeeAllTiers = () => {
    navigation.navigate('AllTiersScreen');

    // const nextIndex = (currentIndex + 1) % tiers.length;
    // setCurrentIndex(nextIndex);
    // flatListRef.current?.scrollToIndex({index: nextIndex, animated: true});
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={tiers}
        className={'p-1'}
        keyExtractor={item => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        renderItem={({item}) => (
          <View style={[styles.card, {width: screenWidth - 50}]}>
            <View style={styles.header}>
              <Text style={styles.title}>Your Account Limit</Text>
              <View style={styles.tierBadge}>
                <View style={styles.tierIcon}>
                  <SvgXml xml={tierIcon} />
                </View>
                <Text style={styles.tierText}>{item.tierName}</Text>
              </View>
            </View>

            <View style={styles.singleLimit}>
              <Text style={styles.label}>Daily Transaction Limit</Text>
              <Text style={styles.value}>{item.dailyLimit}</Text>
            </View>
            <View style={styles.singleLimit}>
              <Text style={styles.label}>Maximum Account Balance</Text>
              <Text style={styles.value}>{item.maxBalance}</Text>
            </View>
            <View style={styles.divider} />

            <TouchableOpacity style={styles.seeAll} onPress={handleSeeAllTiers}>
              <Text style={styles.linkText}>See All Tiers</Text>
              <SvgXml xml={chevronArrowRight} />
            </TouchableOpacity>

            <View style={styles.indicatorContainer}>
              {tiers.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.indicator,
                    currentIndex === index
                      ? styles.activeIndicator
                      : styles.inactiveIndicator,
                  ]}
                />
              ))}
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default AccountLimitCarousel;
