import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import CheckBox from 'react-native-check-box';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {FAB} from 'react-native-paper';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../../../../AppStyles';
import {useApi} from '../../../../../api';
import CustomButton from '../../../../../components/Button';
import {windowWidth} from '../../../../../utils/Dimensions';
import ClinicTimeBTSheet from '../../../Component/ClinicTimeBTSheet';
import ClinicTimeCalendar from '../../../Component/ClinicTimeCalendar';
import {useDispatch} from 'react-redux';
import RBSheeet from '../../../../../components/BottomSheet';

const ClinicTime = ({navigation}) => {
  const api = useApi();
  const refRBSheet = useRef();
  const colorScheme = useColorScheme();
  const dispatch = useDispatch();

  const [updateView, setUpdateView] = useState(false);
  const [selectedDays, setSelectedDays] = useState([]);
  const [clincSlots, setClinicSlots] = useState([]);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [startTime, setStartTime] = useState('Set Time');
  const [showCloseTimePicker, setShowCloseTimePicker] = useState(false);
  const [closeTime, setCloseTime] = useState('Set Time');
  const [daysFlag, setdaysFlag] = useState(false);
  const [unFormattedCloseTime, setUnFormattedCloseTime] = useState();
  const [isChecked, setIsChecked] = useState(false);
  const [unFormattedStartTime, setUnformattedStartTime] = useState();
  const [editId, setEditId] = useState(null);
  const [editStartFlag, setEditStartFlag] = useState(false);
  const [editCloseFlag, setEditCloseFlag] = useState(false);
  const [editDay, setEditDay] = useState(null);

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const daysMapping = {
    1: 'Sun',
    2: 'Mon',
    3: 'Tue',
    4: 'Wed',
    5: 'Thu',
    6: 'Fri',
    7: 'Sat',
  };

  const fullDaysMapping = {
    1: 'Sunday',
    2: 'Monday',
    3: 'Tuesday',
    4: 'Wednesday',
    5: 'Thursday',
    6: 'Friday',
    7: 'Saturday',
  };

  useEffect(() => {
    getClinicTimes();
  }, []);

  const selectDay = id => {
    setSelectedDays(
      selectedDays.includes(id)
        ? selectedDays.filter(day => day !== id)
        : [...selectedDays, id],
    );
  };

  const getClinicTimes = () => {
    api
      .getClinicTime({})
      .then(res => {
        console.log(res?.data, 'ress Times');
        console.log(res?.data?.body[0]?.doctorTimes);
        const slots = [];
        setClinicSlots(res?.data?.body[0]?.doctorTimes);
      })
      .catch(err => {
        console.log(err, 'Errorr');
      });
  };

  const editClinicTimes = () => {
    api
      .editClinicTime({
        clinicTimeID: editId,
        // timeFrom: moment(unFormattedStartTime).format('HH:mm:ss'),
        // timeTo: moment(unFormattedCloseTime).format('HH:mm:ss'),
        timeFrom: moment.utc(unFormattedStartTime).format('HH:mm:ss'),
        timeTo: moment.utc(unFormattedCloseTime).format('HH:mm:ss'),
        updateAll: isChecked,
      })
      .then(res => {
        console.log(res?.data, 'Ress edit');
        setEditId(null);
        getClinicTimes();
        Alert.alert('Edited Successfully');
      })
      .catch(err => {
        Alert.alert('Error While Editing Slot');
        console.log(err, 'errr response');
      });
  };

  const addClinicTime = () => {
    if (
      moment(unFormattedStartTime, 'HH:mm:ss').isAfter(unFormattedCloseTime)
    ) {
      Alert.alert('Start time cannot be later than the close time.');
      return;
    }

    console.log(
      unFormattedStartTime,
      unFormattedCloseTime,
      {
        days: getSelectedDaysNames(),
        // timeFrom: moment(unFormattedStartTime).format('HH:mm:ss'),
        // timeTo: moment(unFormattedCloseTime).format('HH:mm:ss'),
        timeFrom: moment(unFormattedStartTime).utc().format('HH:mm:ss'),
        timeTo: moment(unFormattedCloseTime).utc().format('HH:mm:ss'),
      },
      'add clinic payload',
    );

    api
      ?.addClinicTime({
        days: getSelectedDaysNames(),
        timeFrom: moment(unFormattedStartTime).utc().format('HH:mm:ss'),
        timeTo: moment(unFormattedCloseTime).utc().format('HH:mm:ss'),
        // timeFrom: moment(unFormattedStartTime).format('HH:mm:ss'),
        // timeTo: moment(unFormattedCloseTime).format('HH:mm:ss'),
      })
      .then(res => {
        console.log(res?.data, 'ress add');
        getClinicTimes();
        Alert.alert('Added Successfully!');
      })
      .catch(err => {
        console.log(err.response, 'err response');
        Alert.alert(err?.response?.data?.header?.msg);
      });
  };

  const handleSaveButtonPress = () => {
    const scheduleObject = constructScheduleObject();

    if (editDay && editId && (!editStartFlag || !editCloseFlag)) {
      editClinicTimes();
    } else {
      addClinicTime();
    }
    getClinicTimes();
    setEditId(null);
    // Further actions with the schedule object, such as saving it to state or sending it to an API, can be done here
    refRBSheet.current.close(); // Close the bottom sheet after saving
  };

  const deleteAppointment = () => {
    api
      .deleteClinicTime({
        clinicTimeID: editId,
        clinicID: null,
      })
      .then(res => {
        console.log(res.data, 'resss Data');

        Alert.alert('Deleted Successfully!');
        setStartTime('Set Time');
        setCloseTime('Set Time');
        setEditStartFlag(false);
        setEditCloseFlag(false);
        setEditDay(null);
        refRBSheet.current.close();
        getClinicTimes();
      })
      .catch(err => {
        console.log(err?.response, 'errrr');
        Alert.alert('Failed to Delete');
      });
  };

  const onChangeStartTime = selectedTime => {
    setShowStartTimePicker(Platform.OS === 'ios'); // Keep the picker open on iOS after selection
    // if (event.type === 'set') {
    setUnformattedStartTime(new Date(selectedTime));

    const formattedTime = moment(selectedTime).format('hh:mm:ss A');

    // const formattedTime = `${selectedTime.getHours()}:${selectedTime.getMinutes().toString().padStart(2, '00')}`;
    setStartTime(formattedTime);
    setShowStartTimePicker(false);
    setEditStartFlag(false);
    console.log('Start Time', formattedTime);
    // }
    // else if (event.type === 'dismissed') { // Check if the picker was dismissed
    //   // setStartTime('Set Time');

    // }
  };

  const onChangeCloseTime = selectedTime => {
    // setShowCloseTimePicker(Platform.OS === 'ios'); // Keep the picker open on iOS after selection
    // if (event.type === 'set') { // Check if the time was set

    const formattedTime = moment(selectedTime).format('hh:mm:00 A');
    const unformat = new Date(selectedTime);
    unformat.setSeconds(-1);
    setUnFormattedCloseTime(unformat);
    // const formattedTime = `${selectedTime.getHours()}:${selectedTime.getMinutes().toString().padStart(2, '00')}`;
    setCloseTime(formattedTime);
    console.log('Close Time', formattedTime);
    setEditCloseFlag(false);
    setShowCloseTimePicker(false);
    // } else if (event.type === 'dismissed') { // Check if the picker was dismissed
    //   // setCloseTime('Set Time');
    // }
  };

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const constructScheduleObject = () => {
    // Construct the object here
    const scheduleObject = {
      startTime: startTime,
      closeTime: closeTime,
      selectedDays: getSelectedDaysNames(),
    };
    return scheduleObject;
  };

  const editOpen = (startTime, closeTime, id, day) => {
    console.log('id', id);
    setdaysFlag(true);
    console.log(startTime, 'start time');
    const formattedStartTime = moment(startTime).format('hh:mm:00 A');
    const formattedCloseTime = moment(closeTime).format('hh:mm:00 A');
    setUnformattedStartTime(startTime);
    setUnFormattedCloseTime(closeTime);
    setStartTime(formattedStartTime);
    setCloseTime(formattedCloseTime);
    setEditId(id);
    setEditStartFlag(true);
    setEditCloseFlag(true);
    setEditDay(day);
    refRBSheet.current.open();
  };

  const getSelectedDaysNames = () => {
    return selectedDays.map(day => daysMapping[day]);
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView>
        {clincSlots?.length ? (
          <View style={{marginVertical: moderateScale(20)}}>
            {clincSlots?.map((e, i) => {
              return (
                <ClinicTimeCalendar
                  day={clincSlots[i]?.day}
                  slotOne={`${moment(clincSlots[i]?.data[0]?.timeFrom).format(
                    'hh:mm A',
                  )} to ${moment(clincSlots[i]?.data[0]?.timeTo).format(
                    'hh:mm A',
                  )}`}
                  slotTwo={
                    clincSlots[i]?.data[1]
                      ? `${moment(clincSlots[i]?.data[1]?.timeFrom).format(
                          'hh:mm A',
                        )} to ${moment(clincSlots[i]?.data[1]?.timeTo).format(
                          'hh:mm A',
                        )}`
                      : null
                  }
                  slotThree={
                    clincSlots[i]?.data[2]
                      ? `${moment(clincSlots[i]?.data[2]?.timeFrom).format(
                          'hh:mm A',
                        )} to ${moment(clincSlots[i]?.data[2]?.timeTo).format(
                          'hh:mm A',
                        )}`
                      : null
                  }
                  onPressSlotThree={() => {
                    setEditId(clincSlots[i]?.data[2]);
                    editOpen(
                      clincSlots[i]?.data[2]?.timeFrom,
                      clincSlots[i]?.data[2]?.timeTo,
                      clincSlots[i]?.data[2]?.doctorTimeId,
                      clincSlots[i]?.day,
                    );
                  }}
                  onPressSlotTwo={() => {
                    setEditId(clincSlots[i]?.data[1]);
                    editOpen(
                      clincSlots[i]?.data[1]?.timeFrom,
                      clincSlots[i]?.data[1]?.timeTo,
                      clincSlots[i]?.data[1]?.doctorTimeId,
                      clincSlots[i]?.day,
                    );
                  }}
                  onPressSlotOne={() => {
                    setEditId(clincSlots[i]?.data[0]);
                    editOpen(
                      clincSlots[i]?.data[0]?.timeFrom,
                      clincSlots[i]?.data[0]?.timeTo,
                      clincSlots[i]?.data[0]?.doctorTimeId,
                      clincSlots[i]?.day,
                    );
                  }}
                />
              );
            })}
          </View>
        ) : (
          <View style={{justifyContent: 'center', alignSelf: 'center'}}>
            <Text
              style={{
                fontSize: AppStyles.fontSize.normal,
                fontFamily: AppStyles.fontTypes.bold,
                color: AppStyles.color.textColor,
                justifyContent: 'center',
                textAlign: 'center',
                alignSelf: 'center',
              }}>
              No Slots are created at the moment
            </Text>
          </View>
        )}
        <RBSheeet
          refRBSheet={refRBSheet}
          onClose={() => {
            setEditDay(null);
            setEditCloseFlag(false);
            setEditStartFlag(false);
            setSelectedDays([]);
          }}
          height={moderateScale(400)}>
          <ScrollView>
            <ClinicTimeBTSheet
              maintitle={editDay ? `Clinic Time - ${editDay}` : 'Clinic Time'}
              SetTimeStart={startTime}
              onPressStartTime={() => setShowStartTimePicker(true)}
              SetTimeClose={closeTime}
              onPressCloseTime={() => setShowCloseTimePicker(true)}
              CrossStart={startTime ? null : 'show'}
              onPressCrossStart={() => setStartTime('Set Time')}
              CrossClose={closeTime ? null : 'show'}
              onPressCrossClose={() => setCloseTime('Set Time')}
              editStart={editStartFlag ? 'show' : null}
              onPressStartTimeEdit={() => {
                setEditStartFlag(false);
                setShowStartTimePicker(true);
              }}
              editClose={editCloseFlag ? 'show' : null}
              onPressCloseTimeEdit={() => {
                setEditCloseFlag(false);
                setShowCloseTimePicker(true);
              }}
            />

            {updateView && (
              <View style={styles.checkboxView}>
                <CheckBox
                  onClick={handleCheckboxChange}
                  isChecked={isChecked}
                  checkBoxColor={'#838799'}
                  checkedCheckBoxColor={AppStyles.color.bluePrimary}
                />
                <Text style={styles.updateText}>
                  Update all same clinic time
                </Text>
              </View>
            )}

            <DateTimePickerModal
              isVisible={showStartTimePicker}
              mode="time"
              onConfirm={val => {
                onChangeStartTime(val);
                setShowStartTimePicker(false);
              }}
              // date={}
              style={colorScheme === 'dark' ? styles.datetimepicker : {}}
              textStyle={colorScheme === 'dark' ? styles.dateInput : {}}
              onCancel={() => setShowStartTimePicker(false)}
            />

            <DateTimePickerModal
              isVisible={showCloseTimePicker}
              mode="time"
              onConfirm={val => {
                onChangeCloseTime(val);
                setShowCloseTimePicker(false);
              }}
              style={colorScheme === 'dark' ? styles.datetimepicker : {}}
              textStyle={colorScheme === 'dark' ? styles.dateInput : {}}
              onCancel={() => setShowCloseTimePicker(false)}
            />

            {!daysFlag ? (
              <View style={styles.days}>
                {days?.map((e, i) => {
                  return (
                    <Text
                      style={[
                        selectedDays.includes(i + 1)
                          ? styles.selectedDayStyle
                          : styles.dayStyle,
                      ]}
                      onPress={() => selectDay(i + 1)}>
                      {e}
                    </Text>
                  );
                })}
              </View>
            ) : !editStartFlag || !editCloseFlag ? (
              <View style={styles.checkboxView}>
                <CheckBox
                  onClick={handleCheckboxChange}
                  isChecked={isChecked}
                  checkBoxColor={'#838799'}
                  checkedCheckBoxColor={AppStyles.color.bluePrimary}
                />
                <Text style={styles.updateText}>
                  Update all same clinic time
                </Text>
              </View>
            ) : null}
            <View style={[styles.buttonview]}>
              <CustomButton
                borderColor={AppStyles.color.greyoutline}
                Width={windowWidth * 0.42}
                textColor={AppStyles.color.bluePrimary}
                align={'center'}
                color={AppStyles.color.white}
                onPress={() => {
                  refRBSheet.current.close();
                }}
                title={'Cancel'}
                fontSize={AppStyles.fontSize.normalSmall}
              />

              <CustomButton
                MarginL={AppStyles.globalPads.all}
                Width={windowWidth * 0.42}
                align={'center'}
                title={editStartFlag && editCloseFlag ? 'Delete' : 'Save'}
                disabled={
                  unFormattedStartTime &&
                  unFormattedCloseTime &&
                  selectedDays?.length > 0
                    ? false
                    : unFormattedStartTime && unFormattedCloseTime && editDay
                    ? false
                    : true
                }
                onPress={
                  editStartFlag && editCloseFlag
                    ? deleteAppointment
                    : handleSaveButtonPress
                }
                fontSize={AppStyles.fontSize.normalSmall}
              />
            </View>
          </ScrollView>
        </RBSheeet>
      </ScrollView>
      <FAB
        size={Dimensions?.get('screen').width > 600 ? 'large' : 'medium'}
        style={styles.fab}
        icon="calendar"
        color={AppStyles.color.white}
        onPress={() => {
          setStartTime('Set Time');
          setCloseTime('Set Time');
          setEditId(null);
          setdaysFlag(false);
          refRBSheet.current.open();
        }}
      />
    </View>
  );
};

export default ClinicTime;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingHorizontal: scale(10),
    paddingVertical: moderateScale(10),
  },
  days: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(5),
    marginHorizontal: scale(10),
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
  buttonview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: verticalScale(20),
  },
  checkboxView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
  },
  fab: {
    position: 'absolute',
    margin: moderateScale(16),
    right: 0,
    bottom: 0,
    marginBottom: moderateScale(40),
    color: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary,
    borderRadius: moderateScale(30),
  },
  updateText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    marginLeft: scale(10),
  },

  sessionView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    marginVertical: verticalScale(10),
    borderRadius: moderateScale(10),
  },

  date: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  dateView: {
    marginVertical: verticalScale(20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  dayView: {
    width: '20%',
  },

  timeView: {
    width: '80%',
  },
  datetimepicker: {
    backgroundColor: '#000',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dateInput: {
    color: AppStyles.color.white,
    fontSize: 18,
  },
});
