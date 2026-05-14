import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {AppStyles} from '../../../AppStyles';
import useGetPatients from '../../../hooks/useGetPatients';
import usePaymentHistory from '../../../hooks/usePaymentHistory';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {useSelector} from 'react-redux';
import { formatMobileNumber } from '../../../utils/numFormatter';

const PatientsSummary = ({route}) => {
  const navigation = useNavigation();

  const patients = useGetPatients();

  const {patientsData, mobileNumber, patientsLength} = route.params;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        paddingHorizontal: AppStyles.globalPads.all,
      }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingVertical: moderateScale(20)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: moderateScale(10),
            marginBottom: verticalScale(3),
            borderWidth: 1,
            borderColor: AppStyles.color.greyoutline,
            borderRadius: moderateScale(5),
          }}>
          <Text style={styles.mobileNumber}>
           {formatMobileNumber(mobileNumber)}
            {/* 0{mobileNumber.toString().substring(3, 6)}{' '}
            {mobileNumber.toString().substring(6, 9)}{' '}
            {mobileNumber.toString().substring(9, 13)} */}
          </Text>

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={styles.lengthText}>{patientsLength}</Text>
            <Text style={[styles.lengthText, {paddingLeft: scale(3)}]}>
              {patientsLength > 1 ? 'Patients' : 'Patient'}
            </Text>
          </View>
        </View>

        {patientsData?.map(p => {
          const getTimeAgo = date => {
            const diffDays = p?.daysAgo;

            if (diffDays > 365) {
              return `${Math.floor(diffDays / 365)} Year${
                Math.floor(diffDays / 365) > 1 ? 's' : ''
              } Ago`;
            } else if (diffDays > 30) {
              return `${Math.floor(diffDays / 30)} Month${
                Math.floor(diffDays / 30) > 1 ? 's' : ''
              } Ago`;
            } else if (diffDays > 7) {
              return `${Math.floor(diffDays / 7)} Week${
                Math.floor(diffDays / 7) > 1 ? 's' : ''
              } Ago`;
            } else {
              return `${diffDays} Day${diffDays > 1 ? 's' : ''} Ago`;
            }
          };
          let time = getTimeAgo();

          return (
            <TouchableOpacity
              style={styles.mainView}
              key={p.id}
              onPress={() => {
                console.log(
                  {
                    singlePatient: p,
                    mobileNumber: mobileNumber,
                    patientId: p.id,
                    patientsLength: patientsLength,
                    patientsData: patientsData,
                    patientName: p.name,
                  },
                  'dta',
                );
                navigation.navigate('PatientsHistory', {
                  singlePatient: p,
                  mobileNumber: mobileNumber,
                  patientId: p.id,
                  patientsLength: patientsLength,
                  patientsData: patientsData,
                  patientName: p.name,
                });
              }}>
              <View style={styles.firstView}>
                <View style={{width: '50%'}}>
                  <Text style={styles.name}>{p?.name}</Text>
                </View>

                <View style={{width: '50%', alignItems: 'flex-end'}}>
                  <View style={styles.cashView}>
                    <MaterialCommunityIcons
                      name="cash-multiple"
                      size={moderateScale(18)}
                      color={AppStyles.color.bluePrimary}
                    />
                    <Text style={styles.rupees}>Rs. {p?.patientNetAmount?.toLocaleString()}</Text>
                  </View>

                  <Text
                    style={{
                      fontFamily: AppStyles.fontTypes.semiBold,
                      fontSize: AppStyles.fontSize.normal,
                      color:
                        p?.isWalkInPatient === 'true'
                          ? AppStyles.color.walkinPatient
                          : p?.isAppointmentPatient === 'true'
                          ? AppStyles.color.appointmentPatient
                          : p?.isFollowupPatient === 'true'
                          ? AppStyles.color.followupPatient
                          : AppStyles.color.walkinPatient,
                    }}>
                    {p?.isWalkInPatient === 'true'
                      ? 'Walk in Patient'
                      : p.isAppointmentPatient === 'true'
                      ? 'Appointment'
                      : p.isFollowupPatient === 'true'
                      ? 'Follow-up Patient'
                      : 'Walk in Patient'}
                  </Text>
                </View>
              </View>
              {p.lastVisit && (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={styles.days}>
                    Last visited {moment(p.lastVisit).format('DD MMM YYYY')}
                  </Text>
                  <Text style={styles.days}>{time}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default PatientsSummary;

const styles = StyleSheet.create({
  mainView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    marginVertical: verticalScale(5),
    borderRadius: moderateScale(5),
  },

  name: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  firstView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rupees: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    paddingLeft: scale(7),
  },
  cashView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  type: {
    color: '#39B6D2',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  mobileNumber: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.content,
  },
  lengthText: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  days: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
});

// 221299
