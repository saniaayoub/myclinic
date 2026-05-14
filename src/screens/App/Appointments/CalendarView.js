import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Calendar} from 'react-native-big-calendar';
import {Agenda} from 'react-native-calendars';
import {FAB} from 'react-native-paper';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import {validation} from '../../../api/customtest';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import FabIcon from '../../../components/CustomFab';
import MonthsPicker from '../../../components/CustomPicker/months';
import {
  setAppointData,
  setAppointmentFlag,
  setFlagNoti,
  setForConditions,
  setIndex,
  setLoader,
} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import BottomSheet from './AppointmentBT';
import {convertDuration, groupAndCountServices} from '../../../utils/functions';

const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const UpComingAppointments = ({navigation}) => {
  const {clinicDetails, appointData, index, role, appointFlag, flagNoti} =
    useSelector(state => state.auth);
  const dispatch = useDispatch();
  const api = useApi();
  const focused = useIsFocused();
  const refRBSheet = useRef();
  const refRBSheet3 = useRef();
  const doctorRBref = useRef();
  // const initialDate = new Date();
  // initialDate.setHours(12);

  const [day, setDay] = useState('');
  const [zoomState, setZoomState] = useState('');
  const [mag, setMag] = useState(1);
  const [gamechanger, setGameChanger] = useState('day');
  const [Patients, setPatients] = useState(null);
  const [markedd, setMarked] = useState();
  const [appointments, setAppointments] = useState([]);
  const [newFeeTypess, setNewFeeeTypes] = useState();
  const [addFeeTypes, setAddFeeTypes] = useState();
  const [notiData, setNotiData] = useState({});
  const [data, setData] = useState({});
  const isFocus = useIsFocused();
  const [currentDoctor, setCurrentDoctor] = useState(
    clinicDetails[0]?.doctorName,
  );
  const [selectedMonth, setSelectedMonth] = useState(
    moment(new Date()).format('DD MMMM'),
  );

  useEffect(() => {
    if (focused) {
      getAppointments(false);
      refRBSheet?.current?.close();
      dispatch(setFlagNoti(null));
    }
  }, [focused]);

  useEffect(() => {
    if (focused) {
      if (appointData) {
        refRBSheet3?.current?.open();

        // setTimeout(() => {
        // }, 200);
      }
    }
  }, [focused]);

  useEffect(() => {
    getAppointments(true);
  }, [index]);

  useEffect(() => {
    updateDayOfWeek();
    getAddFees();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      flagNoti && responseRB();
      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [flagNoti]),
  );

  // useFocusEffect(
  //   React.useCallback(() => {
  //     responseRB();
  //     return () => {
  //       // Do something when the screen is unfocused
  //       // Useful for cleanup functions
  //     };
  //   }, [flagNoti]),
  // );

  const responseRB = () => {
    if (flagNoti === 'Success') {
      onSuccess('Appointment is successfully added.');
    }

    if (flagNoti === 'Error') {
      onError('Error Occured  while adding appointment. Please try again.');
    }

    if (flagNoti === 'Edit Success') {
      onSuccess('Appointment is successfully Rescheduled.', getAppointments);
      // getAppointments();
    }

    if (flagNoti === 'Edit Error') {
      onError(
        'Error Occured  while rescheduling appointment. Please try again.',
      );
    }

    if (flagNoti?.text === 'Edit Error') {
      onError(flagNoti?.msg);
    }
    if (flagNoti === 'Delete Success') {
      onSuccess('Appointment is successfully Deleted.');
    }

    if (flagNoti === 'Delete Error') {
      onError('Error Occured  while deleting appointment. Please try again.');
    }

    if (flagNoti === 'Move To Queue Success') {
      onSuccess('Patient has been successfully moved to Queue.');
    }

    if (flagNoti === 'Move To Queue Error') {
      onError(
        'Error Occured  while moving appointment to Queue. Please try again.',
      );
    }
    if (flagNoti === 'Sms-Reminder Success') {
      onSuccess('Reminder SMS has been successfully sent to Patient.');
    }

    if (flagNoti === 'Sms-Reminder Error') {
      onError('Error Occured  while sending SMS to Patient. Please try again.');
    }
  };

  const onSuccess = (msg, func) => {
    refRBSheet3.current.close();
    setNotiData({
      title: 'Success',
      text: msg,
      icon: 'check-bold',
      buttonText: 'Okay',
    });
    setTimeout(() => {
      console.log('here opening');
      refRBSheet.current.open();
    }, 500);
    dispatch(setFlagNoti(null));
    func ? func() : null;
  };

  const onError = msg => {
    refRBSheet3.current.close();
    setNotiData({
      title: 'Error',
      text: msg,
      icon: 'exclamation-thick',
      buttonText: 'Okay',
    });
    setTimeout(() => {
      refRBSheet.current.open();
    }, 500);
    dispatch(setFlagNoti(null));
  };

  const getData = i => {
    dispatch(setIndex(i));
  };

  function formatTimeResponse(response) {
    // console.log(response);
    function isDateYesterdayOrOlder(date) {
      const yesterday = moment();
      yesterday.subtract(12, 'hours');

      return moment(date).isBefore(yesterday, 'millisecond');
    }
    return response?.map((item, index) => {
      const timeFrom = new Date(item.appointmentStartDateTime);
      const timeTo = new Date(item.appointmentEndDateTime);
      const Head = item?.patient?.patientName;
      const datee = moment(item?.appointmentDate).format('YYYY-MM-DD');
      const deleted = item?.isDeleted;
      const modDate = item?.modTimestamp;
      const appointmentDetail = item?.appointmentDetail;
      const patient = item?.patient;
      const additionalDataUse = item;
      const yesterdayOrToday = isDateYesterdayOrOlder(
        new Date(item?.appointmentStartDateTime),
      );

      return {
        id: index + 1,
        start: timeFrom,
        end: timeTo,
        title: Head,
        date: datee,
        delete: deleted,
        modTimestamp: modDate,
        appointDetail: appointmentDetail,
        patientDetails: patient,
        additionalData: additionalDataUse,
        yesOrTo: yesterdayOrToday,
      };
    });
  }

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            setAddFeeTypes(res?.data?.body);
          },
        });
      })
      .catch(err => {
        console.log(err, 'errr');
      });
  };

  const updateState = (newCount, newFeeTypes) => {
    setNewFeeeTypes(newFeeTypes);
  };

  const Notification = () => {
    return (
      <View>
        <View style={styles.notiView}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={notiData?.icon}
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text
            style={[
              styles.H2,
              {
                paddingLeft: 0,
                fontSize: AppStyles.fontSize.HSmall,
                fontFamily: AppStyles.fontTypes.bold,
              },
            ]}>
            {notiData?.title}
          </Text>
          <Text style={[styles.textSmall, styles.notiText]}>
            {notiData?.text}
          </Text>
        </View>

        <View style={styles.buttonView}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            textColor={AppStyles.color.bluePrimary}
            align={'center'}
            color={AppStyles.color.white}
            onPress={onPress}
            title={'Back'}
            fontSize={AppStyles.fontSize.normalSmall}
          />

          <CustomButton
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={notiData?.buttonText}
            onPress={onPress}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </View>
    );
  };

  const Followup = ({data}) => {
    const [selectedDate, setSelectedDate] = useState('');

    const handleDayPress = day => {
      setSelectedDate(day.dateString);
    };
    const {additionalData} = data;

    let array = groupAndCountServices(additionalData?.appointmentDetail);

    return (
      <View style={{flex: 1}}>
        <BottomSheet
          onPressCancel={() => {
            dispatch(setAppointmentFlag(null));
            dispatch(setForConditions(null));
            dispatch(setAppointData(null));
            refRBSheet3.current.close();
          }}
          onsuccess={val => console.log(val)}
          markedDates={{
            [selectedDate]: {
              selected: true,
              disableTouchEvent: true,
              selectedDotColor: 'orange',
            },
          }}
          controll={true}
          info={data?.patientDetails ? data?.patientDetails : data?.patient}
          additionalData={data?.additionalData ? data?.additionalData : data}
          onStateChange={updateState}
          onCalendarPress={handleDayPress}
          fee={array?.length ? array : null}
          sTime={appointData?.dateObj?.startTime}
          eTime={appointData?.dateObj?.endTime}
          sDate={appointData?.dateObj?.startTime}
          addFee={addFeeTypes ? addFeeTypes : null}
          refRBSheet={refRBSheet3}
        />

        {/* {AliScreen()} */}
      </View>
    );
  };

  function formatTimeResponseAgenda(response) {
    function isDateYesterdayOrOlder(date) {
      const yesterday = moment();
      yesterday.subtract(12, 'hours');

      return moment(date).isBefore(yesterday, 'millisecond');
    }

    return response?.map((item, index) => {
      const timeFrom = moment(new Date(item.appointmentStartDateTime)).format(
        'hh:mm a',
      );
      const timeTo = moment(new Date(item.appointmentEndDateTime)).format(
        'hh:mm a',
      );
      const Head = item?.patient?.patientName;
      const datee = moment(item?.appointmentDate).format('YYYY-MM-DD');
      const deleted = item?.isDeleted;
      const modTime = item?.modTimestamp;
      const appointmentDetail = item?.appointmentDetail;
      const patient = item?.patient;
      const STime = new Date(item?.appointmentStartDateTime);
      const yesterdayOrToday = isDateYesterdayOrOlder(
        new Date(item?.appointmentStartDateTime),
      );
      const additional = item;

      return {
        // id: index + 1,
        title: Head,
        date: datee,
        startTime: timeFrom,
        endTime: timeTo,
        delete: deleted,
        modTimestamp: modTime,
        appointDetail: appointmentDetail,
        patientDetails: patient,
        stTime: STime,
        yesOrTo: yesterdayOrToday,
        additionalData: additional,
      };
    });
  }

  const getAppointments = load => {
    load && dispatch(setLoader(true));
    api
      .getAppointments({
        startDateTime: '2024-01-01T00:00:00.000Z',
        endDateTime: '2028-12-31T23:59:59.999Z',
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            setPatients(res.data.body.patientAppointments);
            const final = formatTimeResponse(res?.data?.body);
            setAppointments(final);
            const check = formatTimeResponseAgenda(
              res?.data?.body?.appointments,
            );
            setMarked(check);
          },
          onResCode401: () => {
            api?.sessionTimeOut(res?.data);
          },
        });
      })
      .catch(error => {
        api.sessionTimeOut(error);
        console.log(error?.response?.data);
      })
      .finally(() => {
        load && dispatch(setLoader(false));
      });
  };

  const markedDates = markedd?.reduce((acc, event) => {
    const date = event?.date;

    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push({marked: true, dotColor: AppStyles?.color.bluetertiary});

    return acc;
  }, {});

  const zoom = () => {
    setZoomState('plus');
    var a = mag;

    if (gamechanger === 'day') {
    } else if (gamechanger === 'week') {
      setGameChanger('3days');
    } else if (gamechanger === '3days') {
      setGameChanger('day');
    }
  };
  const onMonthPress = month => {
    setSelectedMonth(month);
    setShowMonth(false);
  };

  const minus = () => {
    setZoomState('minus');
    if (gamechanger === 'day') {
      setGameChanger('3days');
    } else if (gamechanger === '3days') {
      setGameChanger('week');
    } else if (gamechanger === 'week') {
      // setGameChanger('day');
    }
  };

  const item = markedd?.reduce((acc, event) => {
    const date = event?.date;

    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push({
      title: event?.title,
      startTime: event?.startTime,
      endTime: event?.endTime,
      isDeleted: event?.delete,
      modTimestamp: event?.modDate,
      patient: event?.patientDetails,
      appointmentDetail: event?.appointDetail,
      appointmentStartDateTime: event?.stTime,
    });
    return acc;
  }, {});

  const DoctorRBSheet = ({dRBref, setCurrentDoctor}) => {
    return (
      <RBSheet
        ref={dRBref}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown={true}
        animationType="fade"
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: moderateScale(20),
            borderTopRightRadius: moderateScale(20),
            height: moderateScale(260),
          },
        }}>
        <ScrollView>
          <View>
            <View
              style={[
                {
                  backgroundColor: AppStyles.color.white,
                  alignItems: 'center',
                  width: '100%',
                  alignSelf: 'baseline',
                },
              ]}>
              <View
                style={{
                  alignItems: 'center',
                  borderRadius: moderateScale(48) / 2,
                  backgroundColor: AppStyles.color.bluePrimary3,
                  minWidth: moderateScale(48),
                  minHeight: moderateScale(48),
                  justifyContent: 'center',
                  marginVertical: moderateScale(8),
                }}>
                <FontAwesome6
                  name={'user-doctor'}
                  size={moderateScale(20)}
                  color={AppStyles.color.bluePrimary}
                />
              </View>
              <Text
                style={[
                  styles.H2,
                  {
                    paddingLeft: 0,
                    fontSize: AppStyles.fontSize.HSmall,
                    fontFamily: AppStyles.fontTypes.bold,
                  },
                ]}>
                {'Select Doctor'}
              </Text>

              {clinicDetails?.map((e, i) => {
                return (
                  <Text
                    onPress={() => {
                      setCurrentDoctor(e?.doctorName);
                      getData(i);
                      dRBref.current.close();
                    }}
                    style={[styles.textSmall, styles.gender]}>
                    Dr. {e?.doctorName}
                  </Text>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </RBSheet>
    );
  };

  const renderItem = item => {
    return (
      <View
        style={[
          styless.itemContainer,
          {
            backgroundColor: item?.isDeleted
              ? AppStyles.color.danger
              : !item?.additionalData?.active && !item?.isDeleted
              ? AppStyles.color.bluePrimary
              : item?.additionalData?.active &&
                !item?.isDeleted &&
                item?.yesOrTo
              ? AppStyles?.color.danger
              : item?.modTimestamp &&
                !item?.isDeleted &&
                item?.additionalData?.active
              ? AppStyles.color.purpleAppointment
              : AppStyles.color.blueAppointment,
          },
        ]}>
        <TouchableOpacity
          disabled={item?.isDeleted}
          onPress={() => {
            const inputString = data?.age;
            const numbers = inputString?.match(/\d+/g); // Regular expression to match digits

            let dateObj = convertDuration(data?.age);

            setData({...item, age: `${numbers} ${dateObj}`});
            dispatch(setAppointmentFlag(true));

            refRBSheet3.current.open();
          }}
          style={styless.textt}>
          <Text
            style={[
              styles.textSmall,
              {paddingLeft: 0, color: AppStyles.color.white},
            ]}>
            {item?.title}
          </Text>
          <Text
            style={[
              styles.textSmall,
              {color: AppStyles.color.white},
            ]}>{`${item?.startTime}`}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const updateDayOfWeek = () => {
    const dayOfWeek = days[new Date().getDay()];
    setDay(dayOfWeek);
  };

  const onPress = () => {
    dispatch(setFlagNoti(null));
    getAppointments();
    refRBSheet.current.close();
  };

  return (
    <Layout style={{flex: 1}}>
      <View style={styless.top}>
        <MonthsPicker
          textStyle={[styles.extra, styless.picker]}
          style={{justifyContent: 'space-between'}}
          selectedData={selectedMonth}
          fullstring={true}
          day={day}
          disabled={day !== null || day !== ''}
          setSelectedMonth={setSelectedMonth}
        />
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Schedule');
          }}
          style={[
            styless.fab1,
            {borderWidth: 1, borderColor: AppStyles.color.greyoutline},
          ]}>
          <MaterialCommunityIcons
            name={'calendar-text-outline'}
            size={moderateScale(18)}
            color={AppStyles.color.darkColor}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{paddingBottom: moderateScale(20)}}
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}>
        {role === 'PA' ? (
          <TouchableOpacity
            onPress={() => {
              doctorRBref.current.open();
            }}
            style={[{flexDirection: 'row', marginVertical: moderateScale(10)}]}>
            <Text style={[styles.t1]}>
              Dr. {currentDoctor}
              {'    '}
            </Text>
            <View style={[{justifyContent: 'center'}]}>
              <Entypo
                name={'chevron-thin-down'}
                size={moderateScale(15)}
                color={AppStyles.color.textColor}
              />
            </View>
          </TouchableOpacity>
        ) : null}
        {<Text></Text>}
        {appointments?.length && gamechanger === 'agenda' ? (
          <Agenda
            items={item}
            selected={'2024-02-15'}
            renderItem={renderItem}
            renderEmptyData={() => {
              return (
                <View style={styless.length}>
                  <Text>{appointments?.length}</Text>
                </View>
              );
            }}
            theme={{
              agendaTodayColor: 'red',
              agendaDayNumColor: 'black',
              agendaDayTextColor: 'black',
            }}
            markedDates={markedDates}
            onDateChanged={date => {
              setSelectedDate(date.dateString);
            }}
          />
        ) : null}

        {gamechanger !== 'agenda' ? (
          <View style={styless.calendar}>
            <Calendar
              events={appointments}
              calendarCellStyle={event => [{height: moderateScale(280)}]}
              showAllDayEventCell
              headerContainerStyle={[{height: moderateScale(50)}]}
              hourStyle={[styles.textSmall]}
              calendarCellTextStyle={[styles.textSmall]}
              ampm={true}
              showAdjacentMonths
              showTime={false}
              mode={gamechanger}
              onPressDateHeader={res => {
                console.log('prezss', res);
              }}
              // swipeEnabled={true}
              onPressEvent={event => {
                dispatch(setAppointmentFlag(true));

                const inputString = event?.patientDetails?.age;
                const numbers = inputString?.match(/\d+/g); // Regular expression to match digits
                console.log(event?.patientDetails, 'deta');
                let dateObj = convertDuration(event?.patientDetails?.age);

                setData({
                  ...event,
                  patientDetails: {
                    ...event?.patientDetails,
                    age: numbers ? `${numbers?.toString()} ${dateObj}` : '',
                  },
                });

                refRBSheet3.current.open();
              }}
              eventCellStyle={event => [
                {
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: moderateScale(10),
                  backgroundColor: event?.delete
                    ? AppStyles.color.danger
                    : !event?.additionalData?.active && !event?.delete
                    ? AppStyles.color.bluePrimary
                    : event?.additionalData?.active &&
                      !event?.delete &&
                      event?.yesOrTo
                    ? AppStyles?.color.danger
                    : event?.modTimestamp &&
                      !event?.delete &&
                      event?.additionalData?.active
                    ? AppStyles.color.purpleAppointment
                    : AppStyles.color.blueAppointment,
                },
              ]}
              height={moderateScale(600)}
            />
          </View>
        ) : null}

        <RBSheeet
          refRBSheet={refRBSheet3}
          ref={refRBSheet3}
          height={moderateScale(550)}>
          <Followup data={data} />
        </RBSheeet>

        <RBSheeet
          refRBSheet={refRBSheet}
          height={
            notiData?.title === 'Delete Patient'
              ? moderateScale(330)
              : moderateScale(260)
          }>
          <Notification />
        </RBSheeet>

        <DoctorRBSheet
          dRBref={doctorRBref}
          setCurrentDoctor={setCurrentDoctor}
        />
      </ScrollView>
      <View style={[{marginBottom: moderateScale(0)}]}>
        <FAB
          size={Dimensions?.get('screen').width > 600 ? 'large' : 'medium'}
          style={styles.fab}
          icon="calendar"
          color={AppStyles.color.white}
          onPress={() => {
            navigation.navigate('addAppointments');
          }}
        />
      </View>

      <View style={styless.fabView}>
        <FabIcon
          type={'minus'}
          onPress={minus}
          style={styless.fab1}
          zoomState={zoomState}
          disabled={gamechanger === 'week'}
        />
        <FabIcon
          onPress={zoom}
          type={'plus'}
          style={styless.fab1}
          zoomState={zoomState}
          disabled={gamechanger === 'day'}
        />
      </View>
    </Layout>
  );
};
export default UpComingAppointments;

const styless = StyleSheet.create({
  length: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendar: {
    height: moderateScale(windowHeight),
    paddingBottom: moderateScale(25),
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '95%',
    alignItems: 'center',
    marginVertical: moderateScale(20),
  },
  picker: {
    color: AppStyles.color.textColor,
    marginHorizontal: moderateScale(20),
  },
  itemContainer: {
    backgroundColor: AppStyles.color.blueAppointment,
    margin: moderateScale(5),
    borderRadius: moderateScale(15),
    justifyContent: 'center',
  },
  fab1: {
    borderRadius: moderateScale(40 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    height: moderateScale(40),
    width: moderateScale(40),
    justifyContent: 'center',
  },
  fab: {
    backgroundColor: AppStyles.color.bluePrimary,
    borderRadius: moderateScale(70),
    height: moderateScale(40),

    justifyContent: 'center',
  },
  fabView: {
    width: moderateScale(86),
    height: moderateScale(48),
    position: 'absolute',
    bottom: moderateScale(40),
    backgroundColor: AppStyles.color.white,
    borderRadius: moderateScale(25),
    justifyContent: 'center',
    alignItems: 'center',
    // height: verticalScale(25),
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,

    flexDirection: 'row',
    marginLeft: moderateScale(45),
  },
  textt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(7),
  },
});
