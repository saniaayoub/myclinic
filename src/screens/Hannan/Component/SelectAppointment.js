import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';

const SelectAppointment = ({
  boxViewStyle,
  onPressBox,
  AppointmentText,
  text,
  isSelected,
}) => {
  return (
    <TouchableOpacity style={styles.mainView} onPress={onPressBox}>
      <View style={[styles.firstView, boxViewStyle]}>
        <View
          style={[
            styles.firstView,
            styles.round,
            {backgroundColor: isSelected},
          ]}
        />
      </View>
      <View style={styles.secondView}>
        <Text style={styles.appointmentText}>{AppointmentText}</Text>
        <Text style={styles.subheading}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default SelectAppointment;

const styles = StyleSheet.create({
  mainView: {
    marginRight: moderateScale(5),
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor:'red',
    marginVertical: verticalScale(10),
  },
  firstView: {
    borderWidth: 1,
    height: moderateScale(16),
    width: moderateScale(16),
    borderColor: '#838799',
    // backgroundColor:AppStyles.color.bluePrimary,
    backgroundColor: 'white',
    borderRadius: moderateScale(16 / 2),
    // borderRadius: moderateScale(14 / 2),
  },
  secondView: {
    marginLeft: scale(12),
  },
  appointmentText: {
    color: '#191919',
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  subheading: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  round: {
    height: moderateScale(14),
    width: moderateScale(14),
    borderRadius: moderateScale(14 / 2),
    borderColor: AppStyles.color.white,
  },
});
