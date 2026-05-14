import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from './Icon';
import {AppStyles} from '../../../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
const PatientInfo = () => {
  return (
    <View>
      <View style={{alignSelf: 'center'}}>
        <Icon iconName={'user-plus'} IconType={'Feather'} />
      </View>
      <Text style={styles.patientInfo}>Patient Information</Text>

      <View style={styles.boxView}>
        <Text style={styles.name}>Maria Hussain Bungush</Text>
        <View style={styles.appointmentView}>
          <Text style={styles.appointmentText}>Appointment</Text>
          <Text style={styles.age}>24 , Female</Text>
        </View>

        <View style={styles.appointmentView}>
          <Text style={styles.number}>333 1234 567</Text>
          <Text style={styles.time}>2:00 PM</Text>
        </View>
        <Text style={[styles.number, {marginTop: verticalScale(10)}]}>
          Procedure
        </Text>

        <View style={styles.buttonView}>
          <TouchableOpacity style={styles.calendarButton}>
            <MaterialCommunityIcons
              name={'calendar-outline'}
              size={moderateScale(15)}
              color={AppStyles.color.bluePrimary}
              style={{marginRight: scale(10)}}
            />
            <Text style={styles.cancelText}>Cancellation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.reschedulebutton}>
            <FontAwesome6
              name={'arrows-rotate'}
              size={moderateScale(15)}
              color={AppStyles.color.white}
              style={{marginRight: scale(10)}}
            />
            <Text style={styles.rescheduleText}>Reschedule</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default PatientInfo;

const styles = StyleSheet.create({
  patientInfo: {
    color: AppStyles.color.textColor,
    textAlign: 'center',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    marginTop: verticalScale(5),
  },
  boxView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginVertical: verticalScale(10),
    marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(5),
  },
  name: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.HSmall,
  },
  appointmentView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(3),
  },
  appointmentText: {
    color: AppStyles.color.greenColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  age: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#6B6F80',
  },
  number: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  time: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  opdstyleView: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingVertical: verticalScale(1.5),
    borderRadius: 100,
    justifyContent: 'center',
    marginRight: scale(10),
    paddingHorizontal: scale(10),
  },
  opdTextStyle: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    // marginBottom:verticalScale(1)
  },
  calendarButton: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal:scale(10),
    // width:'48%',
    paddingHorizontal: scale(18),
    marginRight: scale(2.5),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(7),
  },

  reschedulebutton: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal:scale(10),
    // width:'48%',
    marginLeft: scale(2.5),
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(7),
    backgroundColor: AppStyles.color.bluePrimary,
  },

  cancelText: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  rescheduleText: {
    color: AppStyles.color.white,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },

  buttonView: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
