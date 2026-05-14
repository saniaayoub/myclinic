import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import CommonCard from '../../../components/CommonCard';
import styles from '../practise/practise-styles';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../../../api';
import {validation} from '../../../api/customtest';
import {
  AddMultiple,
  BlueAddMultiple,
  BlueCalender,
  BlueContact,
  BlueReschedule,
  Calendar,
  Contact,
  Refresh,
} from '../../../constant/imagePath';
import {
  setAppointmentFlag,
  setClinic,
  setFlagNoti,
  setForConditions,
  setLoader,
} from '../../../redux/actions';
import ReScheduleComponent from '../../App/HomeScreen1/reschedule';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {handleMessaging, makeMsg} from '../../../utils/functions';
import RBSheeet from '../../../components/BottomSheet';
import {PopUp} from '../../../components/Popup';
import {SMS_TYPES_ENUM} from '../../../utils/constants';

// Hooks
const TodayAppointmentScreen = () => {
  const dispatch = useDispatch();
  const api = useApi();
  const refRBSheet3 = useRef();
  const refRBSheet = useRef();

  const {clinicDetails, flagNoti, appointData, index, settingsData} =
    useSelector(state => state.auth);

  // State declarations
  const [quickActionSelected, setQuickActionSelected] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [appointments, setAppointmentsData] = useState([]);
  const [type, setType] = useState('');

  const [reschedule, setReschedule] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  const [item, setItem] = useState();
  const focused = useIsFocused();
  const actions = [
    {
      id: 1,
      label: 'Add to Queue',
      icon: <AddMultiple />,
      selectedIcon: <BlueAddMultiple />,
    },
    {
      id: 2,
      label: 'Contact',
      icon: <Contact />,
      selectedIcon: <BlueContact />,
    },
    {
      id: 3,
      label: 'Reschedule',
      icon: <Refresh />,
      selectedIcon: <BlueReschedule />,
    },
    {
      id: 4,
      label: 'Cancel',
      icon: <Calendar />,
      selectedIcon: <BlueCalender />,
    },
  ];

  useFocusEffect(
    React.useCallback(() => {
      flagNoti && responseRB();
      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [flagNoti]),
  );

  const responseRB = () => {
    if (flagNoti === 'Edit Success') {
      console.log('run 6');
      onSuccess('Appointment is successfully Rescheduled.');
      getAppointments();
    }
    console.log(flagNoti, 'gg');
    if (flagNoti?.text === 'Edit Error') {
      onError(flagNoti?.msg);
    }
    if (flagNoti === 'Edit Error') {
      onError(
        'Error Occured  while rescheduling appointment. Please try again.',
      );
    }
  };

  const onSuccess = (msg, func) => {
    refRBSheet3?.current?.close();
    setType('success');
    setTimeout(() => {
      console.log('opennn');
      refRBSheet?.current?.open();
    }, 500);

    func ? func() : null;
  };

  const onError = msg => {
    refRBSheet3?.current?.close();
    setType('error');
    setTimeout(() => {
      refRBSheet?.current?.open();
    }, 500);
  };

  useFocusEffect(
    React.useCallback(() => {
      console.log(appointData, reschedule, 'out');
      if (appointData && !reschedule) {
        setItem(item);
        // console.log(
        //   patientId,
        //   appointData && !reschedule,
        //   appointData,
        //   'making',
        // );

        setReschedule(true);
        dispatch(setAppointmentFlag(false));
        dispatch(setForConditions(false));
      }
      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [appointData, reschedule]),
  );

  // useEffect hooks
  useEffect(() => {
    !reschedule && getAppointments();
  }, [reschedule]);

  useEffect(() => {
    getAppointments();
  }, []);

  // Functions
  const getAppointments = () => {
    dispatch(setLoader(true));
    const today = new Date();
    const startDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      0,
      0,
      0,
    );
    const endDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      23,
      59,
      59,
    );
    console.log(startDate, endDate, 'dates');

    api
      ?.getAppointments({startDateTime: startDate, endDateTime: endDate})
      .then(res => {
        console.log(res?.data, 'appointments fetched');
        setAppointmentsData(res?.data?.body);
      })
      .catch(err => {
        console.log(err, 'error fetching appointments');
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const moveToQueue = id => {
    dispatch(setLoader(true));
    console.log({appointmentID: id}, 'move to queue payload');

    api
      .moveAppointmentToQueue({appointmentID: id})
      .then(res => {
        console.log(res, 'moved to queue');
        validation({
          response: res?.data,
          onResCode200: () => {
            console.log(res?.data, 'move to queue success');
            getAppointments();
            // dispatch(setFlagNoti('Move To Queue Success'));
          },
          onResCode404: () => {
            console.log(res, 'error moving to queue');
            // dispatch(setFlagNoti('Move To Queue Error'));
          },
        });
      })
      .catch(err => {
        console.log(err, 'move to queue catch error');
        // dispatch(setFlagNoti('Move To Queue Error'));
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const deleteAppointment = id => {
    dispatch(setLoader(true));

    api
      .deleteAppointment({appointmentID: id})
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            // dispatch(setFlagNoti('Delete Success'));
            const shouldSendSms =
              settingsData?.smsIsAuto &&
              settingsData?.smsIsCancellationOfAppointment;
            if (shouldSendSms) {
              dispatch(
                setClinic([
                  {
                    ...clinicDetails[index],
                    consumedNoOfSMS: clinicDetails[index].consumedNoOfSMS + 1,
                  },
                ]),
              );
            }
            getAppointments();
          },
          onResCode404: () => {
            // dispatch(setFlagNoti('Delete Error'));
            setType('error');
            dispatch(setFlagNoti({msg: res?.data?.headers?.msg}));
            refRBSheet?.current?.open();
          },
        });
        console.log(res.data, 'delete response');
      })
      .catch(err => {
        setType('error');
        dispatch(setFlagNoti({msg: 'Error deleting appointment'}));
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const quickSelectedActionHandler = (index, selected, item) => {
    setCurrentIndex(index);
    setQuickActionSelected(selected);
    if (selected === 1) {
      console.log(item);
      moveToQueue(item?.appointmentId);
    } else if (selected === 2) {
      console.log(item, 2);

      setType('contact');
      refRBSheet?.current?.open();
      setSelectedCard(item);
      // handlePhoneCall(item?.patient?.cellNumber);
    } else if (selected === 3) {
      setReschedule(true);
      setItem(item);
      dispatch(setAppointmentFlag(false));
      dispatch(setForConditions(false));
    } else if (selected === 4) {
      console.log(item);
      deleteAppointment(item?.appointmentId);
    }
  };

  const handlePhoneCall = num => {
    const phoneNumber = `+92${num}`;
    Linking.openURL(`tel:${phoneNumber}`);
  };

  // Return JSX
  return !reschedule && appointments?.length > 0 ? (
    <View style={classes.wrapper}>
      <ScrollView contentContainerStyle={{paddingBottom: moderateScale(50)}}>
        {appointments.map((data, index) => (
          <CommonCard style={classes.mb10} key={data.id}>
            <View style={classes.infoCard}>
              <View style={{width: '50%', marginTop: 10}}>
                <Text style={[styles.mediumBlack, classes.name]}>
                  {data?.patient?.patientName}
                </Text>
              </View>
              <View style={{width: '50%', marginTop: 10}}>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      textAlign: 'right',
                      lineHeight: moderateScale(20),
                      fontSize: moderateScale(14),
                    },
                  ]}>
                  {moment(data?.appointmentStartDateTime).format('hh:mm A')}-
                  {moment(data?.appointmentEndDateTime).format('hh:mm A')}
                </Text>
                <View style={classes.tagWrapper}>
                  <View style={classes.tag}>
                    <Text style={[styles.smallHeading, classes.tagName]}>
                      {`${
                        data?.appointmentDetail[0]?.serviceName
                      }(${data?.appointmentDetail[0]?.grossAmount?.toLocaleString()})`}
                    </Text>
                  </View>
                  {data?.appointmentDetail.length > 1 && (
                    <View style={[classes.tag, classes.rounded]}>
                      <Text style={[styles.smallHeading, classes.tagName]}>
                        +{data?.appointmentDetail.length}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
            <View style={classes.grid}>
              {actions.map(action => (
                <Pressable
                  key={action.id}
                  onPress={() =>
                    quickSelectedActionHandler(index, action.id, data)
                  }>
                  <CommonCard
                    style={[
                      classes.quickAction,
                      currentIndex === index &&
                        quickActionSelected === action.id &&
                        classes.selectedBorder,
                    ]}>
                    {currentIndex === index && quickActionSelected === action.id
                      ? action.selectedIcon
                      : action.icon}
                    <Text
                      style={[
                        styles.simpleBoldText,
                        classes.quickActionText,
                        currentIndex === index &&
                          quickActionSelected === action.id &&
                          classes.quickActionSelected,
                      ]}>
                      {action.label}
                    </Text>
                  </CommonCard>
                </Pressable>
              ))}
            </View>
          </CommonCard>
        ))}

        <RBSheeet
          refRBSheet={refRBSheet}
          onClose={() => {
            dispatch(setFlagNoti(null));
          }}
          height={moderateScale(280)}>
          {type === 'success'
            ? PopUp({
                refRBSheet: refRBSheet,
                title: 'Success',
                btnText: 'Okay',
                icon: 'check-outline',
                description: 'Appointment is successfully Rescheduled.',
                function: () => {
                  refRBSheet?.current?.close();
                },
              })
            : type === 'error'
            ? PopUp({
                refRBSheet: refRBSheet,
                title: 'Error',
                icon: 'exclamation-thick',
                btnText: 'Okay',
                description: flagNoti?.msg
                  ? flagNoti?.msg
                  : 'Error occured while rescheduling appointment',
                function: () => {
                  refRBSheet?.current?.close();
                },
              })
            : type === 'addtoqueue'
            ? PopUp({
                refRBSheet: refRBSheet,
                title: 'Add to Queue',
                icon: 'plus-box-multiple-outline',
                btnText: 'Confirm',
                description: `Are you sure you want to add ${selectedCard?.patient?.patientName} in the queue?`,
                function: () => {
                  moveToQueue(selectedCard?.appointmentId);
                },
              })
            : type === 'cancel'
            ? PopUp({
                refRBSheet: refRBSheet,
                title: 'Cancel Appointment',
                icon: 'power',
                description: 'Are you sure you want to delete appointment?',
                function: () => {
                  deleteAppointment(patientId?.appointmentId);
                },
              })
            : type === 'addToQueueSuccess'
            ? PopUp({
                refRBSheet: refRBSheet,
                title: 'Add to Queue',
                icon: 'check-outline',
                description: `${selectedCard?.patient?.patientName} has been succesfully added in the queue.`,
                btnText: 'Okay',
                function: () => {
                  refRBSheet?.current?.close();
                },
              })
            : type === 'contact'
            ? PopUp({
                refRBSheet: refRBSheet,
                title: 'Contact',
                icon: 'phone-message-outline',
                description: `Would you like to call or message ${selectedCard?.patient?.patientName}?`,
                function: () => {
                  let nmber = `${
                    selectedCard?.patient?.cellCountryCode?.trim() +
                    selectedCard?.patient?.cellNumber
                  }`;

                  let msg = makeMsg(SMS_TYPES_ENUM.APPOINTMENT_REMINDER, {
                    doctorTitle: clinicDetails[0]?.title,
                    doctorName: clinicDetails[0]?.doctorName,
                    patientTitle:
                      selectedCard?.patient?.gender === 'Female' ? 'Ms' : 'Mr',
                    patientName: selectedCard?.patient?.patientName,
                    appointmentTime: moment(
                      selectedCard?.appointmentStartDateTime,
                    ).format('ddd DD MMM, YYYY hh:mm a'),
                    smsIncludeNumber: settingsData?.smsIsIncludeDoctorNumber,
                    contactNumber: nmber,
                  });

                  handleMessaging(nmber, msg);
                },
                function1: () => {
                  let nmber = `${
                    selectedCard?.patient?.cellCountryCode?.trim() +
                    selectedCard?.patient?.cellNumber
                  }`;
                  handlePhoneCall(nmber);
                  refRBSheet?.current?.close();
                },
                btnText1: 'Call',
                btnText: 'SMS',
              })
            : null}
        </RBSheeet>
      </ScrollView>
    </View>
  ) : reschedule ? (
    <ReScheduleComponent
      refRBSheet3={refRBSheet3}
      setReschedule={setReschedule}
      getAppointmentsHome={getAppointments}
      itemData={item}
    />
  ) : (
    <Text
      style={{
        fontFamily: AppStyles.fontTypes.regular,
        textAlign: 'center',
        marginTop: 15,
        fontSize: AppStyles.fontSize.normalSmall,
      }}>
      No Appointments Today
    </Text>
  );
};

export default TodayAppointmentScreen;
const classes = StyleSheet.create({
  mb10: {
    marginBottom: moderateScale(10),
  },
  wrapper: {
    paddingVertical: moderateScale(25),
    paddingHorizontal: moderateScale(20),
    flex: 1,
    backgroundColor: AppStyles.color.white,
  },
  name: {
    fontWeight: '600',
  },
  infoCard: {
    flexDirection: 'row',
  },
  tagWrapper: {
    flexDirection: 'row',
  },

  tagName: {
    color: '#2960EC',
  },
  tag: {
    backgroundColor: '#E8EEFF',
    marginTop: moderateScale(10),
    borderRadius: moderateScale(40),
    paddingVertical: moderateScale(6),
    paddingHorizontal: moderateScale(12),
  },
  rounded: {
    borderRadius: moderateScale(40),
    marginLeft: moderateScale(6),
  },
  quickAction: {
    paddingVertical: moderateScale(16),
    paddingHorizontal: 4,
  },
  grid: {
    marginTop: moderateScale(16),
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  quickAction: {
    padding: 0,
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(4),
    height: moderateScale(60),
    fontSize: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
    width: moderateScale(71),
  },

  quickActionSelected: {
    color: AppStyles?.color?.bluePrimary,
  },
  selectedBorder: {
    borderWidth: 1,
    borderColor: AppStyles?.color?.bluePrimary,
  },
  quickActionText: {
    textAlign: 'center',
    fontSize: moderateScale(9),
    lineHeight: moderateScale(16),
  },
  boldTxt: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    paddingLeft: 0,
  },
});
