import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Foundation from 'react-native-vector-icons/Foundation';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';

const IconButton = ({
  IconType,
  iconName,
  iconStyle,
  color,
  size,
  image,
  source,
  imageStyle,
  onPress,
  title,
  style,
  textStyle,
}) => {
  const FilterIcons = () => {
    if (IconType == 'Ionicons') {
      return Ionicons;
    } else if (IconType == 'Foundation') {
      return Foundation;
    } else if (IconType == 'Feather') {
      return Feather;
    } else if (IconType == 'Entypo') {
      return Entypo;
    } else if (IconType == 'MaterialCommunityIcons') {
      return MaterialCommunityIcons;
    } else if (IconType == 'FontAwesome') {
      return FontAwesome;
    } else if (IconType == 'FontAwesome5') {
      return FontAwesome5;
    } else if (IconType == 'FontAwesome6') {
      return FontAwesome6;
    } else if (IconType == 'MaterialIcons') {
      return MaterialIcons;
    } else if (IconType == 'Octicons') {
      return Octicons;
    }
  };
  const Icon = FilterIcons();

  return (
    <TouchableOpacity style={[styles.mainView, style]} onPress={onPress}>
      {image ? (
        <Image source={source} style={[imageStyle]} />
      ) : (
        <Icon
          name={iconName}
          size={size ? size : moderateScale(15)}
          style={[iconStyle]}
          color={color ? color : AppStyles.color.bluePrimary}
        />
      )}

      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default IconButton;

const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    alignSelf: 'flex-start',
    // paddingBottom: verticalScale(3),
    paddingTop:verticalScale(2),
    paddingBottom:verticalScale(5),
    paddingHorizontal: scale(15),
    backgroundColor: AppStyles.color.white,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: moderateScale(8),
  },

  text: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.bluePrimary,
    paddingLeft: scale(5),
  },
});
