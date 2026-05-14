import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text,
} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import Feather from 'react-native-vector-icons/Feather';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AppStyles} from '../../AppStyles';
// import { useState } from 'react';
import {Input, Layout} from '@ui-kitten/components';
import {moderateScale} from 'react-native-size-matters';
import Eye from '../../assets/images/eye.svg';
import EyeClose from '../../assets/images/eyeclose.svg';
import styles from '../../GlobalStyles';

const FormPass = ({
  labelValue,
  keyboardType,
  placeholderText,
  onChangeText,
  touched,
  iconType,
  max,
  error,
  align,
  padR,
  padL,
  label,
  required,
  width,
  showCount,
  ...rest
}) => {
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const toggleSecureEntry = () => {
    setSecureTextEntry(prevValue => !prevValue);
  };
  const [focus, setFocus] = useState(false);
  const inputRef = useRef();

  const isFocus = useIsFocused();

  useEffect(() => {
    if (isFocus) {
      setSecureTextEntry(true);
    }
  }, [isFocus]);

  return (
    <TouchableOpacity
      onPress={() => {
        inputRef.current.focus();
      }}
      style={{padding: AppStyles.globalPads.all, paddingBottom: 0}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: moderateScale(5),
        }}>
        <View
          style={{
            flexDirection: 'row',
          }}>
          <Text
            style={[
              styles.inputLabelStyle,
              !error && labelValue
                ? {color: AppStyles.color.greenOutline}
                : labelValue && error
                ? {color: AppStyles.color.danger}
                : !labelValue && focus
                ? {color: AppStyles.color.bluePrimary}
                : null,
            ]}>
            {label}
          </Text>
          <Text
            style={[styles.inputLabelStyle, {color: AppStyles.color.danger}]}>
            {' '}
            {required ? '*' : null}
          </Text>
        </View>
        <Text style={[styles.textSmall]}>
          {labelValue?.length ? labelValue?.length : 0}/4
        </Text>
      </View>
      <View
        style={[
          !labelValue && !focus
            ? styles.inputContainer
            : !labelValue && focus
            ? styles.focusContainer
            : width
            ? {width: width}
            : labelValue && error
            ? styles.errorCon
            : !error && labelValue
            ? styles.validatedContainer
            : null,
          {alignSelf: align},
        ]}>
        <Input
          ref={inputRef}
          keyboardType={keyboardType}
          value={labelValue}
          textStyle={{
            fontSize: AppStyles.fontSize.normalSmall,
          }}
          style={[
            styles.input,
            labelValue && error
              ? {backgroundColor: AppStyles.color.inputBgDanger}
              : !labelValue && focus
              ? {backgroundColor: AppStyles.color.bluetertiary}
              : !error && labelValue
              ? {backgroundColor: AppStyles.color.greenSuccess}
              : styles.input,
          ]}
          numberOfLines={1}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          maxLength={max}
          placeholder={placeholderText}
          placeholderTextColor={AppStyles.color.placeholder}
          {...rest}
        />
        <TouchableOpacity
          onPress={toggleSecureEntry}
          style={{marginHorizontal: AppStyles.globalPads.all - 5}}>
          {secureTextEntry === true ? (
            <Eye width={moderateScale(24)} height={moderateScale(24)} />
          ) : (
            <EyeClose width={moderateScale(24)} height={moderateScale(24)} />
          )}
        </TouchableOpacity>
      </View>
      {error && labelValue ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </TouchableOpacity>
  );
};

export default FormPass;
