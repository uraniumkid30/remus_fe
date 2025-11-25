import React, {useState} from 'react';
import styles from './styles';
import {Pressable, StyleProp, Text, View, ViewStyle, Animated} from 'react-native';

export interface IToggleWithLabel {
  label: string;
  value?: boolean;
  onToggle?: (value: boolean) => void;
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  leftIcon?: any;
}

const ToggleWithLabel = ({
  label,
  value = false,
  onToggle,
  containerStyle,
  disabled = false,
  leftIcon,
}: IToggleWithLabel) => {
  const [isEnabled, setIsEnabled] = useState(value);
  const [animation] = useState(new Animated.Value(value ? 1 : 0));

  const handleToggle = () => {
    if (disabled) return;

    const newValue = !isEnabled;
    setIsEnabled(newValue);

    Animated.timing(animation, {
      toValue: newValue ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();

    if (onToggle) {
      onToggle(newValue);
    }
  };

  const translateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  return (
    <View style={[styles.container, containerStyle]}>
      {leftIcon && leftIcon}
      <Text style={styles.label}>{label}</Text>
      <View style={styles.toggleWrapper}>
        <Pressable
          onPress={handleToggle}
          disabled={disabled}
          style={[
            styles.toggleContainer,
            isEnabled ? styles.toggleActive : styles.toggleInactive,
            disabled && styles.toggleDisabled,
          ]}>
          <Animated.View
            style={[
              styles.toggleCircle,
              {
                transform: [{translateX}],
              },
            ]}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default ToggleWithLabel;
