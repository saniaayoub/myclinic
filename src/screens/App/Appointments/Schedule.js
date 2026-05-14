import {useIsFocused} from '@react-navigation/native';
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
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import MonthsPicker from '../../../components/CustomPicker/months';
import {
  setAppointmentFlag,
  setFlagNoti,
  setForConditions,
  setIndex,
  setLoader,
} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import BottomSheet from './AppointmentBT';

const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const Schedule = ({navigation}) => {
  const {clinicDetails, index, role, appointFlag, flagNoti} = useSelector(
    state => state.auth,
  );
  const dispatch = useDispatch();
  const api = useApi();
  const focused = useIsFocused();
  const refRBSheet = useRef();
  const refRBSheet3 = useRef();
  const doctorRBref = useRef();
  const initialDate = new Date();
  initialDate.setHours(12);

  const [day, setDay] = useState('');
  const [markedd, setMarked] = useState();
  const [appointments, setAppointments] = useState();
  const [addFeeTypes, setAddFeeTypes] = useState();
  const [notiData, setNotiData] = useState({});
  const [data, setData] = useState();
  const [currentDoctor, setCurrentDoctor] = useState(
    clinicDetails[0]?.doctorName,
  );
  const [selectedMonth, setSelectedMonth] = useState(
    moment(new Date()).format('DD MMMM'),
  );

  useEffect(() => {
    if (focused) {
      getAppointments();
      refRBSheet?.current?.close();
      dispatch(setFlagNoti(null));
    }
  }, [focused]);

  useEffect(() => {
    getAppointments();
  }, [index]);

  useEffect(() => {
    updateDayOfWeek();
    getAddFees();
  }, []);

  useEffect(() => {
    responseRB();
  }, [flagNoti]);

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
      console.log('openinng 2');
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
    // console.log(response[0]?.appointmentDetail, 'ccherh');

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
        setAddFeeTypes(res?.data?.body);
      })
      .catch(err => {
        console.log(err, 'errr');
      });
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
    return (
      <View style={{flex: 1}}>
        <BottomSheet
          onPressCancel={() => {
            dispatch(setAppointmentFlag(null));
            dispatch(setForConditions(null));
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
          // onStateChange={updateState}
          onCalendarPress={handleDayPress}
          fee={
            additionalData?.appointmentDetail
              ? additionalData?.appointmentDetail
              : additionalData?.appointmentDetail
              ? additionalData?.appointmentDetail
              : null
          }
          addFee={addFeeTypes ? addFeeTypes : null}
          refRBSheet={refRBSheet3}
        />

        {/* {AliScreen()} */}
      </View>
    );
  };

  const formatTimeResponseAgenda = response => {
    const isDateYesterdayOrOlder = date => {
      const yesterday = moment();
      yesterday.subtract(12, 'hours');
      return moment(date).isBefore(yesterday, 'millisecond');
    };

    return response?.map((item, index) => {
      // console.log(item?.appointmentDate, 'item date');
      const timeFrom = moment(new Date(item?.appointmentStartDateTime)).format(
        'hh:mm a',
      );
      const timeTo = moment(new Date(item?.appointmentEndDateTime)).format(
        'hh:mm a',
      );
      const Head = item?.patient?.patientName;
      const datee = moment(item?.appointmentStartDateTime).format('YYYY-MM-DD');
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
  };

  const getAppointments = () => {
    dispatch(setLoader(true));
    api
      .getAppointments({
        startDateTime: '2024-01-01T00:00:00.000Z',
        endDateTime: '2028-12-31T23:59:59.999Z',
      })
      .then(res => {
        console.log(res.data, 'appointments');
        const final = formatTimeResponse(res?.data?.body);
        setAppointments(final);
        const check = formatTimeResponseAgenda(res?.data?.body);
        // console.log(check, 'check app ara');
        setMarked(check);
      })
      .catch(error => {
        api.sessionTimeOut(error);
        console.log(error.response.data);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const onMonthPress = month => {
    setSelectedMonth(month);
    setShowMonth(false);
  };

  const itemm = markedd?.reduce((acc, event) => {
    const date = event?.date;
    // console.log(event, date, 's');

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
      additionalData: event?.additionalData,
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
            marginTop: moderateScale(30),
          },
        ]}>
        <TouchableOpacity
          disabled={item.isDeleted}
          onPress={() => {
            setData(item);
            dispatch(setAppointmentFlag(true));
            refRBSheet3.current.open();
          }}
          style={[
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: moderateScale(10),
              borderRadius: moderateScale(8),
            },
          ]}>
          <Text style={[styles.textSmall, {color: AppStyles.color.white}]}>
            {item.title}
          </Text>
          <Text
            style={[
              styles.textSmall,
              {color: AppStyles.color.white, paddingLeft: moderateScale(15)},
            ]}>
            {`${item.startTime}`}
          </Text>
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
          onPress={() => navigation.goBack()}
          style={[
            styless.fab1,
            {borderWidth: 1, borderColor: AppStyles.color.bluePrimary},
          ]}>
          <MaterialCommunityIcons
            name={'calendar-text-outline'}
            size={moderateScale(18)}
            color={AppStyles.color.bluePrimary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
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

        {appointments ? (
          <Agenda
            items={itemm}
            renderItem={renderItem}
            renderEmptyData={() => {
              return (
                <View style={styless.length}>
                  <Text>No appointment is scheduled today</Text>
                </View>
              );
            }}
            style={{height: moderateScale(700, 0.1)}}
            showClosingKnob={true}
            pastScrollRange={12}
            futureScrollRange={12}
            refreshControl={null}
            refreshing={false}
            dayLoading={false}
            // contentContainerStyle={{height: moderateScale(windowHeight - 200)}}
            theme={{
              agendaKnobColor: AppStyles.color.bluePrimary,
              // calendarBackground: '#000',
              dayTextColor: '#000',
              // textDisabledColor: '#444',
              selectedDayTextColor: AppStyles.color.textColor,
              monthTextColor: AppStyles.color.textColor,
              selectedDotColor: AppStyles.color.bluePrimary3,
              selectedDayBackgroundColor: AppStyles.color.bluePrimary3,
              arrowColor: '#FDBC2C',
              todayTextColor: AppStyles.color.textColor,
            }}
            // markedDates={markedDates}
            onDateChanged={date => {
              setSelectedDate(date.dateString);
            }}
          />
        ) : null}

        {/* {appointments && gamechanger !== 'agenda' ? (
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
              // renderHeader={() => {
              //   if (!day) {
              //     return <View style={{flexDirection: 'row'}}></View>;
              //   } else null;
              // }}
              onPressEvent={event => {
                dispatch(setAppointmentFlag(true));
                setData(event);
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
        ) : null} */}

        <RBSheeet
          refRBSheet={refRBSheet3}
          ref={refRBSheet3}
          height={moderateScale(570)}>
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
    </Layout>
  );
};
export default Schedule;

const styless = StyleSheet.create({
  length: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendar: {
    height: windowHeight / 1.1,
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
