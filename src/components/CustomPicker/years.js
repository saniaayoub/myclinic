import {Platform, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Picker} from '@react-native-picker/picker';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const YearsPicker = ({show, selectedData, style}) => {
  return (
    <TouchableOpacity onPress={show} style={styless.header}>
      <Text>{selectedData}</Text>

      {Platform.OS === 'ios' ? (
        <Picker selectedValue={selectedData}></Picker>
      ) : null}
      {style ? (
        <MaterialCommunityIcons name="chevron-down" size={moderateScale(20)} />
      ) : (
        <MaterialCommunityIcons name="menu-down" size={moderateScale(20)} />
      )}
    </TouchableOpacity>
  );
};

export default YearsPicker;

const styless = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    width: moderateScale(60),
  },
});
