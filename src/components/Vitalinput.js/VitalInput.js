import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {AppStyles} from '../../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Swap from '../../assets/images/Swap.svg';
const VitalInput = ({
  label,
  inputLabel,
  value,
  onChangeText,
  bloodPressure,
  activeInput,
  onSubmitEditing,
  swaping,
  swapPress,
  error,
  max,
}) => {
  const [focus, setFocus] = useState(false);
  const inputRef = useRef();

  return (
    <>
      {activeInput ? (
        <View>
          <Text>AAA</Text>
        </View>
      ) : (
        <View style={{width: '48%', paddingVertical: verticalScale(10)}}>
          <Text style={[style.text, {paddingBottom: verticalScale(3)}]}>
            {label}
          </Text>
          <TouchableOpacity
            style={[
              style.inputView,
              {
                backgroundColor: focus
                  ? AppStyles.color.bluePrimary3
                  : AppStyles.color.inputbg,
                borderColor: focus
                  ? AppStyles.color.bluePrimary
                  : AppStyles.color.inputbg,
                borderWidth: focus ? 1 : 0,
              },
            ]}
            onPress={() => setFocus(true)}>
            {label === 'Blood Pressure' || label === 'Height' ? (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <TextInput
                  ref={inputRef}
                  onFocus={() => setFocus(true)}
                  onBlur={() => setFocus(false)}
                  // maxLength={max}
                  maxLength={max}
                  style={{
                    flex: 1,
                    textAlign: 'right',
                    fontSize: AppStyles.fontSize.normal,
                    paddingVertical: moderateScale(10),
                  }}
                  value={value?.split(' / ')[0]}
                  onChangeText={text =>
                    onChangeText(text + ' / ' + (value.split(' / ')[1] || ''))
                  }
                  keyboardType="numeric"
                  returnKeyType="next"
                  onSubmitEditing={onSubmitEditing}
                />
                <Text
                  style={{
                    paddingHorizontal: scale(3),
                    color: AppStyles.color.textColor,
                    fontSize: AppStyles.fontSize.normal,
                    fontFamily: AppStyles.fontTypes.semiBold,
                  }}>
                  /
                </Text>
                <TextInput
                  ref={inputRef}
                  onFocus={() => setFocus(true)}
                  onBlur={() => setFocus(false)}
                  style={{
                    flex: 1,
                    fontSize: AppStyles.fontSize.normal,
                    paddingVertical: moderateScale(10),
                  }}
                  maxLength={max}
                  value={value?.split(' / ')[1]}
                  onChangeText={text =>
                    onChangeText((value.split(' / ')[0] || '') + ' / ' + text)
                  }
                  keyboardType="numeric"
                />
              </View>
            ) : (
              <TextInput
                ref={inputRef}
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
                maxLength={max}
                style={{
                  width: '70%',
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normal,
                  color: AppStyles.color.inputBlackColor,
                  textAlign: 'center',
                  paddingVertical: moderateScale(10),
                }}
                value={value}
                onChangeText={onChangeText}
                keyboardType="phone-pad"
              />
            )}
            {bloodPressure ? null : swaping ? (
              <View style={[{flexDirection: 'row', alignItems: 'center'}]}>
                <TouchableOpacity onPress={swapPress}>
                  <Swap />
                </TouchableOpacity>
                <Text
                  style={[
                    style.text,
                    {
                      paddingBottom: verticalScale(3),
                      marginLeft: moderateScale(2),
                    },
                  ]}>
                  {inputLabel}
                </Text>
              </View>
            ) : (
              <Text
                style={[
                  style.text,
                  {paddingBottom: verticalScale(3)},
                  label === 'Height' && {marginLeft: -500},
                ]}>
                {inputLabel}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

export default VitalInput;

const style = StyleSheet.create({
  text: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  inputView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: AppStyles.color.inputbg,
    backgroundColor: AppStyles.color.inputbg,
    borderRadius: moderateScale(5),
    paddingHorizontal: scale(8),
  },
});
