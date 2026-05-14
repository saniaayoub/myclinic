import moment from 'moment';
import React, {useCallback, useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {Calendar} from 'react-native-calendars';
import Modal from 'react-native-modal';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import {useApi} from '../../../api';
import {validation} from '../../../api/customtest';
import CustomButton from '../../../components/Button';
import SetTime from '../../../components/SetTime';
import {
  setAppointData,
  setAppointmentFlag,
  setAppointmentFlagExist,
  setClinic,
  setFlagNoti,
  setFollowUpObject,
  setForConditions,
  setLoader,
} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import Icon from '../../Hannan/Component/Icon';
import Procedure from '../../Hannan/Component/Procedure';
import {handleMessaging, makeMsg} from '../../../utils/functions';
import {SMS_TYPES_ENUM} from '../../../utils/constants';

const BottomSheet = ({
  calendarIcon,
  calendarRedColor,
  backgroundcolorCalendar,
  onPressBack,
  onPressYes,
  bordercolorButtonBack,
  titleBack,
  titleYes,
  backgroundcolorButtonBack,
  backgroundcolorButtonYes,
  canceledAppointment,
  bordercolorButton,
  scheduleText,
  followupText,
  title,
  backgroundcolorButton,
  bottom,
  onPress,
  onPressCancel,
  fee,
  addFee,
  additionalData,
  info,
  screenName,
  refRBSheet,
  sDate,
  sTime,
  eTime,
}) => {
  const dispatch = useDispatch();

  const {
    clinicDetails,
    index,
    role,
    appointFlag,
    forConditions,
    appointflagexist,
    followupObject,
    settingsData,
    appointData,
  } = useSelector(state => state.auth);

  const api = useApi();

  const [selectedDate, setSelectedDate] = useState('');
  const [slots, setSlots] = useState();
  const [check, setCheck] = useState('');
  const [slotsmsg, setSlotsmsg] = useState(null);
  const [msgShow, setMsgShow] = useState(null);
  const [addToQueueShow, setAddToQueueShow] = useState(null);
  const [cancelShow, setCancelShow] = useState(null);
  const [finalFees, setFinalFess] = useState([]);
  const [isOpd, setOpd] = useState(true);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [dateObj, setDateObj] = useState({startTime: sTime, endTime: eTime});
  const [isModalVisible, setModalVisible] = useState(false);
  const [timeToggle, setTimeToggle] = useState(true);
  const [component, setComponent] = useState();
  const [selector, setSelector] = useState({
    queue: false,
    contact: false,
    reschedule: false,
    cancel: false,
  });

  const timeSlots = {
    lateNight: [],
    morning: [],
    afternoon: [],
    evening: [],
    night: [],
  };

  useEffect(() => {
    selectedDate?.dateString
      ? getSlots({date: selectedDate?.dateString})
      : null;

    // if (selectedDate?.dateString) {
    //   dispatch(
    //     setAppointData({...appointData, date: selectedDate?.dateString}),
    //   );
    // }
  }, [selectedDate?.dateString]);

  useEffect(() => {
    // console.log(eTime, 'jj');
    if (eTime) {
      getSlots({date: sDate})
    }
  }, [sDate]);

  const AliScreen = () => {
    const handleStateChange = useCallback(() => {
      // Update the props by calling React.memo or React.useCallback again
      const MemoizedMyComponent = React.memo(Procedure);
      setComponent(
        <MemoizedMyComponent
          refRBSheet={refRBSheet}
          onStateChange={updateState}
          fee={
            appointData?.additionalFee?.length
              ? appointData?.additionalFee
              : fee
          }
          additionalFee={addFee}
          setOpd={setOpd}
          isOpd={isOpd}
          dateObj={dateObj}
        />,
      );
    }, [fee, addFee, dateObj]);

    useEffect(() => {
      if (handleStateChange) {
        handleStateChange();
      }
    }, [handleStateChange]);

    return component;
  };

  const submit = () => {
    if (!dateObj) {
      Alert.alert('Please select time slot');
      return;
    }
    refRBSheet?.current?.close();
    dispatch(setLoader(true));

    const st = moment(dateObj?.startTime)
      .utc()
      .format('YYYY-MM-DDTHH:mm:ss.SSS[Z]');
    const et = moment(dateObj?.endTime)
      .utc()
      .format('YYYY-MM-DDTHH:mm:ss.SSS[Z]');

    let func = () => {
      dispatch(setFlagNoti('Error1'));
      dispatch(setAppointmentFlagExist(false));
      dispatch(setAppointmentFlag(false));
    };

    if (appointflagexist) {
      let body = {
        patientID: appointData?.patientID
          ? appointData?.patientID
          : info?.patientID
          ? info?.patientID
          : info?.patientId
          ? info?.patientId
          : info?.doctorPatientMappingId,
        appointmentStartDateTime: st,
        appointmentEndDateTime: et,
        appliedFees: finalFees,
        isOpd: isOpd,
      };
      console.log(body, 'body app');
      api
        .addAppointment(body)
        .then(res => {
          console.log(res, 'add app');
          validation({
            response: res?.data,
            onResCode500: func,
            onResCode403: func,
            onResCode403: func,
            onResCode404: func,
            onResCode200: () => {
              // console.log(res.data, 'res app');
              dispatch(setFlagNoti('Success1'));
              dispatch(setAppointmentFlag(true));
              dispatch(setAppointmentFlagExist(false));
              let check =
                settingsData?.smsIsAuto &&
                settingsData?.smsIsCreationOfAppointment;
              check
                ? dispatch(
                    setClinic([
                      {
                        ...clinicDetails[index],
                        consumedNoOfSMS:
                          clinicDetails[index].consumedNoOfSMS + 1,
                      },
                    ]),
                  )
                : null;
            },
          });
        })
        .catch(err => {
          console.log(err, 'err app');
          // Alert.alert('all backend error');

          dispatch(setFlagNoti('Error1'));
          dispatch(setAppointmentFlagExist(false));
          dispatch(setAppointmentFlag(false));
        })
        .finally(() => {
          dispatch(setLoader(false));
          dispatch(setAppointData(null));
        });
    } else {
      let body = {
        dateOfBirth: info?.dateOfBirth,
        appliedFees: finalFees,
        appointmentStartDateTime: st,
        appointmentEndDateTime: et,
        isOpd: isOpd,
        patientName: info?.name,
        countryCode: '+92',
        cellNumber: info?.contact?.substring(4, 16).split(' ').join(''),
        gender: info?.genderr,
      };
      console.log(body, info?.gender, 'reg');
      api
        .registerAddAppointment(body)
        .then(res => {
          console.log(res, 'reg and add');
          validation({
            response: res?.data,
            onResCode500: func,
            onResCode403: func,
            onResCode403: func,
            onResCode404: func,
            onResCode200: () => {
              let check =
                settingsData?.smsIsAuto &&
                settingsData?.smsIsCreationOfAppointment;
              check
                ? dispatch(
                    setClinic([
                      {
                        ...clinicDetails[index],
                        consumedNoOfSMS:
                          clinicDetails[index].consumedNoOfSMS + 1,
                      },
                    ]),
                  )
                : null;
              dispatch(setFlagNoti('Success1'));
              dispatch(setAppointmentFlag(true));
            },
          });
        })
        .catch(err => {
          console.log(err, 'errrr create');
          dispatch(setFlagNoti('Error1'));
          dispatch(setAppointmentFlag(false));
        })
        .finally(() => {
          dispatch(setLoader(false));
          dispatch(setAppointData(null));
        });
    }
  };

  const deleteAppointment = () => {
    refRBSheet?.current?.close();
    dispatch(setLoader(true));

    api
      .deleteAppointment({
        appointmentID: additionalData?.appointmentId,
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            dispatch(setFlagNoti('Delete Success'));
            let check =
              settingsData?.smsIsAuto &&
              settingsData?.smsIsCancellationOfAppointment;
            check
              ? dispatch(
                  setClinic([
                    {
                      ...clinicDetails[index],
                      consumedNoOfSMS: clinicDetails[index].consumedNoOfSMS + 1,
                    },
                  ]),
                )
              : null;
          },
          onResCode404: () => {
            console.log(res, 'error 404');
            dispatch(setFlagNoti('Delete Error'));
          },
        });
        console.log(res.data, 'delete Response');
      })
      .catch(err => {
        console.log(err, 'error of DeleteAppoint');
        dispatch(setFlagNoti('Delete Error'));
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const moveToQueue = () => {
    refRBSheet?.current?.close();
    dispatch(setLoader(true));

    api
      .moveAppointmentToQueue({
        appointmentID: additionalData?.appointmentId,
      })
      .then(res => {
        console.log(res, 'Move To Queue');
        validation({
          response: res?.data,
          onResCode200: () => {
            console.log(res?.data, 'Move To Queue Success');
            dispatch(setFlagNoti('Move To Queue Success'));
          },
          onResCode404: () => {
            console.log(res, 'err Move To Queue');
            dispatch(setFlagNoti('Move To Queue Error'));
          },
        });
      })
      .catch(err => {
        console.log(err, 'catch Move To Queue');
        dispatch(setFlagNoti('Move To Queue Error'));
        // Alert.alert(err.response?.data?.header?.msg);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const smsIsAppointmentReminder = () => {
    let msg = makeMsg(SMS_TYPES_ENUM.APPOINTMENT_REMINDER, {
      doctorTitle: clinicDetails[0]?.title,
      doctorName: clinicDetails[0]?.doctorName,
      patientTitle: info?.gender === 'Female' ? 'Ms' : 'Mr',
      patientName: info?.patientName,
      appointmentTime: moment(additionalData?.appointmentStartDateTime).format(
        'ddd DD MMM, YYYY hh:mm a',
      ),
      smsIncludeNumber: settingsData?.smsIsIncludeDoctorNumber,
      contactNumber: `${info?.cellCountryCode?.trim()}${
        info?.contact ?? info?.cellNumber
      }`,
    });
    console.log(msg, 'ye bnta hai sms');
    handleMessaging(info?.contact ?? info?.cellNumber, msg);

    // api
    //   .sendAppointmentReminder({                              // send sms API commented may be need to use in future
    //     appointmentID: additionalData?.appointmentId,
    //   })
    //   .then(res => {
    //     console.log('herer', res);
    //     validation({
    //       response: res?.data,
    //       onResCode200: () => {
    //         console.log(res?.data, 'sms Reminder');
    //         dispatch(setFlagNoti('Sms-Reminder Success'));
    //         dispatch(
    //           setClinic([
    //             {
    //               ...clinicDetails[index],
    //               consumedNoOfSMS: clinicDetails[index].consumedNoOfSMS + 1,
    //             },
    //           ]),
    //         );
    //       },
    //       onResCode404: () => {
    //         console.log(res?.data, 'sms Reminder');
    //         dispatch(setFlagNoti('Sms-Reminder Success'));
    //         dispatch(
    //           setClinic([
    //             {
    //               ...clinicDetails[index],
    //               consumedNoOfSMS: clinicDetails[index].consumedNoOfSMS + 1,
    //             },
    //           ]),
    //         );
    //       },
    //     });
    //   })
    //   .catch(err => {
    //     console.log(err, 'err Sms Reminder');
    //     dispatch(setFlagNoti('Sms-Reminder Error'));
    //     // Alert.alert(err.response?.data?.header?.msg);
    //   });
  };

  function updateAppointmentDates(startDateTime, endDateTime, newDateString) {
    // Parse the new date
    const newDate = new Date(newDateString);

    // Function to update the date while retaining the time
    function updateDateTime(originalDateTime, newDate) {
      const originalDate = new Date(originalDateTime);
      newDate?.setHours(originalDate.getHours());
      newDate?.setMinutes(originalDate.getMinutes());
      newDate?.setSeconds(originalDate.getSeconds());
      newDate?.setMilliseconds(originalDate.getMilliseconds());
      return newDate?.toISOString();
    }

    // Update the start and end date-times
    const updatedStartDateTime = updateDateTime(
      startDateTime,
      new Date(newDateString),
    );
    const updatedEndDateTime = updateDateTime(
      endDateTime,
      new Date(newDateString),
    );

    return {
      st: updatedStartDateTime,
      et: updatedEndDateTime,
    };
  }

  const editAppointment = () => {
    // dispatch(setLoader(true));
    // if (!dateObj) {
    let st, et;
    // console.log(dateObj, 'jj');
    if (dateObj) {
      st = moment(dateObj?.startTime ? dateObj?.startTime : sTime)
        .utc()
        .format('YYYY-MM-DDTHH:mm:ss.SSS[Z]');
      et = moment(dateObj?.endTime ? dateObj?.endTime : eTime)
        .utc()
        .format('YYYY-MM-DDTHH:mm:ss.SSS[Z]');
    } else {
      Alert.alert('Please select time slot');
      return;
    }
    console.log(finalFees, 'edit abc');
    // 362

    let body = {
      appointmentID: additionalData?.appointmentId,
      appliedFees: finalFees,
      appointmentStartDateTime: st,
      appointmentEndDateTime: et,
      isOpd: isOpd,
    };
    console.log(body,'body')
    api
      .editAppointment(body)
      .then(res => {
        console.log(res);
        validation({
          response: res?.data,
          onResCode200: () => {
            console.log(res.data, 'edit Appoint');
            dispatch(setFlagNoti('Edit Success'));
            //  dispatch(setRescheduleSuccessFlag(true))
            let check =
              settingsData?.smsIsAuto &&
              settingsData?.smsIsRescheduleOfAppointment;
            check
              ? dispatch(
                  setClinic([
                    {
                      ...clinicDetails[index],
                      consumedNoOfSMS: clinicDetails[index].consumedNoOfSMS + 1,
                    },
                  ]),
                )
              : null;
          },
          onResCode403: () => {
            dispatch(
              setFlagNoti({text: 'Edit Error', msg: res?.data?.headers?.msg}),
            );
            // dispatch(setFlagNoti(res?.data?.headers?.msg));

            console.log(res?.data, '403 error');
          },
          onResCode404: () => {
            dispatch(
              setFlagNoti({text: 'Edit Error', msg: res?.data?.headers?.msg}),
            );
          },
          onResCode500: () => {
            dispatch(
              setFlagNoti({text: 'Edit Error', msg: res?.data?.headers?.msg}),
            );
          },
        });
        console.log(res.data, 'edit Appoint');
        // navigation.navigate('Appointment');
      })
      .catch(err => {
        console.log(err, 'err edit Appoint');
        dispatch(setFlagNoti('Edit Error'));

        // Alert.alert(err.response?.data?.header?.msg);
      })
      .finally(() => {
        dispatch(setLoader(false));
        refRBSheet?.current?.close();
        dispatch(setAppointData(null));
      });
  };

  const PatientInfo = () => {
    const showConfirmationAlert = () => {
      const handleSubmit = () => {
        if (selector?.queue) {
          moveToQueue();
          setSelector({
            queue: false,
            contact: false,
            reschedule: false,
            cancel: false,
          });
        } else if (selector?.contact) {
          smsIsAppointmentReminder();
          setSelector({
            queue: false,
            contact: false,
            reschedule: false,
            cancel: false,
          });
        } else {
          deleteAppointment();
          setSelector({
            queue: false,
            contact: false,
            reschedule: false,
            cancel: false,
          });
        }
      };
      if (selector?.queue || selector?.contact || selector?.cancel) {
        let message;
        if (selector?.queue) {
          message = 'Do you wish to ADD this patient to the Current Queue?';
        } else if (selector?.contact) {
          // console.log(index);
          message = `${
            additionalData?.numSms > 0
              ? `You have already sent ${additionalData?.numSms} SMS(s) as a reminder. Do you wish to continue?`
              : `Do you wish to send a reminder sms? `

            // You have ${
            //   clinicDetails[index]?.assignedNoOfSMS -
            //   clinicDetails[index]?.consumedNoOfSMS
            // } SMS remaining.
          }`;
          //Do you wish to send a reminder sms? You have ${(clinicDetails[index]?.assignedNoOfSMS)-(clinicDetails[index]?.consumedNoOfSMS)} SMS remaining.
        } else {
          message = `Do you wish to delete this patient's appointment?`;
        }

        Alert.alert(
          message,
          null,
          [
            {
              text: 'Yes',
              onPress: () => {
                handleSubmit();
                console.log('Scenario 1 confirmed');
              },
            },
            {
              text: 'No',
              onPress: () => {
                setSelector({
                  queue: false,
                  contact: false,
                  reschedule: false,
                  cancel: false,
                });
                console.log('No');
              },
            },
          ],
          {cancelable: false},
        );
      }
    };

    useEffect(() => {
      showConfirmationAlert();
    }, [selector]);

    useEffect(() => {
      const givenDate = new Date(additionalData?.appointmentStartDateTime);
      const currentTime = new Date();
      const isPast = isTodayOrPast(givenDate);
      const diffInHours = (givenDate - currentTime) / (1000 * 60 * 60);
      const lessThan24Hours = diffInHours >= 0 && diffInHours <= 36;
      const within12Hours = diffInHours >= -12 && diffInHours <= 12;

      setMsgShow(lessThan24Hours);
      setAddToQueueShow(within12Hours);
      setCancelShow(isPast);
    }, []);

    const isTodayOrPast = date => {
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear();
      const currentMonth = currentDate.getMonth();
      const currentDay = currentDate.getDate();

      const givenYear = date.getFullYear();
      const givenMonth = date.getMonth();
      const givenDay = date.getDate();

      if (givenYear < currentYear) {
        return true; // In the past
      }

      if (givenYear > currentYear) {
        return false; // In the future
      }

      if (givenMonth < currentMonth) {
        return true; // In the past
      }

      if (givenMonth > currentMonth) {
        return false; // In the future
      }

      if (givenDay < currentDay) {
        return true; // In the past
      }

      if (givenDay > currentDay) {
        return false; // In the future
      }

      return false; // It's today
    };

    return (
      <View style={{paddingHorizontal: moderateScale(10)}}>
        <View
          style={{
            alignSelf: 'center',
            marginTop: moderateScale(10),
          }}>
          <Icon iconName={'user-plus'} IconType={'Feather'} />
        </View>

        <Text style={styles.patientInfo}>Patient Information</Text>

        <View style={styles.boxView2}>
          <Text style={styles.name}>
            {info?.name ? info?.name : info?.patientName}
          </Text>
          <View style={styles.appointmentView}>
            <Text style={styles.appointmentText}>
              {additionalData?.isAppointment ? 'Appointment' : 'Follow Up'}
            </Text>
            <Text style={styles.age}>
              {info?.age ? `${info?.age},` : ''}{' '}
              {info?.genderr ? info?.genderr : info?.gender}
            </Text>
          </View>

          <View style={styles.appointmentView}>
            <Text style={styles.number}>
              {info?.contact
                ? `${info?.contact
                    ?.toString()
                    .substring(0, 3)}${' '}${info?.contact
                    ?.toString()
                    .substring(3, 6)}${' '}${info?.contact
                    ?.toString()
                    .substring(6, 10)}${' '}${info?.contact
                    ?.toString()
                    .substring(10, 14)}`
                : info?.cellNumber
                ? `${info?.cellNumber
                    ?.toString()
                    .substring(0, 3)}${' '}${info?.cellNumber
                    ?.toString()
                    .substring(3, 6)}${' '}${info?.cellNumber
                    ?.toString()
                    .substring(6, 10)}${' '}${info?.cellNumber
                    ?.toString()
                    .substring(10, 14)}`
                : null}
            </Text>
            <Text style={styles.time}>
              {moment(additionalData?.appointmentStartDateTime).format(
                'hh:mm A',
              )}
            </Text>
          </View>
          <Text style={[styles.number, {marginTop: verticalScale(10)}]}>
            Service(s)
          </Text>

          <FlatList
            data={fee}
            numColumns={2}
            style={[styles.flatlist, {marginTop: verticalScale(10)}]}
            renderItem={({item}) => {
              return (
                <View style={[styles.opdstyleView, {margin: moderateScale(5)}]}>
                  <Text style={styles.opdTextStyle}>
                    {item?.serviceName ? item?.serviceName : item?.serviceName}{' '}
                    (
                    {item?.netAmount
                      ? item?.netAmount?.toLocaleString()
                      : item?.netAmount?.toLocaleString()}
                    )
                    {item?.count > 1
                      ? ` x${item?.count?.toLocaleString()}`
                      : null}
                  </Text>
                </View>
              );
            }}
          />
          <View
            style={[
              {
                flexDirection: 'row',
                alignSelf: 'center',
                marginTop: moderateScale(10),
              },
            ]}>
            {addToQueueShow ? (
              <TouchableOpacity
                onPress={() => {
                  setSelector({
                    queue: true,
                    cancel: false,
                    contact: false,
                    reschedule: false,
                  });
                  // showConfirmationAlert()
                  // moveToQueue()
                }}>
                <View
                  style={[
                    {
                      borderColor: AppStyles.color.greyoutline,
                      borderRadius: moderateScale(8),
                      borderWidth: moderateScale(1),
                      padding: moderateScale(15),
                      paddingHorizontal: moderateScale(1),
                      width: moderateScale(75),
                      justifyContent: 'center',
                    },
                    {
                      borderColor: selector?.queue
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.greyoutline,
                    },
                  ]}>
                  <View
                    style={[{justifyContent: 'center', alignSelf: 'center'}]}>
                    <MaterialIcons
                      color={
                        selector?.queue
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder
                      }
                      name={'add-to-photos'}
                      size={moderateScale(20)}
                    />
                  </View>
                  <Text
                    style={[
                      {
                        fontSize: AppStyles.fontSize.verySmall,
                        fontFamily: AppStyles.fontTypes.regular,
                        textAlign: 'center',
                        color: selector?.queue
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder,
                      },
                    ]}>
                    Add to Queue
                  </Text>
                </View>
              </TouchableOpacity>
            ) : null}
            {msgShow ? (
              <TouchableOpacity
                onPress={() => {
                  setSelector({
                    queue: false,
                    cancel: false,
                    contact: true,
                    reschedule: false,
                  });
                  // smsIsAppointmentReminder()
                  // showConfirmationAlert()
                }}>
                <View
                  style={[
                    {
                      borderColor: selector?.contact
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.greyoutline,
                      marginLeft: moderateScale(5),
                      borderRadius: moderateScale(8),
                      borderWidth: moderateScale(1),
                      padding: moderateScale(15),
                      paddingHorizontal: moderateScale(1),
                      width: moderateScale(75),
                      justifyContent: 'center',
                    },
                  ]}>
                  <View
                    style={[{justifyContent: 'center', alignSelf: 'center'}]}>
                    <MaterialCommunityIcons
                      color={
                        selector?.contact
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder
                      }
                      name={'phone-message-outline'}
                      size={moderateScale(20)}
                    />
                  </View>
                  <Text
                    style={[
                      {
                        fontSize: AppStyles.fontSize.verySmall,
                        fontFamily: AppStyles.fontTypes.regular,
                        textAlign: 'center',
                        color: selector?.contact
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder,
                      },
                    ]}>
                    SMS
                  </Text>
                </View>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity
              onPress={() => {
                setSelector({
                  queue: false,
                  cancel: false,
                  contact: false,
                  reschedule: true,
                });
                dispatch(setForConditions(false));
                dispatch(setAppointmentFlag(false));
                console.log('here', info);
                dispatch(setAppointData(info));
                // testCheck();
              }}>
              <View
                style={[
                  {
                    borderColor: selector?.reschedule
                      ? AppStyles.color.bluePrimary
                      : AppStyles.color.greyoutline,
                    marginLeft: moderateScale(5),
                    borderRadius: moderateScale(8),
                    borderWidth: moderateScale(1),
                    padding: moderateScale(15),
                    paddingHorizontal: moderateScale(1),
                    width: moderateScale(75),
                    justifyContent: 'center',
                  },
                ]}>
                <View style={[{justifyContent: 'center', alignSelf: 'center'}]}>
                  <FontAwesome6
                    color={
                      selector?.reschedule
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.placeholder
                    }
                    name={'arrows-rotate'}
                    size={moderateScale(20)}
                  />
                </View>
                <Text
                  style={[
                    {
                      fontSize: AppStyles.fontSize.verySmall,
                      fontFamily: AppStyles.fontTypes.regular,
                      color: selector?.reschedule
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.placeholder,
                      textAlign: 'center',
                    },
                  ]}>
                  Reschedule
                </Text>
              </View>
            </TouchableOpacity>
            {!cancelShow ? (
              <TouchableOpacity
                onPress={() => {
                  setSelector({
                    queue: false,
                    cancel: true,
                    contact: false,
                    reschedule: false,
                  });
                  // deleteAppointment();
                }}>
                <View
                  style={[
                    {
                      borderColor: selector?.cancel
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.greyoutline,
                      marginLeft: moderateScale(5),
                      borderRadius: moderateScale(8),
                      borderWidth: moderateScale(1),
                      padding: moderateScale(15),
                      paddingHorizontal: moderateScale(1),
                      width: moderateScale(75),
                      justifyContent: 'center',
                    },
                  ]}>
                  <View
                    style={[{justifyContent: 'center', alignSelf: 'center'}]}>
                    <MaterialCommunityIcons
                      name={'calendar-outline'}
                      color={
                        selector?.cancel
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder
                      }
                      size={moderateScale(20)}
                    />
                  </View>
                  <Text
                    style={[
                      {
                        fontSize: AppStyles.fontSize.verySmall,
                        color: selector?.cancel
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder,
                        fontFamily: AppStyles.fontTypes.regular,
                        textAlign: 'center',
                      },
                    ]}>
                    Cancellation
                  </Text>
                </View>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <CustomButton
          title={'Close'}
          color={'white'}
          align={'center'}
          borderColor={AppStyles.color.greyoutline}
          fontSize={AppStyles.fontSize.normal}
          marginT={moderateScale(5)}
          Width={windowWidth * '46%'}
          onPress={() => refRBSheet?.current?.close()}
        />
      </View>
    );
  };

  const getSlots = ({date}) => {
    setSlotsmsg(null);
    setSelectedTimeSlot(null);

    api
      .getAppointmentsSlot({
        date: date,
      })
      .then(res => {
        console.log(res, 'slotsss');

        if (res?.data?.body?.appointmentSlotMsg === 'Success') {
          const final = formatTimeResponse(res?.data?.body?.availableTimeSlots);

          setSlots(final);
          setTimeToggle(true);
        } else {
          setSlotsmsg(res?.data?.body?.appointmentSlotMsg);
          setSlots(null);
        }
      })
      .catch(err => {
        console.log(err, 'slots');
      });
  };

  const formatObject = () => {
    dispatch(
      setFollowUpObject({
        patientID: info?.PatientID || info?.patientId,
        appointmentStartDateTime: dateObj?.startTime,
        appointmentEndDateTime: dateObj?.endTime,
        appliedFees: finalFees,
        isOpd: isOpd,
      }),
    );
    dispatch(setAppointData(null));
  };

  const updateState = (newCount, newFeeTypes, newFinalFees) => {
    setFinalFess(newFinalFees);
    // dispatch(setAppointData({...appointData, finalFees: newFinalFees}));
  };

  const getTimeSlot = time => {
    const date = new Date(time);
    const hours = date.getHours();
    if (hours >= 0 && hours < 6) {
      return 'lateNight';
    } else if (hours >= 6 && hours < 12) {
      return 'morning';
    } else if (hours >= 12 && hours < 17) {
      return 'afternoon';
    } else if (hours >= 17 && hours < 20) {
      return 'evening';
    } else {
      return 'night';
    }
  };

  slots?.forEach(event => {
    const slot = getTimeSlot(event?.startTime);
    timeSlots[slot].push(event);
  });

  const timeToggleShow = () => {
    if (timeToggle) {
      setTimeToggle(false);
    } else {
      getSlots({
        date: selectedDate?.dateString
          ? selectedDate?.dateString
          : sDate
          ? sDate
          : new Date(),
      });
      setTimeToggle(true);
    }
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const calculate = ({start, end}) => {
    const newDateString = new Date(
      selectedDate?.dateString ? selectedDate?.dateString : sDate,
    );

    const newDateObject = new Date(selectedDate?.dateString);
    const startDateObject = new Date(
      newDateString?.toISOString()?.slice(0, 10) +
        'T' +
        start?.toISOString()?.slice(11),
    ); // replace date part of oldDateString with newDateString's date part
    const endDateObject = new Date(
      newDateString?.toISOString()?.slice(0, 10) +
        'T' +
        end?.toISOString()?.slice(11),
    );
    endDateObject.setSeconds(endDateObject.getSeconds() - 1);
    setDateObj({startTime: startDateObject, endTime: endDateObject});
    console.log({startTime: startDateObject, endTime: endDateObject}, 'to');
  };

  const handleOK = () => {
    toggleModal();
  };

  const handleCancel = () => {
    toggleModal(); // Hide the calendar after canceling
  };

  function formatTimeResponse(response) {
    return response?.map((item, index) => {
      const timeFrom = new Date(item.timeFrom);
      const timeTo = new Date(item.timeTo);

      return {
        id: index + 1,
        formattedStartTime: `${moment(timeFrom).format('hh:mm a')} `,
        formattedEndTime: `${moment(timeTo).format('hh:mm a')}`,
        startTime: timeFrom,
        endTime: timeTo,
      };
    });
  }

  const renderItem = ({item}) => (
    <TouchableOpacity
      style={[
        styles.timeSlot,
        {
          width: '30%',
          justifyContent: 'center',
          backgroundColor:
            selectedTimeSlot === `${item?.formattedStartTime}`
              ? AppStyles.color.bluePrimary
              : AppStyles.color.bluePrimary3,
        },
      ]}
      onPress={() => {
        setSelectedTimeSlot(`${item?.formattedStartTime}`);
        setTimeToggle(false);
        calculate({
          start: item?.startTime,
          end: item?.endTime,
        });
      }}>
      <Text
        style={[
          styles.timeText,
          {
            color:
              selectedTimeSlot === item?.formattedStartTime
                ? AppStyles.color.white
                : '#191919',
          },
        ]}>{`${item?.formattedStartTime}`}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      {bottom ? (
        <View style={{flex: 1, marginTop: scale(10)}}>
          <ScrollView
            contentContainerStyle={{
              paddingBottom: moderateScale(10),
            }}>
            <View
              style={{
                backgroundColor: backgroundcolorCalendar,
                marginTop: verticalScale(30),
                paddingHorizontal: scale(10),
                borderRadius: moderateScale(100),
                alignItems: 'center',
                alignSelf: 'center',
              }}>
              <MaterialCommunityIcons
                name={calendarIcon}
                size={25}
                color={calendarRedColor}
              />
            </View>
            <Text style={styles.followText}>{followupText}</Text>
            <Text style={styles.appointmentText}>{scheduleText}</Text>

            {canceledAppointment ? (
              <View>
                <View style={styles.inputView}>
                  <TextInput
                    style={styles.input}
                    placeholder="Add reason for cancellation"
                    multiline={true}
                    placeholderTextColor={'#838799'}
                  />
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    marginVertical: moderateScale(10),
                  }}>
                  <View style={{marginRight: scale(10)}}>
                    <CustomButton
                      title={titleBack}
                      color={backgroundcolorButtonBack}
                      borderColor={bordercolorButtonBack}
                      fontSize={AppStyles.fontSize.normal}
                      marginT={heightPercentageToDP(3)}
                      Width={widthPercentageToDP('45%')}
                      Height={heightPercentageToDP(6)}
                      onPress={onPressBack}
                    />
                  </View>
                  <View>
                    <CustomButton
                      title={titleYes}
                      color={backgroundcolorButtonYes}
                      borderColor={bordercolorButton}
                      fontSize={AppStyles.fontSize.normal}
                      marginT={heightPercentageToDP(3)}
                      Width={widthPercentageToDP('45%')}
                      Height={heightPercentageToDP(6)}
                      onPress={onPressYes}
                    />
                  </View>
                </View>
              </View>
            ) : (
              <CustomButton
                align={'center'}
                title={title}
                color={backgroundcolorButton}
                borderColor={bordercolorButton}
                fontSize={AppStyles.fontSize.normal}
                marginT={heightPercentageToDP(3)}
                Width={widthPercentageToDP('90%')}
                Height={heightPercentageToDP(6)}
                onPress={onPress}
              />
            )}
          </ScrollView>
        </View>
      ) : !appointFlag ? (
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: moderateScale(10),
          }}>
          <Modal
            isVisible={isModalVisible}
            style={{alignItems: 'center', alignSelf: 'center'}}>
            <View>
              <Calendar
                style={{
                  height: heightPercentageToDP('60%'),
                  marginTop: heightPercentageToDP(2),
                  marginHorizontal: widthPercentageToDP(1),
                  borderRadius: moderateScale(15),
                  width: widthPercentageToDP('90%'),
                }}
                theme={{
                  calendarBackground: '#E8EEFF',
                  selectedDayBackgroundColor: AppStyles.color.bluePrimary,
                }}
                minDate={new Date()}
                onDayPress={day => {
                  console.log(day, 'sssd');
                  setSelectedDate(day);
                  setDateObj(null);
                }}
                // onDayPress={onCalendarPress}
                markedDates={{
                  [selectedDate?.dateString]: {
                    selected: true,
                    disableTouchEvent: true,
                    selectedDotColor: 'orange',
                  },
                }}
                // markedDates={markedDates}
              />

              <View
                style={{
                  marginTop: heightPercentageToDP(-5),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  marginHorizontal: widthPercentageToDP(10),
                }}>
                <View>
                  <TouchableOpacity onPress={handleCancel}>
                    <Text
                      style={{
                        color: '#2960EC',
                        fontSize: AppStyles.fontSize.normalSmall,
                        fontFamily: AppStyles.fontTypes.semiBold,
                      }}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                </View>
                <View>
                  <TouchableOpacity onPress={handleOK}>
                    <Text
                      style={{
                        color: '#2960EC',
                        fontSize: AppStyles.fontSize.normalSmall,
                        fontFamily: AppStyles.fontTypes.semiBold,
                        marginLeft: widthPercentageToDP(7),
                      }}>
                      OK
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

          <>
            <View style={{alignItems: 'center'}}>
              <View
                style={{
                  backgroundColor: AppStyles.color.bluePrimary3,
                  paddingVertical: verticalScale(10),
                  paddingHorizontal: scale(10),
                  borderRadius: moderateScale(48 / 2),
                  width: moderateScale(48),
                  height: moderateScale(48),
                  alignItems: 'center',
                }}>
                {!forConditions ? (
                  <FontAwesome6
                    color={AppStyles.color.bluePrimary}
                    name={'arrows-rotate'}
                    size={moderateScale(20)}
                  />
                ) : (
                  <MaterialCommunityIcons
                    name={'calendar'}
                    size={moderateScale(24)}
                    color={AppStyles.color.bluePrimary}
                  />
                )}
              </View>

              <Text style={styles.followText}>
                {!forConditions
                  ? 'Reschedule Appointment'
                  : screenName
                  ? 'Follow up Appointment'
                  : 'Add Appointment'}
              </Text>
            </View>

            <View
              style={[
                styles.boxView,
                {
                  padding: 0,
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                },
              ]}>
              <View style={{width: '50%'}}>
                <Text style={styles.nameText}>
                  {info?.name
                    ? info?.name
                    : info?.patientName
                    ? info?.patientName
                    : info?.patientName}
                </Text>
              </View>
              <View
                style={{
                  justifyContent: 'flex-end',
                  alignItems: 'flex-end',
                }}>
                <Text style={styles.femaleText}>
                  {info?.age || info?.Age ? `${info?.age},` : ''}{' '}
                  {info?.genderr ? info?.genderr : info?.gender}
                </Text>

                <Text style={styles.number}>
                  {/* {info?.cellNumber || info?.contact || info?.CellNumber} */}

                  {info?.contact
                    ? `${info?.contact
                        ?.toString()
                        .substring(0, 3)}${' '}${info?.contact
                        ?.toString()
                        .substring(3, 6)}${' '}${info?.contact
                        ?.toString()
                        .substring(6, 10)}${' '}${info?.contact
                        ?.toString()
                        .substring(10, 14)}`
                    : info?.cellNumber
                    ? `${info?.cellNumber
                        ?.toString()
                        .substring(0, 3)}${' '}${info?.cellNumber
                        ?.toString()
                        .substring(3, 6)}${' '}${info?.cellNumber
                        ?.toString()
                        .substring(6, 10)}${' '}${info?.cellNumber
                        ?.toString()
                        .substring(10, 14)}`
                    : info?.CellNumber
                    ? `${info?.CellNumber?.toString().substring(
                        0,
                        3,
                      )}${' '}${info?.CellNumber?.toString().substring(
                        3,
                        6,
                      )}${' '}${info?.CellNumber?.toString().substring(
                        6,
                        10,
                      )}${' '}${info?.CellNumber?.toString().substring(10, 14)}`
                    : null}
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.calendarView} onPress={toggleModal}>
              <Text style={styles.dateTimestyle}>
                {appointData?.date
                  ? appointData?.date
                  : selectedDate?.dateString
                  ? selectedDate?.dateString
                  : sDate
                  ? moment(sDate).format('DD/MM/YYYY')
                  : 'Select Date'}
              </Text>
              <MaterialCommunityIcons
                name={'calendar-range'}
                size={moderateScale(24)}
                color={AppStyles.color.placeholder}
              />
            </TouchableOpacity>

            <TouchableOpacity
              disabled={slotsmsg ? true : false}
              onPress={timeToggleShow}
              style={styles.timeView}>
              <Text style={styles.dateTimestyle}>
                {selectedTimeSlot
                  ? selectedTimeSlot
                  : dateObj?.startTime
                  ? `${moment(dateObj?.startTime).format('hh:mm A')}-${moment(
                      eTime,
                    ).format('hh:mm A')}`
                  : 'Select Time'}
              </Text>
              {/* <Image source={require('../../../assets/images/alarm.png')} /> */}
              <MaterialIcons
                name={'access-time'}
                size={moderateScale(24)}
                color={AppStyles.color.placeholder}
              />
            </TouchableOpacity>
            {slotsmsg && !check ? (
              <View>
                <View style={[styles.boxView, styles.centerBtn]}>
                  <CustomButton
                    align={'center'}
                    color={AppStyles.color.bluePrimary}
                    borderColor={AppStyles.color.greyoutline}
                    onPress={() => {
                      setCheck(true);
                    }}
                    Width={windowWidth * 0.7}
                    fontSize={moderateScale(16)}
                    title={'Set Clinic Timings'}
                    textColor={'white'}
                  />
                </View>
                <Text
                  style={[
                    styles.timeText,
                    {
                      marginTop: moderateScale(10),
                      paddingLeft: moderateScale(15),
                      color: AppStyles.color.danger,
                    },
                  ]}>
                  {slotsmsg}{' '}
                </Text>
              </View>
            ) : null}
            {check ? (
              <SetTime
                setSlotsmsg={setSlotsmsg}
                setCheck={setCheck}
                getSlots={() => {
                  console.log(selectedDate, 'selected date');
                  getSlots({date: selectedDate?.dateString});
                }}
              />
            ) : null}
            {(timeSlots?.morning?.length > 0 && timeToggle) ||
            (timeSlots?.afternoon?.length > 0 && timeToggle) ||
            (timeSlots?.evening?.length > 0 && timeToggle) ||
            (timeSlots?.night?.length > 0 && timeToggle) ||
            (timeSlots?.lateNight.length > 0 && timeToggle) ? (
              <View style={styles.slotView}>
                {timeSlots?.lateNight?.length > 0 ? (
                  <Text
                    style={[
                      styles.afternoonText,
                      {marginBottom: verticalScale(5)},
                    ]}>
                    Late Night Slots
                  </Text>
                ) : null}
                {timeSlots?.lateNight?.length > 0 ? (
                  <FlatList
                    data={
                      timeSlots?.lateNight?.length > 0
                        ? timeSlots?.lateNight
                        : null
                    }
                    keyExtractor={item => item.id.toString()}
                    horizontal={false}
                    numColumns={3}
                    style={styles.flatlist}
                    renderItem={renderItem}
                  />
                ) : null}
                {timeSlots?.morning?.length > 0 ? (
                  <Text
                    style={[
                      styles.afternoonText,
                      {marginBottom: verticalScale(5)},
                    ]}>
                    Morning Slots
                  </Text>
                ) : null}
                {timeSlots?.morning?.length > 0 ? (
                  <FlatList
                    data={
                      timeSlots?.morning?.length > 0 ? timeSlots?.morning : null
                    }
                    keyExtractor={item => item.id.toString()}
                    horizontal={false}
                    numColumns={3}
                    style={styles.flatlist}
                    renderItem={renderItem}
                  />
                ) : null}
                {timeSlots?.afternoon?.length > 0 ? (
                  <Text
                    style={[
                      styles.afternoonText,
                      {marginBottom: verticalScale(5)},
                    ]}>
                    Afternoon Slots
                  </Text>
                ) : null}
                {timeSlots?.afternoon?.length > 0 ? (
                  <FlatList
                    data={
                      timeSlots?.afternoon?.length > 0
                        ? timeSlots?.afternoon
                        : null
                    }
                    keyExtractor={item => item.id.toString()}
                    horizontal={false}
                    numColumns={3}
                    style={styles.flatlist}
                    renderItem={renderItem}
                  />
                ) : null}
                {timeSlots?.evening?.length > 0 ? (
                  <Text
                    style={[
                      styles.afternoonText,
                      {marginBottom: verticalScale(5)},
                    ]}>
                    Evening Slots
                  </Text>
                ) : null}
                {timeSlots?.evening?.length > 0 ? (
                  <FlatList
                    data={
                      timeSlots?.evening?.length > 0 ? timeSlots?.evening : null
                    }
                    keyExtractor={item => item.id.toString()}
                    horizontal={false}
                    numColumns={3}
                    style={styles.flatlist}
                    renderItem={renderItem}
                  />
                ) : null}
                {timeSlots?.night?.length > 0 ? (
                  <Text
                    style={[
                      styles.afternoonText,
                      {marginBottom: verticalScale(5)},
                    ]}>
                    Night Slots
                  </Text>
                ) : null}
                {timeSlots?.night.length > 0 ? (
                  <FlatList
                    data={
                      timeSlots?.night?.length > 0 ? timeSlots?.night : null
                    }
                    keyExtractor={item => item.id.toString()}
                    horizontal={false}
                    numColumns={3}
                    style={styles.flatlist}
                    renderItem={renderItem}
                  />
                ) : null}
              </View>
            ) : null}
            <View style={[{marginTop: verticalScale(15)}]}>{AliScreen()}</View>

            <View
              style={{
                flexDirection: 'row',
                marginTop: moderateScale(20),
                justifyContent: 'space-between',
                marginBottom: moderateScale(20),
                alignItems: 'center',
                width: '95%',
                alignSelf: 'center',
              }}>
              <CustomButton
                Width={windowWidth * 0.44}
                fontSize={moderateScale(16)}
                title={'Cancel'}
                color={'white'}
                borderColor={AppStyles.color.greyoutline}
                onPress={onPressCancel}
              />
              <CustomButton
                align={'center'}
                color={AppStyles.color.bluePrimary}
                borderColor={AppStyles.color.greyoutline}
                onPress={() => {
                  !forConditions && !screenName
                    ? editAppointment()
                    : screenName
                    ? formatObject()
                    : submit();
                  console.log(finalFees, isOpd, 'check');
                }}
                Width={windowWidth * 0.44}
                fontSize={moderateScale(16)}
                title={'Confirm'}
                textColor={'white'}
              />
            </View>
          </>
        </ScrollView>
      ) : appointFlag ? (
        <PatientInfo />
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  followText: {
    fontFamily: AppStyles.fontTypes.bold,
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    marginTop: heightPercentageToDP(0.5),
    textAlign: 'center',
  },
  appointmentText: {
    marginTop: heightPercentageToDP(1),
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    marginHorizontal: scale(12),
    // textAlign: 'center'
  },
  bold: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  boxView: {
    flexDirection: 'row',

    borderWidth: 1,
    borderColor: '#DCDEE6',
    marginHorizontal: scale(10),
    paddingHorizontal: moderateScale(20),
    paddingVertical: heightPercentageToDP(2),
    marginTop: heightPercentageToDP(1),
    borderRadius: 5,
  },
  boxView2: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginVertical: verticalScale(10),
    marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(5),
  },
  nameText: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily: AppStyles.fontTypes.bold,
  },
  femaleText: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
  number: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.normal,
  },
  calendarView: {
    backgroundColor: AppStyles.color.inputbg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: widthPercentageToDP(3),
    marginTop: heightPercentageToDP(1),
    paddingHorizontal: AppStyles.globalPads.all,
    paddingVertical: verticalScale(7),
    borderRadius: 3,
  },
  timeView: {
    backgroundColor: AppStyles.color.inputbg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: widthPercentageToDP(3),
    marginTop: heightPercentageToDP(2),
    paddingHorizontal: AppStyles.globalPads.all,
    paddingVertical: verticalScale(7),
    borderRadius: 3,
  },
  slotView: {
    borderWidth: 1,
    marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
    borderColor: '#DCDEE6',
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(10),
  },
  afternoonText: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
    marginLeft: scale(12),
    // marginVertical: verticalScale(10)
    // marginBottom: verticalScale(10)
  },
  flatlist: {
    marginHorizontal: scale(12),
  },
  timeSlot: {
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(20),
    marginRight: scale(5),
    marginVertical: verticalScale(5),
    alignItems: 'center',
  },
  timeText: {
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.darkColor,
    fontFamily: AppStyles.fontTypes.regular,
  },
  serviceView: {
    marginHorizontal: scale(12),
    // marginTop: scale(20),
    // marginBottom: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceText: {
    marginLeft: scale(5),
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
  },

  includeView: {
    marginHorizontal: scale(12),
    marginVertical: verticalScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayStyle: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginRight: scale(10),
    paddingVertical: verticalScale(15),
    width: '11.5%',
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
    textAlign: 'center',
    borderRadius: moderateScale(7),
  },
  selectedDayStyle: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary3,
    marginRight: scale(10),
    paddingVertical: verticalScale(15),
    width: '11.5%',
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
    textAlign: 'center',
    borderRadius: moderateScale(7),
  },
  addService: {
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
    color: AppStyles.color.bluePrimary,
  },
  addServiceView: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: AppStyles.color.greyoutline,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(20),
  },
  datetimepicker: {
    backgroundColor: '#000',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  includeServiceView: {
    borderWidth: 1,
    alignItems: 'center',
    borderColor: AppStyles.color.greyoutline,
    marginBottom: verticalScale(8),
    marginRight: scale(10),
    borderRadius: 20,
    paddingVertical: verticalScale(1.5),
    paddingHorizontal: scale(10),
  },
  includeText: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  buttonView: {
    marginTop: verticalScale(25),
    marginBottom: verticalScale(10),
  },
  dateTimestyle: {
    color: '#838799',
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
  inputView: {
    backgroundColor: '#F6F7F9',
    marginHorizontal: scale(12),
    marginTop: verticalScale(10),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(10),
    paddingBottom: verticalScale(50),
  },
  input: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  procedureView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    marginTop: verticalScale(5),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(10),
  },
  patientInfo: {
    color: AppStyles.color.textColor,
    textAlign: 'center',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    marginTop: verticalScale(5),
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
  days: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(5),
    marginHorizontal: scale(10),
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
    backgroundColor: AppStyles.color.bluePrimary3,
    borderRadius: 30,
    paddingHorizontal: moderateScale(10),
    // alignItems: 'center',
    // alignSelf: 'flex-start',
    // paddingVertical: verticalScale(1.5),
    // borderRadius: 100,
    justifyContent: 'center',
    textAlignVertical: 'center',
    verticalAlign: 'middle',
    paddingBottom: moderateScale(4),
    // marginRight: scale(10),
    // paddingHorizontal: scale(10),
  },
  opdTextStyle: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  calendarButton: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    alignItems: 'center',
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
  centerBtn: {
    padding: 0,
    justifyContent: 'center',
    paddingVertical: moderateScale(20),
    alignItems: 'center',
    marginBottom: -moderateScale(15),
    marginTop: moderateScale(20),
  },
  buttonView: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});

export default BottomSheet;
