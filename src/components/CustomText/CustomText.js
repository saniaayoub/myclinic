import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {AppStyles} from '../../AppStyles';
import {verticalScale} from 'react-native-size-matters';

const CustomText = ({
  textStyle,
  title,
  nl = false,
  regularStyle,
  style,
  bap,
}) => {
  return (
    <View>
      <Text
        style={[
          regularStyle ? styles.regularText : styles.text,
          style,
          textStyle,
        ]}>
        {title} {bap && !nl ? <Text style={[styles.rs]}>{bap}</Text> : null}
      </Text>
      {nl ? (
        <Text
          style={[regularStyle ? styles.regularText : styles.text, styles.rs]}>
          {bap}
        </Text>
      ) : null}
    </View>
  );
};

export default CustomText;

const styles = StyleSheet.create({
  text: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    // backgroundColor:'red',
  },

  regularText: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  boldText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
  },
  rs: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    // paddingRight:scale(20)
  },
});
