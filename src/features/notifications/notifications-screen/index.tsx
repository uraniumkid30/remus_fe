import React from 'react';
import styles from './styles';
import { FlatList, Image, View } from 'react-native';
import PageWrapper from '@shared/components/page-wrapper';
import { transactionDetails } from '@shared/constants/trannsactionDetails.ts';
import { EmptyNotificationImage } from '@assets/images';
import Text from '@shared/components/text-component';
import SingleNotificationComponent from '@features/notifications/components/single-notification-component';

const NotificationsScreen = () => {
  const renderItem = ({ item }) => {
    return <SingleNotificationComponent item={item} />;
  };

  return (
    <PageWrapper
      title={'Notifications'}
      leftContent={<Text className={'underline'}>Need help?</Text>}
    >
      {transactionDetails.length > 1 ? (
        <FlatList
          data={transactionDetails}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
        />
      ) : (
        <View style={styles.imageContainer}>
          <Image source={EmptyNotificationImage} />
          <Text style={styles.imageText}>Your notifications appears here</Text>
        </View>
      )}
    </PageWrapper>
  );
};

export default NotificationsScreen;
