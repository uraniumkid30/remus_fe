import React from 'react';
import styles from './styles';
import {ScrollView, View} from 'react-native';
import PageWrapper from '@shared/components/page-wrapper';
import Text from '@shared/components/text-component';

const PrivacyPolicy = () => {
  return (
    <PageWrapper title="Privacy Policy" subtitle="Read our Privacy policy carefully">
      <View style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.contentContainer}>
            <Text style={styles.text}>
              {`Lorem ipsum dolor sit amet consectetur. Cursus amet id vel blandit mauris urna viverra quis. Lectus facilisis semper proin purus tincidunt. Porta ornare proin diam cursus nisi pulvinar donec in purus. Massa ac faucibus ultrices mauris. Id ac non vitae sapien maecenas tristique ut enim.

In ipsum massa aliquet leo at. Sed urna nisl consequat tempus viverra blandit. In augue quis lacus tincidunt turpis. Erat euismod fermentum montes dui nunc at praesent. Morbi dictum sed consequat amet nisl. Ut sollicitudin lacus orci urna.

Velit nisi porta maecenas nunc. Purus accumsan nam enim turpis dapibus. Auctor porta pretium ac aliquam id malesuada tincidunt egestas accumsan. Mi facilisis venenatis ut felis hac urna amet dolor.

Semper eget pretium convallis dictum cras quam in pharetra mi. Sit consectetur non tincidunt ac tristique.

Scelerisque posuere dolor nisi suspendisse arcu. Est in quis sit diam blandit turpis. Elit facilisis auctor vulputate scelerisque a vitae. Elit adipiscing purus ut aliquet platea tellus eu ante facilisis. Duis duis sit consectetur nunc eu. Pellentesque tempor nunc vitae quisque risus nunc. Ipsum arcu fermentum sagittis eget etiam viverra convallis.

Amet dignissim pellentesque faucibus dui fringilla vestibulum sed. Adipiscing amet egestas amet sed. Accumsan sed enim eget ipsum venenatis ornare volutpat. Tempus varius tortor amet sagittis. Nulla euismod sit ultrices diam. Aliquam ultricies aliquam mauris lorem eget vestibulum adipiscing. Dignissim vitae nunc at varius. Ac massa facilisis feugiat aliquam vel viverra.

Vel odio turpis fringilla cursus eu. Facilisi ut bibendum at scelerisque mauris. Dignissim maecenas nunc auctor nec at quis ut. Tincidunt diam nulla sed tortor sed massa ornare enim. Elementum aliquet lectus mi consectetur molestie netus.`}
            </Text>
          </View>
        </ScrollView>
      </View>
    </PageWrapper>
  );
};

export default PrivacyPolicy;
