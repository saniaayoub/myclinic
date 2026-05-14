import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import {windowWidth} from '../../utils/Dimensions';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {moderateScale} from 'react-native-size-matters';
const CustomButton = ({
  title,
  onPress,
  disabled,
  Height,
  Width,
  MarginL,
  align,
  marginT,
  color,
  marginB,
  fontSize,
  MarginR,
  textColor,
  borderColor,
  paddingV,
  pB,
  leftIcon,
  leftIconColor,
  style,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePressIn = () => {
    setIsPressed(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  return (
    <TouchableOpacity
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      disabled={disabled}
      onPress={onPress}>
      <View
        style={[
          styles.button,
          {alignSelf: align, marginTop: marginT},
          {width: Width ? Width : windowWidth * 0.9, height: Height},
          color
            ? {
                backgroundColor: color,
                borderColor: borderColor,
                borderWidth: 1,
              }
            : null,
          MarginL ? {marginLeft: MarginL} : null,
          MarginR ? {marginRight: MarginR} : null,
          marginB ? {marginBottom: marginB} : null,
          paddingV != null ? {paddingVertical: paddingV} : null,
          {
            backgroundColor: disabled
              ? AppStyles.color.disable
              : color
              ? color
              : AppStyles.color.bluePrimary,
          },
          isPressed && color !== '#fff'
            ? styless.buttonPressed
            : styless.buttonN,
          {
            flexDirection: 'row',
            justifyContent: 'center',
          },
          style,
        ]}>
        {leftIcon && (
          <View style={{marginRight: moderateScale(10)}}>
            <MaterialCommunityIcons
              name={leftIcon ?? 'whatsapp'}
              size={moderateScale(22)}
              color={leftIconColor ?? AppStyles.color.white}
            />
          </View>
        )}
        <Text
          style={[
            styles.btnText,
            {
              fontSize: fontSize,
              overflow: 'visible',
              color: disabled
                ? AppStyles.color.disableText
                : AppStyles.color.white,
            },
            color ? {color: AppStyles.color.bluePrimary} : null,
            textColor ? {color: textColor} : null,
            {paddingBottom: pB ? pB : null},
          ]}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styless = StyleSheet.create({
  buttonNormal: {
    backgroundColor: AppStyles.color.bluePrimary,
    borderColor: AppStyles.color.bluePrimary,
  },
  buttonPressed: {
    backgroundColor: AppStyles.color.blue90,
    borderColor: AppStyles.color.blue90,
  },
});
