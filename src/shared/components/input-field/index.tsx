import React, {ReactElement, useState} from 'react';
import styles from './styles';
import {
  KeyboardTypeOptions,
  Pressable,
  StyleProp,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SvgXml } from 'react-native-svg';
import { searchIcon } from '@assets/svgs/SvgConstants';

interface IInput {
  Icon?: ReactElement;
  keyboardType: KeyboardTypeOptions;
  value: string;
  placeholder?: string;
  onChangeText?: React.Dispatch<React.SetStateAction<string>>;
  isPassword?: boolean;
  isSearch?: boolean;
  isEditable?: boolean;
  maxLength?: number;
  containerStyle?: StyleProp<ViewStyle>
}

const InputField = ({
  isPassword,
  isSearch,
  onChangeText,
  placeholder,
  keyboardType,
  value,
  Icon,
  maxLength,
  containerStyle,
  isEditable
}: IInput) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View className={`flex-row justify-start font-[Lato] mb-4 items-center bg-white border ${isSearch ? 'border-[#0090E1]' : 'border-[#99999980]'} h-12 rounded-xl`} style= {[containerStyle]}>
      <View style={styles.icons}>{Icon}</View>
      <TextInput
        placeholder={placeholder}
        // className="h-full w-full"
        secureTextEntry={isPassword && !showPassword}
        placeholderTextColor={isSearch? '#555555' : '#555555'}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType} 
        maxLength={maxLength}
        editable={isEditable}
      />
      {isPassword && (
        <Pressable
        onPress={() => setShowPassword(!showPassword)}
          style={[styles.icons, {marginLeft: 'auto'}]}>
          <Text>{showPassword ? 'Hide' : 'Show'}</Text>
          {/* <Ionicons name={showPassword ? 'ios-eye-outline' : 'ios-eye-off-outline'} size={24} color="#555555" /> */}
        </Pressable>
      )}

      {isSearch && 
      <Pressable onPress={() => console.log('Search triggered')} style={[styles.icons, {marginLeft: 'auto'}]}>
      <SvgXml xml={searchIcon} />
      </Pressable>
      }
    </View>
  );
};

export default InputField;
