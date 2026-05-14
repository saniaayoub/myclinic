import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {AppStyles} from '../../AppStyles';
import Entypo from 'react-native-vector-icons/Entypo';
import {moderateScale} from 'react-native-size-matters';

const FabIcon = ({type, style, disabled, onPress, zoomState}) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={[
        style,
        {
          backgroundColor: disabled
            ? AppStyles.color.white
            : zoomState === type
            ? AppStyles.color.bluePrimary
            : AppStyles.color.white,
        },
      ]}>
      <Entypo
        name={type}
        size={moderateScale(18)}
        color={
          disabled
            ? AppStyles.color.greyoutline
            : zoomState === type
            ? AppStyles.color.white
            : AppStyles.color.bluePrimary
        }
      />
    </TouchableOpacity>
  );
};

export default FabIcon;

const styles = StyleSheet.create({});
