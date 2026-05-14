import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';

const PatientCard = ({
  data,
  netAmount,
  isfollowUp,
  isWalkInPatient,
  showMore,
}) => {
  return (
    <View style={style.mainView}>
      <View style={style.nameView}>
        <View style={{width: '50%', flexDirection: 'column'}}>
          <Text style={style.name}>{data?.patientName}</Text>
          {showMore ? (
            <Text style={[style.name, {fontSize: AppStyles.fontSize.normal}]}>
              {`${data?.cellNumber
                ?.toString()
                .substring(3, 6)}${' '}${data?.cellNumber
                ?.toString()
                .substring(6, 9)}${' '}${data?.cellNumber
                ?.toString()
                .substring(9, 14)}`}
            </Text>
          ) : null}
        </View>

        <View
          style={{
            alignItems: 'flex-end',
          }}>
          <View style={style.cashView}>
            <MaterialCommunityIcons
              name={'cash-multiple'}
              size={moderateScale(18)}
              color={AppStyles.color.bluePrimary}
            />
            <Text style={[style.cash]}>
              Rs.{' '}
              {data?.netAmount
                ? data?.netAmount?.toLocaleString()
                : netAmount?.toLocaleString()}
            </Text>
          </View>
          <Text style={style.appointmentText}>
            {isfollowUp === true
              ? 'Follow Up'
              : isWalkInPatient || data?.isWalkInPatient
              ? 'Walk In Patient'
              : data?.isAppointmentPatient
              ? 'Appointment'
              : 'Follow Up'}
          </Text>
          {showMore ? (
            <Text
              style={[
                {
                  fontSize: AppStyles.fontSize.normal,
                  color: AppStyles.color.placeholder,
                  marginTop: moderateScale(5),
                },
              ]}>
              {`${data?.age}, ${
                data?.gender?.charAt(0).toUpperCase() + data?.gender?.slice(1)
              }`}
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default PatientCard;

const style = StyleSheet.create({
  mainView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    paddingBottom: verticalScale(10),
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(10),
  },

  name: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.HSmall,
  },

  cashView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  cash: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    marginLeft: scale(5),
  },
  appointmentText: {
    color: '#18B368',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  nameView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
