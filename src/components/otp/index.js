import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  Pressable,
  Platform,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';

const OtpInput = ({
  length = 6,
  onCodeChanged,
  status,
  otp = '',
  errorText,
  submit,
  style,
  cellwidth,
}) => {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  // Ensure otp is a string
  const code = otp ? String(otp) : '';

  const handlePress = () => {
    inputRef.current?.focus();
  };

  const handleTextChange = (text) => {
    // Only allow numeric input
    const numericText = text.replace(/[^0-9]/g, '');
    onCodeChanged(numericText);
    
    if (numericText.length === length) {
      submit(numericText);
    }
  };

  return (
    <View style={styless.container}>
      <Pressable style={[styless.inputsContainer, style]} onPress={handlePress}>
        {Array(length)
          .fill(0)
          .map((_, index) => {
            const digit = code[index] || '';
            const isCurrentDigit = index === code.length;
            const isLastDigit = index === length - 1;
            const isCodeFull = code.length === length;
            
            // Determine if this box is "active" (focused)
            const isActive = isFocused && (isCurrentDigit || (isCodeFull && isLastDigit));
            
            // Styles based on status
            let borderColor = AppStyles.color.greyoutline;
            let backgroundColor = AppStyles.color.disable;

            if (status === 'error') {
              borderColor = AppStyles.color.danger;
              backgroundColor = AppStyles.color.inputBgDanger;
            } else if (status === 'success') {
              borderColor = AppStyles.color.greenOutline;
              backgroundColor = AppStyles.color.greenSuccess;
            } else if (isActive) {
              borderColor = AppStyles.color.bluePrimary;
              backgroundColor = AppStyles.color.bluetertiary;
            } else if (digit) {
               // Filled but not active
               borderColor = AppStyles.color.greyoutline;
               backgroundColor = AppStyles.color.inputbg; // or disable
            }

            return (
              <View
                key={index}
                style={[
                  styless.cellView,
                  {
                    width: cellwidth ? cellwidth : windowWidth * 0.13,
                    height: windowHeight * 0.06,
                    borderColor: borderColor,
                    backgroundColor: backgroundColor,
                  },
                ]}>
                <Text style={styless.cellText}>{digit}</Text>
              </View>
            );
          })}
      </Pressable>

      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={handleTextChange}
        maxLength={length}
        keyboardType="number-pad"
        returnKeyType="done"
        textContentType="oneTimeCode" // iOS autofill
        autoComplete="sms-otp" // Android autofill
        style={styless.hiddenInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoFocus={true}
        caretHidden={true}
      />

      <Text
        style={[
          styles.errorText,
          {
            marginBottom: moderateScale(10),
            marginTop: moderateScale(5),
            alignSelf: 'flex-start',
            marginLeft: moderateScale(5),
          },
        ]}>
        {errorText}
      </Text>
    </View>
  );
};

const styless = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cellView: {
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellText: {
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
    fontFamily: 'NotoSans-Regular',
    textAlign: 'center',
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});

export default OtpInput;
