import React, {useState} from 'react';
import {
  StyleSheet,
  stylessheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from '../../GlobalStyles';
import {AppStyles} from '../../AppStyles';

const AgeSelector = ({onPress, selectedOption}) => {
  const options = [
    {label: 'Day', value: 'Day(s)', icon: 'calendar'},
    {label: 'Mon', value: 'Month(s)', icon: 'calendar-range'},
    {label: 'Yrs', value: 'Year(s)', icon: 'calendar-text-outline'},
  ];

  return (
    <View style={styless.container}>
      {/* Pull bar */}
      {/* <View style={styless.pullBar} /> */}

      {/* Title */}
      <Text style={styles.heading}>Age</Text>

      {/* Options */}
      {options.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styless.optionWrapper,
            selectedOption === item.label && styless.optionSelected,
          ]}
          onPress={() => onPress(item)}>
          <MaterialCommunityIcons
            name={item.icon}
            size={moderateScale(20)}
            color={selectedOption === item.label ? '#2960EC' : '#888'}
          />
          <Text
            style={[
              styless.optionText,
              selectedOption === item.label && styless.optionTextSelected,
            ]}>
            {item.value}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default AgeSelector;

const styless = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: moderateScale(20),
    alignItems: 'center',
    // height: '50%',
  },
  pullBar: {
    width: moderateScale(40),
    height: verticalScale(5),
    backgroundColor: '#ccc',
    borderRadius: moderateScale(10),
    marginBottom: verticalScale(15),
  },
  heading: {
    fontSize: moderateScale(18),
    fontWeight: 'bold',
    marginBottom: verticalScale(20),
  },
  optionWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(15),
    paddingHorizontal: moderateScale(10),
    width: '100%',
    marginBottom: verticalScale(10),
  },
  optionSelected: {
    borderColor: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary3,
  },
  optionText: {
    fontSize: moderateScale(16),
    marginLeft: moderateScale(10),
    color: AppStyles.color.textColor,
  },
  optionTextSelected: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
});
