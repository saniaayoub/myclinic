import {Input} from '@ui-kitten/components';
import React, {useRef, useState} from 'react';
import {Image, Platform, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import {windowWidth} from '../../utils/Dimensions';

const FormInput = ({
  value,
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
  disableFlag,
  rightIcon,
  deleteFunc,
  setValue,
  readOnly,
  marT,
  cancelFunc,
  containerWidth,
  screen,
  customError,
  leftText,
  rightText,
  dropdown,
  onPressDropdown,
  mL,
  ...rest
}) => {
  const [focus, setFocus] = useState(false);
  const inputRef = useRef();
  return (
    <TouchableOpacity
      disabled={disableFlag}
      onPress={() => {
        inputRef.current.focus();
      }}
      style={{
        marginLeft: mL,
        padding: AppStyles.globalPads.all,
        paddingBottom: 0,
        width: width,
        paddingRight: padR,
        paddingLeft: padL,
        marginTop: marT,
      }}>
      {label ? (
        <View style={{flexDirection: 'row', marginBottom: moderateScale(4)}}>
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
      ) : null}
      <View
        style={{
          flexDirection: 'row',
        }}>
        <View
          style={[
            !labelValue && !focus
              ? styles.inputContainer
              : !labelValue && focus
              ? [styles.focusContainer]
              : labelValue && error
              ? styles.errorCon
              : !error && labelValue
              ? styles.validatedContainer
              : null,
            {alignSelf: align},
            {flex: 1},
            rightText && dropdown ? {paddingLeft: 0} : null,
          ]}>
          {iconType ? (
            <Image
              style={styles.imgInput}
              resizeMode="contain"
              source={iconType}></Image>
          ) : null}
          {leftText ? (
            <Text
              style={[
                styles.btnText,
                {
                  marginLeft: moderateScale(15),
                  color: AppStyles.color.textColor,
                  fontFamily: AppStyles.fontTypes.bold,
                  marginRight: Platform.OS === 'ios' ? moderateScale(5) : 0,
                },
              ]}>
              {leftText}
            </Text>
          ) : null}
          <Input
            ref={inputRef}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            value={labelValue}
            style={[
              styles.input,
              labelValue && error
                ? {backgroundColor: AppStyles.color.inputBgDanger}
                : !labelValue && focus
                ? {backgroundColor: AppStyles.color.bluetertiary, width: width}
                : !error && labelValue
                ? {backgroundColor: AppStyles.color.greenSuccess}
                : styles.input,
              {width: '100%'},
            ]}
            textStyle={[
              {fontSize: AppStyles.fontSize.normal},
              leftText ? {marginLeft: -moderateScale(10)} : null,
            ]}
            disabled={disableFlag}
            numberOfLines={1}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            maxLength={max}
            placeholder={placeholderText}
            placeholderTextColor={
              readOnly ? AppStyles.color.textColor : AppStyles.color.placeholder
            }
            {...rest}
          />
          {rightText && (
            <Text
              onPress={
                onPressDropdown
                  ? () => {
                      disableFlag ? null : onPressDropdown();
                    }
                  : console.log('nooo')
              }
              style={[
                styles.minutes,
                dropdown && {
                  borderLeftWidth: 1,
                  borderLeftColor: AppStyles.color.placeholder,
                  paddingLeft: moderateScale(10),
                  color: AppStyles.color.textColor,
                  fontFamily: AppStyles.fontTypes.bold,
                  marginRight: 3,
                },
              ]}>
              {rightText ? rightText : 'Minutes'}
            </Text>
          )}

          {dropdown && (
            <TouchableOpacity
              style={{
                marginLeft: -moderateScale(5),
              }}
              disabled={disableFlag}
              onPress={onPressDropdown}>
              <MaterialCommunityIcons
                name={'chevron-down'}
                size={moderateScale(24)}
                color={AppStyles.color.placeholder}
              />
            </TouchableOpacity>
          )}
          {rightIcon && labelValue && (
            <View
              style={{
                width: '15%',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                disabled={!screen === 'addpatient' && disableFlag}
                onPress={cancelFunc}>
                <MaterialCommunityIcons
                  name={'close-circle-outline'}
                  size={moderateScale(24)}
                  color={
                    disableFlag && !screen === 'addpatient'
                      ? AppStyles.color.bluetertiary
                      : AppStyles.color.bluePrimary
                  }
                />
              </TouchableOpacity>
            </View>
          )}

          {/* {error && <Text style={styles.errorText}>{error}</Text>} */}
        </View>
        {deleteFunc && labelValue ? (
          <TouchableOpacity
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: windowWidth * 0.1,
            }}
            onPress={() => {
              deleteFunc();
            }}>
            <MaterialCommunityIcons
              name="trash-can-outline"
              color={AppStyles.color.bluePrimary}
              size={moderateScale(25)}
            />
          </TouchableOpacity>
        ) : null}
      </View>
      {error && labelValue ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
      {!error && customError && !labelValue ? (
        <Text style={styles.errorText}>{customError}</Text>
      ) : null}
    </TouchableOpacity>
  );
};

export default FormInput;
