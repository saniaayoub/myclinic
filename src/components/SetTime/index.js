import moment from 'moment';
import React, {useState} from 'react';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {AppStyles} from '../../AppStyles';
import CustomButton from '../Button';
import {windowWidth} from '../../utils/Dimensions';
import ClinicTimeBTSheet from '../../screens/Hannan/Component/ClinicTimeBTSheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {useApi} from '../../api';

const SetTime = ({setSlotsmsg, setCheck, getSlots}) => {
  const api = useApi();
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [startTime, setStartTime] = useState('Set Time');
  const [showCloseTimePicker, setShowCloseTimePicker] = useState(false);
  const [closeTime, setCloseTime] = useState('Set Time');
  const [selectedDays, setSelectedDays] = useState([]);
  const [unFormattedCloseTime, setUnFormattedCloseTime] = useState();

  const [unFormattedStartTime, setUnformattedStartTime] = useState();
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const onChangeStartTime = selectedTime => {
    setShowStartTimePicker(Platform.OS === 'ios'); // Keep the picker open on iOS after selection
    // if (event.type === 'set') {
    setUnformattedStartTime(new Date(selectedTime));

    const formattedTime = moment(selectedTime).format('hh:mm:ss A');
    // console.log(moment(selectedTime).utc().format('HH:mm:ss'), 'hhhh');
    // const formattedTime = `${selectedTime.getHours()}:${selectedTime.getMinutes().toString().padStart(2, '00')}`;
    setStartTime(formattedTime);
    setShowStartTimePicker(false);
    console.log(formattedTime, 'start time');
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

    setShowCloseTimePicker(false);
    // } else if (event.type === 'dismissed') { // Check if the picker was dismissed
    //   // setCloseTime('Set Time');
    // }
  };
  const daysMapping = {
    1: 'Sun',
    2: 'Mon',
    3: 'Tue',
    4: 'Wed',
    5: 'Thu',
    6: 'Fri',
    7: 'Sat',
  };
  const colorScheme = useColorScheme();
  const fullDaysMapping = {
    1: 'Sunday',
    2: 'Monday',
    3: 'Tuesday',
    4: 'Wednesday',
    5: 'Thursday',
    6: 'Friday',
    7: 'Saturday',
  };
  const selectDay = id => {
    setSelectedDays(
      selectedDays.includes(id)
        ? selectedDays.filter(day => day !== id)
        : [...selectedDays, id],
    );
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
  const getSelectedDaysNames = () => {
    return selectedDays.map(day => daysMapping[day]);
  };

  const handleSaveButtonPress = () => {
    const scheduleObject = constructScheduleObject();

    addClinicTime();

    // getClinicTimes();
    // setEditId(null);
    // Further actions with the schedule object, such as saving it to state or sending it to an API, can be done here
    // refRBSheet.current.close(); // Close the bottom sheet after saving
  };
  const addClinicTime = () => {
    if (
      moment(unFormattedStartTime, 'HH:mm:ss').isAfter(unFormattedCloseTime)
    ) {
      Alert.alert('Start time cannot be later than the close time.');
      return;
    }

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
        // getClinicTimes();
        setSlotsmsg('');
        setCheck(false);
        getSlots();
        Alert.alert('Clinic time added Successfully!');
      })
      .catch(err => {
        console.log(err.response, 'err response');
        Alert.alert(err?.response?.data?.header?.msg);
      });
  };

  return (
    <View>
      <ClinicTimeBTSheet
        marginT={moderateScale(20)}
        maintitle={'Clinic Time'}
        SetTimeStart={startTime}
        onPressStartTime={() => setShowStartTimePicker(true)}
        SetTimeClose={closeTime}
        onPressCloseTime={() => setShowCloseTimePicker(true)}
        CrossStart={startTime ? null : 'show'}
        onPressCrossStart={() => setStartTime('Set Time')}
        CrossClose={closeTime ? null : 'show'}
        onPressCrossClose={() => setCloseTime('Set Time')}
        // editStart={}
        onPressStartTimeEdit={() => {
          setEditStartFlag(false);
          setShowStartTimePicker(true);
        }}
        // editClose={editCloseFlag ? 'show' : null}
        onPressCloseTimeEdit={() => {
          setEditCloseFlag(false);
          setShowCloseTimePicker(true);
        }}
      />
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
      <CustomButton
        marginT={AppStyles.globalPads.all}
        Width={windowWidth * 0.42}
        align={'center'}
        title={'Save'}
        disabled={
          unFormattedStartTime &&
          unFormattedCloseTime &&
          selectedDays?.length > 0
            ? false
            : unFormattedStartTime && unFormattedCloseTime
            ? false
            : true
        }
        onPress={handleSaveButtonPress}
        fontSize={AppStyles.fontSize.normalSmall}
      />
    </View>
  );
};

export default SetTime;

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
