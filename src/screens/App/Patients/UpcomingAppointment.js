import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import React, {useRef, useState} from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../../../api';
import {AppStyles} from '../../../AppStyles';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import CustomText from '../../../components/CustomText/CustomText';
import IconButton from '../../../components/IconButton/IconButton';
import {PopUp} from '../../../components/Popup';
import {
  setAppointData,
  setAppointmentFlag,
  setFlagNoti,
  setForConditions,
} from '../../../redux/actions';
import {SMS_TYPES_ENUM} from '../../../utils/constants';
import {windowWidth} from '../../../utils/Dimensions';
import {
  groupAndCountServices,
  handleMessaging,
  makeMsg,
} from '../../../utils/functions';
import Icon from '../../Hannan/Component/Icon';
import ReScheduleComponent from '../HomeScreen1/reschedule';

const UpcomingAppointment = ({route}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const api = useApi();
  const {flagNoti, clinicDetails, settingsData} = useSelector(
    state => state.auth,
  );

  console.log('hello');
  const {
    upcomingAppointmentData,
    mobileNumber,
    patientId,
    patientHistory,
    patientsData,
    patientsLength,
    appointData,
  } = route.params;

  const refRBSheet2 = useRef();
  const [success, setSuccess] = useState(false);
  const [type, setType] = useState('');

  useFocusEffect(
    React.useCallback(() => {
      if (appointData && !reschedule) {
        setReschedule(true);
        dispatch(setAppointmentFlag(false));
        dispatch(setForConditions(false));
      }
      return () => {
        // Do something when the screen is unfocused
      };
    }, [appointData, reschedule]),
  );

  useFocusEffect(
    React.useCallback(() => {
      flagNoti && responseRB();
      return () => {
        // Do something when the screen is unfocused
      };
    }, [flagNoti]),
  );

  const responseRB = () => {
    if (flagNoti === 'Edit Success') {
      console.log('run 6');
      onSuccess('Appointment is successfully Rescheduled.');
    }
    if (flagNoti?.text === 'Edit Error') {
      onError(flagNoti?.msg);
    }
    if (flagNoti === 'Edit Error') {
      onError(
        'Error Occured  while rescheduling appointment. Please try again.',
      );
    }
  };
  const refRBSheet3 = useRef();

  const onSuccess = (msg, func) => {
    refRBSheet3?.current?.close();
    setType('success');
    setTimeout(() => {
      console.log('opennn');
      refRBSheet2?.current?.open();
    }, 200);
    dispatch(setFlagNoti(null));
    func ? func() : null;
  };

  const onError = msg => {
    refRBSheet3?.current?.close();
    setType('error');
    setTimeout(() => {
      refRBSheet2?.current?.open();
    }, 200);
    dispatch(setFlagNoti(null));
  };

  const objSend = {
    patientId: patientId,
    patientName: patientHistory[0]?.patientName,
    gender: patientHistory[0]?.gender,
    age: patientHistory[0]?.age,
    dateOfBirth: patientHistory[0]?.dateOfBirth,
    cellNumber: patientHistory[0]?.cellNumber,
    appointmentStartDateTime: upcomingAppointmentData?.appointmentStartDateTime,
    appointmentEndDateTime: upcomingAppointmentData?.appointmentEndDateTime,
    appointmentId: upcomingAppointmentData?.appointmentId,
    appointmentDetails: upcomingAppointmentData?.appointmentDetails,
  };
  const handlePhoneCall = () => {
    // Replace with the phone number you want to dial
    const phoneNumber = mobileNumber;
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const [reschedule, setReschedule] = useState(false);

  const handleSendSms = () => {
    const phoneNumber = mobileNumber;

    let msg = makeMsg(SMS_TYPES_ENUM.APPOINTMENT_REMINDER, {
      doctorTitle: clinicDetails[0]?.title,
      doctorName: clinicDetails[0]?.doctorName,
      patientTitle: patientHistory[0]?.gender === 'Female' ? 'Ms' : 'Mr',
      patientName: patientHistory[0]?.patientName,
      appointmentTime: moment(
        upcomingAppointmentData?.appointmentStartDateTime,
      ).format('ddd DD MMM, YYYY hh:mm a'),
      smsIncludeNumber: settingsData?.smsIsIncludeDoctorNumber,
      contactNumber: `${patientHistory[0]?.cellCountryCode?.trim()}${
        patientHistory[0]?.cellNumber
      }`,
    });

    handleMessaging(phoneNumber, msg);
  };

  const openWhatsAppWithNumber = () => {
    const phoneNumber = mobileNumber; // Replace this with the phone number you want to open in WhatsApp
    Linking.openURL(`whatsapp://send?phone=${phoneNumber}`);
  };

  const [show, setShow] = useState(false);

  const serviceToggle = () => {
    setShow(!show);
  };

  const refRBSheet = useRef();
  const refRBSheetCancel = useRef();

  const cancelAPI = async () => {
    await api
      ?.deleteAppointment({
        appointmentID: upcomingAppointmentData.appointmentId,
      })
      .then(res => {
        setSuccess(true);
      })
      .catch(err => {
        console.log(err.response, 'err response');
      });
  };
  const groupedServices = groupAndCountServices(
    upcomingAppointmentData?.appointmentDetails,
  );

  return !reschedule ? (
    <View style={styles.mainView}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity
          style={{flexDirection: 'row', alignItems: 'center'}}
          onPress={() => refRBSheet.current.open()}>
          <CustomText
            title={moment(
              upcomingAppointmentData.appointmentStartDateTime,
            ).format('MMM DD YYYY')}
            style={{
              fontSize: AppStyles.fontSize.content,
              fontFamily: AppStyles.fontTypes.bold,
            }}
          />

          <Feather
            name={'chevron-down'}
            size={moderateScale(25)}
            color={AppStyles.color.placeholder}
            style={{paddingLeft: scale(5)}}
          />
        </TouchableOpacity>

        {/* // may be need to add in future */}

        {/* <TouchableOpacity style={styles.invoice}>
          <MaterialIcons
            name={'picture-as-pdf'}
            color={AppStyles.color.bluePrimary}
            size={moderateScale(14)}
            style={{paddingTop: verticalScale(2), paddingRight: scale(5)}}
          />
          <Text style={[styles.partial, {paddingBottom: verticalScale(1)}]}>
            Invoice
          </Text>
        </TouchableOpacity> */}
      </View>

      <View
        style={{
          marginTop: verticalScale(15),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <View>
          {upcomingAppointmentData?.visitNumber > 9 ? (
            <CustomText
              title={`Visit # ${upcomingAppointmentData?.visitNumber}`}
              style={{fontSize: AppStyles.fontSize.normalSmall}}
            />
          ) : (
            <CustomText
              title={`Visit # 0${upcomingAppointmentData?.visitNumber}`}
              style={{fontSize: AppStyles.fontSize.normalSmall}}
            />
          )}

          <CustomText
            title={`${
              moment(upcomingAppointmentData.appointmentStartDateTime).isSame(
                moment(),
                'day',
              )
                ? 'Today'
                : moment(
                    upcomingAppointmentData.appointmentStartDateTime,
                  ).isSame(moment().subtract(1, 'day'), 'day')
                ? 'Yesterday'
                : moment(
                    upcomingAppointmentData.appointmentStartDateTime,
                  ).format('dddd')
            }, ${moment(
              upcomingAppointmentData.appointmentStartDateTime,
            ).format('hh:mm a')}`}
            regularStyle={'true'}
          />
        </View>

        <View style={styles.flex}>
          <View>
            <IconButton
              onPress={handleSendSms}
              iconName={'mail'}
              IconType={'Feather'}
              title={'SMS'}
              iconStyle={{marginTop: 3, marginRight: 3}}
            />
          </View>

          <TouchableOpacity
            style={styles.whatsapp}
            onPress={openWhatsAppWithNumber}>
            <FontAwesome
              name={'whatsapp'}
              size={moderateScale(18)}
              color={'white'}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={{
          borderBottomWidth: 1,
          borderColor: AppStyles.color.greyoutline,
          marginVertical: verticalScale(20),
        }}></View>

      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <IconButton
          onPress={handlePhoneCall}
          textStyle={{color: 'white'}}
          style={{
            backgroundColor: AppStyles.color.bluePrimary,
            paddingHorizontal: scale(15),
          }}
          color={'white'}
          iconName={'phone-outline'}
          IconType={'MaterialCommunityIcons'}
          title={'Call'}
          iconStyle={{marginTop: 3, marginRight: 3}}
        />

        <IconButton
          style={{paddingHorizontal: scale(15)}}
          iconName={'arrows-rotate'}
          IconType={'FontAwesome6'}
          title={'Reschedule'}
          iconStyle={{marginTop: 3, marginRight: 3}}
          onPress={() => {
            setReschedule(true);
            dispatch(setAppointmentFlag(false));
            dispatch(setForConditions(false));
            dispatch(setAppointData(objSend));
          }}
        />

        <IconButton
          style={{paddingHorizontal: scale(15)}}
          iconName={'calendar'}
          IconType={'MaterialCommunityIcons'}
          title={'Cancel'}
          iconStyle={{marginTop: 3, marginRight: 3}}
          onPress={() => refRBSheetCancel.current.open()}
        />
      </View>

      <View style={styles.services}>
        <View style={styles.mainService}>
          <CustomText title={'Services'} />
          <TouchableOpacity onPress={serviceToggle}>
            <Feather
              name={show ? 'chevron-right' : 'chevron-down'}
              size={moderateScale(20)}
            />
          </TouchableOpacity>
        </View>

        {show ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {groupedServices?.map(item => (
              <View key={item.id} style={styles.servicebox}>
                <Text style={styles.serviceText}>
                  {item.serviceName} ({item.serviceFees.toLocaleString()})
                  {item?.count > 1
                    ? ` x${item?.count?.toLocaleString()}`
                    : null}
                </Text>
              </View>
            ))}
          </ScrollView>
        ) : null}
      </View>

      <View style={styles.total}>
        <View style={AppStyles.flexDirection}>
          <Text style={styles.subtext}>Sub Total</Text>
          <Text style={styles.amountText}>
            Rs. {upcomingAppointmentData.netAmount.toLocaleString()}
          </Text>
        </View>
        <View style={AppStyles.flexDirection}>
          <Text style={styles.subtext}>Balance Amount</Text>
          <Text style={styles.amountText}>Rs. 0.00</Text>
        </View>
        <View style={AppStyles.flexDirection}>
          <Text style={styles.maintext}>Grand Total</Text>
          <Text
            style={[styles.amountText, {fontFamily: AppStyles.fontTypes.bold}]}>
            Rs. {upcomingAppointmentData.netAmount.toLocaleString()}
          </Text>
        </View>
      </View>

      <RBSheeet refRBSheet={refRBSheet} height={250}>
        <CustomText
          title={'Upcoming Appointment'}
          textStyle={{
            textAlign: 'center',
            fontFamily: AppStyles.fontTypes.bold,
            fontSize: AppStyles.fontSize.HSmall,
            marginBottom: verticalScale(5),
          }}
        />
        {patientHistory &&
          patientHistory[0]?.upcomingAppointment?.map(item => (
            <View style={styles.date} key={item.appointmentId}>
              <Text
                style={{
                  color: AppStyles.color.textColor,
                  fontFamily: AppStyles.fontTypes.bold,
                  fontSize: AppStyles.fontSize.HSmall,
                }}>
                {moment(item.appointmentStartDateTime).format('DD MMM YYYY')}
              </Text>

              {item?.visitNumber > 9 ? (
                <Text
                  style={{
                    color: AppStyles.color.textColor,
                    fontFamily: AppStyles.fontTypes.bold,
                    fontSize: AppStyles.fontSize.normal,
                  }}>
                  Visit #{item.visitNumber}
                </Text>
              ) : (
                <Text
                  style={{
                    color: AppStyles.color.textColor,
                    fontFamily: AppStyles.fontTypes.bold,
                    fontSize: AppStyles.fontSize.normal,
                  }}>
                  Visit #0{item.visitNumber}
                </Text>
              )}
            </View>
          ))}
      </RBSheeet>

      <RBSheeet refRBSheet={refRBSheetCancel} height={250}>
        {success ? (
          <View>
            <Icon
              iconName={'check-outline'}
              IconType={'MaterialCommunityIcons'}
              color={AppStyles.color.greenPaidBorder}
              iconViewStyle={{
                backgroundColor: AppStyles.color.lightGreen,
                alignSelf: 'center',
              }}
            />
            <CustomText
              title={'Appointment Cancelled'}
              style={{
                textAlign: 'center',
                fontSize: AppStyles.fontSize.HSmall,
                fontFamily: AppStyles.fontTypes.bold,
              }}
            />
            <View style={{paddingHorizontal: scale(20)}}>
              <Text style={styles.confirmText}>
                The appointment of{' '}
                <Text style={styles.name}>
                  {patientHistory && patientHistory[0]?.patientName}
                </Text>{' '}
                is cancelled.
              </Text>
              <View style={{marginVertical: verticalScale(10)}}>
                <CustomButton
                  // Width={windowWidth * 0.43}
                  title={'Okay'}
                  borderColor={AppStyles.color.greyoutline}
                  onPress={() => {
                    refRBSheetCancel.current.close();

                    navigation.goBack({
                      patientsData: patientsData,
                      mobileNumber: mobileNumber,
                      patientsLength: patientsLength,
                    });
                  }}
                />
              </View>
            </View>
          </View>
        ) : (
          <View>
            <Icon
              iconName={'calendar'}
              IconType={'MaterialCommunityIcons'}
              color={AppStyles.color.fullred}
              iconViewStyle={{
                backgroundColor: AppStyles.color.inputBgDanger,
                alignSelf: 'center',
              }}
            />
            <CustomText
              title={'Cancel Appointment'}
              style={{
                textAlign: 'center',
                fontSize: AppStyles.fontSize.HSmall,
                fontFamily: AppStyles.fontTypes.bold,
              }}
            />

            <View style={{paddingHorizontal: scale(20)}}>
              <Text style={styles.confirmText}>
                Are you sure want to cancel the appointment of{' '}
                <Text style={styles.name}>
                  {patientHistory && patientHistory[0]?.patientName}
                </Text>
                ?
              </Text>
            </View>

            <View
              style={[
                AppStyles.flexDirection,
                {
                  paddingHorizontal: scale(20),
                  paddingVertical: verticalScale(10),
                },
              ]}>
              <CustomButton
                Width={windowWidth * 0.43}
                color={'white'}
                title={'Back'}
                borderColor={AppStyles.color.greyoutline}
                onPress={() => refRBSheetCancel.current.close()}
              />
              <CustomButton
                Width={windowWidth * 0.43}
                title={'Yes'}
                onPress={() => cancelAPI()}
              />
            </View>
          </View>
        )}
      </RBSheeet>

      <RBSheeet refRBSheet={refRBSheet2} height={moderateScale(260)}>
        {type === 'success'
          ? PopUp({
              refRBSheet: refRBSheet2,
              title: 'Success',
              btnText: 'Okay',
              icon: 'check',
              description: 'Appointment is successfully Rescheduled.',
              function: () => {
                refRBSheet2?.current?.close();
                navigation.goBack();
              },
            })
          : type === 'error'
          ? PopUp({
              refRBSheet: refRBSheet2,
              title: 'Error',
              icon: 'exclamation-thick',
              btnText: 'Okay',
              description:
                'Error Occured  while rescheduling appointment. Please try again.',
              function: () => {
                refRBSheet2?.current?.close();
                navigation.goBack();
              },
            })
          : null}
      </RBSheeet>
    </View>
  ) : (
    <ReScheduleComponent
      refRBSheet3={refRBSheet3}
      setReschedule={setReschedule}
      itemData={objSend}
    />
  );
};

export default UpcomingAppointment;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: 'white',
    padding: AppStyles.globalPads.all,
  },

  services: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: moderateScale(8),
    padding: moderateScale(10),
    marginVertical: verticalScale(20),
  },
  mainService: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  date: {
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(10),
    marginVertical: verticalScale(5),
    marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
  },
  servicebox: {
    backgroundColor: AppStyles.color.bluePrimary3,
    alignSelf: 'flex-start',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(15),
    paddingVertical: verticalScale(3),
    paddingBottom: verticalScale(4),
    marginVertical: verticalScale(5),
    marginRight: 10,
  },
  serviceText: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.small,
  },
  total: {
    borderWidth: 1,
    padding: moderateScale(10),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: moderateScale(8),
  },
  subtext: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  maintext: {
    fontFamily: AppStyles.fontTypes.bold,
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  amountText: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  whatsapp: {
    borderWidth: 1,
    backgroundColor: AppStyles.color.bluePrimary,
    borderColor: AppStyles.color.bluePrimary,
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(5.5),
    borderRadius: moderateScale(8),
    marginLeft: scale(8),
  },

  invoice: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    paddingHorizontal: moderateScale(15),
    paddingBottom: verticalScale(2),
    borderRadius: moderateScale(5),
  },

  partial: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.small,
  },

  confirmText: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
    paddingVertical: verticalScale(10),
  },
  name: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
});
