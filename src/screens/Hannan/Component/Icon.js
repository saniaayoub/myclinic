import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Foundation from 'react-native-vector-icons/Foundation';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Octicons from 'react-native-vector-icons/Octicons';
import {AppStyles} from '../../../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

const Icon = ({
  IconType,
  iconName,
  size,
  iconStyle,
  color,
  iconViewStyle,
  avatarName,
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
    } else if (IconType == 'MaterialIcons') {
      return MaterialIcons;
    } else if (IconType == 'Octicons') {
      return Octicons;
    } else if (IconType == 'Fontisto') {
      return Fontisto;
    }
  };

  const Icon = FilterIcons();

  return (
    <View style={[styles.iconView, iconViewStyle]}>
      {avatarName ? (
        <Text style={styles.name}>A</Text>
      ) : (
        <Icon
          name={iconName}
          size={size ? size : moderateScale(20)}
          style={[iconStyle]}
          color={color ? color : AppStyles.color.bluePrimary}
        />
      )}
    </View>
  );
};

export default Icon;

const styles = StyleSheet.create({
  iconView: {
    backgroundColor: AppStyles.color.bluePrimary3,
    alignSelf: 'flex-start',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(100),
  },
  name: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.content,
  },
});
