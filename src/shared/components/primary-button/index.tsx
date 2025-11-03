import React from 'react';
import styles from './styles';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  TextStyle,
  View,
} from 'react-native';
import {IButton} from '@shared/components/secondary-button';
import LinearGradient from 'react-native-linear-gradient';
import Text from '@shared/components/text-component';
import {palette} from '@styles/palette.ts';

interface IPrimaryButton extends IButton {
  gradient: boolean;
  loading?: boolean;
  isFull?: boolean;
  textStyle?: StyleProp<TextStyle>;
  icon?: any;
  iconPosition?: 'left' | 'right';
}

const PrimaryButton = ({ text, gradient, handlePress, isFull = true, loading = false, icon, iconPosition = 'left', textStyle }: IPrimaryButton) => {
  if (gradient) {
    return (
      <Pressable onPress={handlePress}>
        <LinearGradient
          colors={['#09F', '#007CCF']}
          start={{x: 0, y: 0.2}}
          end={{x: 1, y: 0.8}}
          locations={[0.3, 0.5]}
          className={
            isFull ?
            'flex w-full h-14 bg-white justify-center items-center rounded-full' : 'bg-white h-10 rounded-full justify-center items-center self-start'
          }
          style={styles.shadow}>
          {loading ? (
            <ActivityIndicator color={palette.white} />
          ) : (
            <View style={styles.content}>
              {icon && iconPosition === 'left' && icon}
              <Text
                style={[styles.buttonText, textStyle]}>
                {text}
              </Text>
              {icon && iconPosition === 'right' && icon}
            </View>
          )}
        </LinearGradient>
      </Pressable>
    );
  } else {
    return (
      <Pressable onPress={handlePress} className="flex w-full shrink h-14 bg-white justify-center items-center rounded-full" style={styles.shadow}>
        {loading ? (
          <ActivityIndicator color={palette.white} />
        ) : (
          <View style={styles.content}>
            {icon && iconPosition === 'left' && icon}
            <Text
              style={[styles.buttonText, textStyle]}>
              {text}
            </Text>
            {icon && iconPosition === 'right' && icon}
          </View>
        )}
      </Pressable>
    );
  }
};

export default PrimaryButton;
