import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Linking,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Swiper from 'react-native-deck-swiper';
import {useSharedValue} from 'react-native-reanimated';
import {moderateScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import {validation} from '../../../api/customtest';
import RBSheeet from '../../../components/BottomSheet';
import Card from '../../../components/Card';
import CurrentPatient from '../../../components/CurrentPatient';
import Header from '../../../components/Header';
import Message from '../../../components/Messages';
import {PopUp} from '../../../components/Popup';
import SwitchComp from '../../../components/Switch';
import WelcomeText from '../../../components/WelcomeText';
import {data} from '../../../components/data';
import useAllData from '../../../hooks/useAllData';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import useGetClinicDashboard from '../../../hooks/useGetClinicDashboard';
import {
  setAppointData,
  setAppointmentFlag,
  setClinic,
  setFlagNoti,
  setForConditions,
  setLoader,
  setSession,
} from '../../../redux/actions';
import {windowHeight} from '../../../utils/Dimensions';
import {
  handleMessaging,
  handleMultiMessaging,
  makeMsg,
  openWhatsApp,
  sendSMS,
  shareToWhatsApp,
} from '../../../utils/functions';
import ReScheduleComponent from './reschedule';
import {SMS_TYPES_ENUM} from '../../../utils/constants';

const HomeScreen1 = ({navigation}) => {
  const dispatch = useDispatch();
  const allData = useAllData();
  const [cardIndex, setCardIndex] = useState(0);
  const {
    userName,
    flagNoti,
    clinicDetails,
    index,
    settingsData,
    rescheduleSuccesFlag,
    session,
    dashboardData,
    appointData,
  } = useSelector(state => state.auth);

  const api = useApi();
  const refRBSheet = useRef();
  const refRBSheet3 = useRef();
  const isFocused = useIsFocused();
  const doctorClinic = useDoctorClinic('current');
  const clinicDashboard = useGetClinicDashboard(session);
  const animatedValue = useSharedValue(0);
  const MAX = 3;

  const [paid, setPaid] = useState(null);
  const [unpaid, setUnPaid] = useState(null);
  const [type, setType] = useState(null);
  const [appointmentsData, setAppointmentsData] = useState([]);
  const [reschedule, setReschedule] = useState(false);
  const [patientId, setPatientId] = useState();
  const [newData, setNewData] = useState([...data, ...data]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showSmsButtons, setShowSmsButtons] = useState(false);

  // useEffect(() => {
  //   console.log(reschedule, 'final');
  // }, [reschedule]);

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
      // console.log('run 6');
      onSuccess('Appointment is successfully Rescheduled.');
      getAppointments();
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

  const onSuccess = (msg, func) => {
    refRBSheet3?.current?.close();
    setType('success');
    setTimeout(() => {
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

  useEffect(() => {
    if (isFirstLoad) {
      getpaidSubs();
      getUnpaidSubs();
      getAppointments(true);
      doctorClinic.session.fetch(true);
      setIsFirstLoad(false);
      dispatch(setAppointData(null));
    }
  }, [isFirstLoad]);

  useFocusEffect(
    React.useCallback(() => {
      if (appointData && !reschedule) {
        setPatientId(patientId);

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

  useEffect(() => {
    if (isFocused && !isFirstLoad) {
      clinicDetails[0]?.isAppointment && doctorClinic.session.fetch(false);
      getAppointments(false);
    }
  }, [isFocused]);

  useEffect(() => {
    if (doctorClinic?.session?.sessionSuccess) {
      setTimeout(() => {
        setType('sessionSuccess');
        refRBSheet?.current.open();
      }, 200);
    }
  }, [doctorClinic?.session?.sessionSuccess]);

  useEffect(() => {
    clinicDetails[0]?.isAppointment && getAppointments(false);
  }, [clinicDetails[0]?.isAppointment]);

  const getAppointments = load => {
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

    const dateObject = {
      startDateTime: startDate,
      endDateTime: endDate,
    };

    if (clinicDetails[0]?.isAppointment) {
      load ? dispatch(setLoader(true)) : null;
      api
        ?.getAppointments(dateObject)
        .then(res => {
          setAppointmentsData(res?.data?.body);
        })
        .catch(err => {
          console.log(err, 'err appointments');
        })
        .finally(() => {
          load && dispatch(setLoader(false));
        });
    } else {
      setAppointmentsData([]);
    }
  };

  const handlePhoneCall = num => {
    const phoneNumber = num;
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const endSession = () => {
    doctorClinic.session.end(() => {
      dispatch(setSession(!session));
      refRBSheet.current.close();
    });
  };

  const logOut = () => {
    api.logout();
  };

  const deleteAppointment = id => {
    refRBSheet?.current?.close();
    dispatch(setLoader(true));

    api
      .deleteAppointment({
        appointmentID: id,
      })
      .then(res => {
        console.log('res', res?.data, 'cdlet');
        validation({
          response: res?.data,
          onResCode200: () => {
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
            getAppointments();
            setPatientId(null);
          },
          onResCode404: () => {
            setType('error');
            dispatch(setFlagNoti({msg: res?.data?.headers?.msg}));
            refRBSheet?.current?.open();
          },
        });
      })
      .catch(err => {
        setType('error');
        dispatch(setFlagNoti({msg: 'Error Deleting appointment'}));
        refRBSheet?.current?.open();
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
    //  }
  };
  const moveToQueue = id => {
    refRBSheet?.current?.close();
    dispatch(setLoader(true));

    api
      .moveAppointmentToQueue({
        appointmentID: id,
      })
      .then(res => {
        // console.log(res, 'Move To Queue');
        validation({
          response: res?.data,
          onResCode200: () => {
            getAppointments();

            setTimeout(() => {
              setType('addToQueueSuccess');
              refRBSheet?.current.open();
            }, 200);
          },
          onResCode404: () => {
            console.log(res, 'err Move To Queue');
          },
        });
      })
      .catch(err => {
        console.log(err, 'catch Move To Queue');
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };
  const toggleSwitch = () => {
    if (session) {
      setType('endsession');
    } else {
      setType('isactive');
    }
    refRBSheet.current.open();
  };

  const getUnpaidSubs = () => {
    dispatch(setLoader(true));
    api
      .getUnPaidSubscription()
      .then(res => {
        console.log('res un paid', res);

        setUnPaid(res?.data?.body?.rows[0]);
      })
      .catch(err => {
        dispatch(setLoader(false));
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const getpaidSubs = p => {
    dispatch(setLoader(true));
    api
      .getPaidSubscription()
      .then(res => {
        console.log('res,pai', res);
        setPaid(res?.data?.body?.rows[0]);
      })
      .catch(err => {
        dispatch(setLoader(false));
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const TrialMsg = () => {
    return moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1 <=
      15 ? (
      <View style={styles.trialMsg}>
        <View style={styles.trialMsgIcon}>
          <Octicons
            name={'dot-fill'}
            size={moderateScale(18)}
            color={
              moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1 <= 5
                ? 'red'
                : 'green'
            }
            style={{
              marginTop: moderateScale(4),
            }}
          />
          <Text style={styles.trialMsgTxt}>
            Trial period valid till{' '}
            {moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1}{' '}
            day(s)
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Subscriptions');
          }}
          style={styles.trialMsgBtn}>
          <Text style={[styles.t1, styles.text2]}>Subscribe</Text>
          <View
            style={{
              marginTop:
                Platform.OS === 'ios' ? moderateScale(2) : moderateScale(2),
            }}>
            <Feather
              name={'chevron-right'}
              color={AppStyles.color.bluePrimary}
              size={moderateScale(20)}
            />
          </View>
        </TouchableOpacity>
      </View>
    ) : null;
  };

  const TrialMsgFormsgs = ({color, msg, btnText}) => {
    return (
      <View style={styles.trialMsg}>
        <View style={styles.trialMsgIcon}>
          <Octicons
            name={'dot-fill'}
            size={moderateScale(18)}
            color={color}
            style={{
              marginTop: moderateScale(4),
            }}
          />
          <Text style={styles.trialMsgTxt}>{msg}</Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            navigation.navigate('SmsStack');
          }}
          style={styles.trialMsgBtn}>
          <Text style={[styles.t1, styles.text2]}>{btnText}</Text>
          <View
            style={{
              marginTop:
                Platform.OS === 'ios' ? moderateScale(2) : moderateScale(2),
            }}>
            <Feather
              name={'chevron-right'}
              color={AppStyles.color.bluePrimary}
              size={moderateScale(20)}
            />
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const SmsSubscriptionMsg = () => {
    let today = new Date();
    let notSubscribed =
      clinicDetails[0]?.smsSubscriptionEnd === '0001-01-01T00:00:00';

    let expiry = new Date(clinicDetails[0]?.smsSubscriptionEnd);
    let condition = settingsData?.smsIsAuto && expiry < today;
    let remainingCount =
      clinicDetails[0].assignedNoOfSMS - clinicDetails[0].consumedNoOfSMS;
    let condition2 = settingsData?.smsIsAuto && remainingCount <= 15;
    let condition3 = !condition && remainingCount <= 5;
    let condition4 = remainingCount === 0;

    if (notSubscribed) {
      return (
        <TrialMsgFormsgs
          color={AppStyles.color.danger}
          msg={'You have not subscribed to any SMS package.'}
          btnText={'Subscribe'}
        />
      );
    } else {
      if (condition) {
        return (
          <TrialMsgFormsgs
            color={AppStyles.color.danger}
            msg={'Your SMS subscription has expired.'}
            btnText={'Renew'}
          />
        );
      } else {
        if (condition3) {
          return (
            <TrialMsgFormsgs
              color={AppStyles.color.warning}
              msg={`Your SMS subscription is about to expire in ${remainingCount} days`}
              btnText={'Renew'}
            />
          );
        }
        if (condition2 || condition4) {
          return (
            <TrialMsgFormsgs
              color={
                condition4 ? AppStyles.color.danger : AppStyles.color.warning
              }
              msg={
                condition4
                  ? 'Your current SMS bundle has been fully utilized. To keep enjoying this feature, renew your subscription.'
                  : `You have ${remainingCount} left. Renew Now.`
              }
              btnText={'Renew'}
            />
          );
        }
      }
    }
  };
  const DataCard = ({
    heading,
    currency,
    centerText,
    length,
    bottomText,
    borderColor,
    backColor,
    btmTextClr,
  }) => {
    return (
      <View
        style={[
          styles.ManageBoxes,
          {
            borderColor: borderColor,
            backgroundColor: backColor,
          },
        ]}>
        <Text style={[styles.t1, styles.text1]}>{heading}</Text>
        <Text style={[styles.t1, styles.text3]}>
          {currency}{' '}
          {length > 0 ? (
            <Text>{centerText === undefined ? '' : centerText}</Text>
          ) : null}
        </Text>

        <Text
          style={[
            styles.t1,
            {fontFamily: 'NotoSans-Regular', color: btmTextClr},
          ]}>
          {bottomText}
        </Text>
      </View>
    );
  };

  let nmber = `${
    selectedCard?.patient?.cellCountryCode?.trim() +
    selectedCard?.patient?.cellNumber
  }`;

  let msg = makeMsg(SMS_TYPES_ENUM.APPOINTMENT_REMINDER, {
    doctorTitle: clinicDetails[0]?.title,
    doctorName: clinicDetails[0]?.doctorName,
    patientTitle: selectedCard?.patient?.gender === 'Female' ? 'Ms' : 'Mr',
    patientName: selectedCard?.patient?.patientName,
    appointmentTime: moment(selectedCard?.appointmentStartDateTime).format(
      'ddd DD MMM, YYYY hh:mm a',
    ),
    smsIncludeNumber: settingsData?.smsIsIncludeDoctorNumber,
    contactNumber: nmber,
  });

  // const smsIsAppointmentReminder = () => {
  //   console.log(appointmentsData, 'jjj');

  //   const numbers = appointmentsData?.map(
  //     ({patient}) => `${patient.cellCountryCode.trim()}${patient.cellNumber}`,
  //   );
  //   const numbersString = numbers?.join(',');
  //   handleMultiMessaging(numbersString, msg);
  // };

  return !reschedule ? (
    <Layout style={{flex: 1}}>
      <Header navigation={navigation} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: moderateScale(120)}}>
        <WelcomeText
          key={1}
          tag={`${clinicDetails[0]?.title}. `}
          userName={userName}
        />
        <View style={[styles.container, {height: windowHeight - 200}]}>
          <View style={[styles.docProfileCon, styles.alerts]}>
            {paid ? <TrialMsg /> : null}
            {settingsData?.smsIsAuto && <SmsSubscriptionMsg />}

            <SwitchComp
              onValueChange={toggleSwitch}
              value={session}
              styles={styles}
              title={session ? 'Active Session' : 'Start Session'}
            />

            <View style={{alignItems: 'center'}}>
              {dashboardData?.dashboard?.length > 0 ? (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={[{flexDirection: 'row'}]}>
                  <DataCard
                    btmTextClr={AppStyles.color.purpleText}
                    borderColor={AppStyles.color.lightpurple}
                    backColor={AppStyles.color.inputbg2}
                    heading={'Cash Flow'}
                    currency={dashboardData?.currency}
                    centerText={dashboardData?.dashboard[0]?.patientPayments?.toLocaleString()}
                    length={dashboardData?.dashboard?.length}
                    bottomText={`Waived - ${dashboardData?.dashboard[0]?.waivedAmount?.toLocaleString()}`}
                  />

                  <DataCard
                    btmTextClr={AppStyles.color.danger}
                    borderColor={AppStyles.color.bluetertiary}
                    backColor={AppStyles.color.lightblue}
                    heading={'Total Patients'}
                    centerText={dashboardData?.dashboard[0]?.totalPatients}
                    length={dashboardData?.dashboard?.length}
                    bottomText={`Removed - ${
                      dashboardData?.dashboard[0]?.patientsRemoved ?? 0
                    }`}
                  />

                  <DataCard
                    btmTextClr={AppStyles.color.bluePrimary}
                    borderColor={AppStyles.color.bluePrimary2}
                    backColor={AppStyles.color.bluePrimary3}
                    heading={'New Patients'}
                    centerText={Number(
                      dashboardData?.dashboard[0]?.uniquePatients ?? 0,
                    )}
                    length={dashboardData?.dashboard?.length}
                    bottomText={`Follow-up ${Number(
                      dashboardData?.dashboard[0]?.totalPatients -
                        dashboardData?.dashboard[0]?.uniquePatients,
                    )}`}
                  />
                </ScrollView>
              ) : null}
            </View>

            {!session ? (
              <Message pad mess={'No Active Session'} />
            ) : (
              dashboardData?.dashboard && (
                <CurrentPatient
                  tokenNo={`${
                    doctorClinic?.queue?.currentPatient?.tokenNumber ??
                    dashboardData?.dashboard[0]?.patientsChecked
                  } / ${dashboardData?.dashboard[0]?.totalPatients}`}
                  currentPatient={
                    doctorClinic?.queue?.currentPatient?.patientName ?? '-'
                  }
                  nextPatient={doctorClinic?.queue?.data[0]?.patientName}
                />
              )
            )}

            <View style={styles.justifyBetween}>
              <Text style={styles.heading2}>
                Today's Appointment (
                {appointmentsData?.length ? currentIndex + 1 : 0}/
                {appointmentsData?.length})
              </Text>
              {appointmentsData?.length ? (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('TodaysAppointmnet');
                  }}>
                  <Text
                    style={{
                      borderBottomWidth: 1,
                      color: AppStyles.color.bluePrimary,
                      borderColor: AppStyles.color.bluePrimary,
                      fontSize: moderateScale(14),
                      fontFamily: AppStyles.fontTypes.regular,
                    }}>
                    View All
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
            {/* <CardsSwipeComp /> */}
            {appointmentsData?.length ? (
              <View
                style={{
                  alignItems: 'center',
                  width: '90%',
                  justifyContent: 'flex-start',
                  marginTop: -moderateScale(50),
                }}>
                <View style={[styles.manageMeneu, {height: '30%'}]}>
                  <Swiper
                    cards={appointmentsData}
                    cardIndex={cardIndex}
                    renderCard={card => {
                      return (
                        <Card
                          newData={newData}
                          setNewData={setNewData}
                          maxVisibleItems={MAX}
                          item={card}
                          index={index}
                          dataLength={newData.length}
                          animatedValue={animatedValue}
                          currentIndex={currentIndex}
                          setCurrentIndex={setCurrentIndex}
                          key={index}
                          onReschedule={() => {
                            setPatientId(card);
                            setReschedule(true);
                            dispatch(setAppointmentFlag(false));
                            dispatch(setForConditions(false));
                          }}
                          onAddToQueue={() => {
                            setSelectedCard(card);
                            console.log(card, 'abc');
                            if (!session) {
                              setType('isactive');
                            } else {
                              setType('addtoqueue');
                            }
                            refRBSheet.current.open();
                            // moveToQueue(item?.appointmentId);
                          }}
                          onCancel={() => {
                            setPatientId(card);
                            setType('cancel');
                            refRBSheet?.current?.open();
                          }}
                          onContact={() => {
                            setType('contact');
                            refRBSheet?.current?.open();
                            setSelectedCard(card);
                          }}
                        />
                      );
                    }}
                    stackSize={2}
                    onSwipedAll={() => {
                      setCardIndex(0); // Reset index for looping
                    }}
                    infinite
                    backgroundColor="transparent"
                  />
                  {/* {appointmentsData?.length ? (
                    <TouchableOpacity
                      onPress={() => smsIsAppointmentReminder()}
                      style={[
                        styles.row,
                        {
                          position: 'absolute',
                          width: '100%',
                          justifyContent: 'center',
                          top: moderateScale(240),
                        },
                      ]}>
                      <Text
                        style={[
                          styles.boldTxt,
                          {
                            textDecorationLine: 'underline',
                            color: AppStyles.color.bluePrimary,
                          },
                        ]}>
                        Send Appointment Bulk SMS
                      </Text>
                    </TouchableOpacity>
                  ) : null} */}
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>

      <RBSheeet
        refRBSheet={refRBSheet}
        onClose={() => {
          dispatch(setFlagNoti(null));
          setShowSmsButtons(false);
        }}
        height={
          type === 'endsession' && doctorClinic?.queue?.data?.length > 0
            ? moderateScale(450)
            : moderateScale(280)
        }>
        {type === 'logout'
          ? PopUp({
              refRBSheet: refRBSheet,
              title: 'Logout',
              icon: 'logout',
              description: 'Are you sure you want to Logout?',
              function: logOut,
            })
          : type === 'success'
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
          : type === 'isactive'
          ? PopUp({
              refRBSheet: refRBSheet,
              title: 'Session',
              icon: 'shield-cross-outline',
              btnText: 'Yes',
              description:
                'The session is currently inactive. Do you want to start the session?',
              function: () => {
                doctorClinic?.session?.start();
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
          : type === 'sessionSuccess'
          ? PopUp({
              refRBSheet: refRBSheet,
              title: 'Session',
              icon: 'check-outline',
              description: `Your session has started.`,
              btnText: 'Okay',
              function: () => {
                refRBSheet?.current?.close();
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
                handleMessaging(nmber, msg);
              },
              function1: () => {
                handlePhoneCall(nmber);
                refRBSheet?.current?.close();
              },
              btnText1: 'Call',
              btnText: 'SMS',
            })
          : PopUp({
              refRBSheet: refRBSheet,
              title: 'End Session',
              icon: 'power',
              description:
                doctorClinic?.queue?.data?.length > 0
                  ? `Your Current Queue shows ${doctorClinic?.queue?.data?.length} patient(s) on your Wait List\n\nKindly press the Cancel button below & move the patients from your current queue to your History Tab.\n\nWarning: Please note that continuing now to End Session will disrupt your cash flow report.\n\nDo you still wish to end this session?`
                  : 'Are you sure you want to end this session?',
              function: endSession,
            })}
      </RBSheeet>
    </Layout>
  ) : (
    <ReScheduleComponent
      refRBSheet3={refRBSheet3}
      setReschedule={setReschedule}
      getAppointmentsHome={getAppointments}
      itemData={patientId}
    />
  );
};

export default HomeScreen1;
