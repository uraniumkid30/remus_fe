import React, {FC, useEffect, useState} from 'react';
import {
  Animated,
  Pressable,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import {
  CodeField,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {palette} from '@styles/palette.ts';
import {SvgXml} from 'react-native-svg';
import {errorSvg} from '@assets/svgs/SvgConstants.ts';
// interface IPinCode {
//   passKey: string;
//   setPassKey: React.Dispatch<React.SetStateAction<string>>;
// }
//
// const PincodeInput = ({ passKey, setPassKey }: IPinCode) => {
//
//
//   return (
//     <SmoothPinCodeInput
//       value={passKey}
//       onTextChange={setPassKey}
//       keyboardType="numeric"
//       animated={false}
//       password={true}
//       restrictToNumbers={true}
//       cellSize={64}
//       mask={<View style={{
//         width: 15,
//         height: 15,
//         borderRadius: 25,
//         backgroundColor: '#999',
//       }} />}
//       cellSpacing={20}
//
//       containerStyle={{
//         width: '100%',
//         justifyContent: 'center',
//       }}
//       cellStyle={{
//         borderWidth: 1,
//         borderColor: '#99999980',
//         borderRadius: 50,
//
//         // elevation: 10,
//         // shadowColor: 'rgba(0, 153, 255, 0.05)',
//         // shadowOffset: { width: 0, height: 10 },
//         // shadowOpacity: 1,
//         // shadowRadius: 10,
//       }}
//       cellStyleFocused={{
//         borderWidth: 3,
//         borderColor: '#0090E1',
//       }}
//     />
//   );
// };

interface IPinComponentProps {
  value: string;
  setValue: (e: string) => void;
  error?: any;
  keyboardType?: 'number-pad';
  errorMessage?: string;
  hidden: boolean;
  autoFocus?: boolean;
  maskValue?: any;
  cellCount?: number;
  columnGap?: number;
  showForgotPin?: boolean;
  isOtp?: boolean;
  containerStyles?: StyleProp<ViewStyle>;
}

const CELL_COUNT = 4;

const PincodeInput: FC<IPinComponentProps> = ({
  errorMessage = '',
  value = '',
  setValue = () => {},
  error,
  autoFocus = true,
  maskValue,
  hidden,
  isOtp,
  cellCount = CELL_COUNT,
  columnGap,
  keyboardType = 'number-pad',
  containerStyles,
}) => {
  const ref = useBlurOnFulfill({value, cellCount});

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: newValue => {
      const numericValue = newValue.replace(/[^0-9]/g, '');
      setValue(numericValue);
    },
  });

  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    } else {
      setCanResend(true);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  maskValue = (
    <View
      style={{
        width: 15,
        height: 15,
        borderRadius: 25,
        backgroundColor: '#999',
      }}
    />
  );

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
  };

  return (
    <Animated.View style={[styles.container, containerStyles]}>
      <CodeField
        ref={ref}
        {...props}
        returnKeyType={'done'}
        blurOnSubmit={true}
        autoFocus={autoFocus}
        cellCount={cellCount}
        rootStyle={[styles.cellContainer, columnGap !== undefined && {columnGap}]}
        keyboardType={keyboardType}
        renderCell={({index, symbol, isFocused}) => (
          <View
            key={index}
            style={[
              styles.cellRoot,
              {
                borderColor: error
                  ? palette.notification
                  : isFocused
                  ? palette.inputBorderFocused
                  : palette.inputBorderInactive,
                backgroundColor: error
                  ? palette.completeRegWine
                  : palette.white,
                borderWidth: isFocused ? 3 : 1,
              },
            ]}
            onLayout={getCellOnLayoutHandler(index)}>
            <Text style={styles.cellText}>
              {symbol && hidden ? maskValue || '*' : symbol}
            </Text>
          </View>
        )}
        textContentType="oneTimeCode"
        value={value}
        onChangeText={newValue => {
          const numericValue = newValue.replace(/[^0-9]/g, '');
          setValue(numericValue);
        }}
      />
      {error && (
        <View style={styles.containerError}>
          <SvgXml xml={errorSvg} />
          <Text style={styles.errorMessage}>{errorMessage}</Text>
        </View>
      )}

      {isOtp && (
        <View
          style={{
            marginTop: 16,
            justifyContent: 'space-between',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Text style={{fontSize: 14, color: palette.text}}>
            Didn’t receive code?
          </Text>
          {canResend ? (
            <Pressable onPress={handleResend}>
              <Text
                style={{
                  color: palette.accent,
                  fontWeight: '400',
                  textDecorationStyle: 'solid',
                }}>
                Click to resend
              </Text>
            </Pressable>
          ) : (
            <Text style={{fontSize: 14, color: palette.text}}>
              Resend in 00:{timer < 10 ? `0${timer}` : timer}s
            </Text>
          )}
        </View>
      )}
    </Animated.View>
  );
};

export default PincodeInput;
