import { ninIcon } from '@assets/svgs/SvgConstants';
import AuthPages from '@features/auth/components/auth-pages';
import InputField from '@shared/components/input-field';
import PrimaryButton from '@shared/components/primary-button';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import React, { useState } from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

const LinkNin = () => {
  const [statusVisible, setStatusVisible] = useState(false);
  const [status, setStatus] = useState('success');
  return (
    <AuthPages type="linkNin">
      <View className="w-full px-5 pt-12">
        <InputField
          keyboardType="ascii-capable"
          Icon={<SvgXml xml={ninIcon} />}
          value={'Ogudu, Ojota, Lagos'}
          isPassword={false}
          isEditable={false}
        />
        <View className={'h-5'} />

        <PrimaryButton
          gradient={true}
          text={'Submit'}
          handlePress={() => {
            setStatusVisible(true);
          }}
        />

        <StatusBottomSheet
          modalVisible={statusVisible}
          setModalVisible={setStatusVisible}
          status={status}
          statusMessage={status === 'success' ? 'Saved !' : 'Failed !'}
          statusDescription={
            status === 'success' ? '' : 'Couldn’t process your request'
          }
          afterHide={() => {}}
          setAction={() => {
            setStatusVisible(false);
          }}
        />
      </View>
    </AuthPages>
  );
};

export default LinkNin;
