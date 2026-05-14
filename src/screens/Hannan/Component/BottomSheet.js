import React, {useState} from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {AppStyles} from '../../../AppStyles';
import {Calendar} from 'react-native-calendars';
import CustomButton from '../../../components/Button';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Modal from 'react-native-modal';
import Card from './Card';
import Procedure from './Procedure';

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
  source,
  align,
  title,
  backgroundcolorButton,
  bottom,
  onPressOK,
  onPressCancel,
}) => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDayPress = day => {
    setSelectedDate(day.dateString);
    // toggleCalendar(); // Hide the calendar after selecting a date
  };
  const handleOK = () => {
    toggleModal();
  };

  const handleCancel = () => {
    setSelectedDate(''); // Reset selected date
    toggleModal(); // Hide the calendar after canceling
  };

  const slots = [
    {id: 1, afternoontime: '1:00 pm', eveningTime: '6:00 pm'},
    {id: 2, afternoontime: '1:30 pm', eveningTime: '7:00 pm'},
    {id: 3, afternoontime: '2:00 pm', eveningTime: '8:00 pm'},
    {id: 4, afternoontime: '2:30 pm', eveningTime: '9:00 pm'},
    {id: 5, afternoontime: '3:00 pm', eveningTime: '10:00 pm'},
  ];

  const [services, setServices] = useState([
    {id: 1, amount: 'OPD (1,000)'},
    {id: 2, amount: 'OPD (2,000)'},
    {id: 3, amount: 'OPD (3,000)'},
  ]);

  const removeItem = id => {
    setServices(services.filter(item => item.id !== id));
  };

  console.log(services, 'SSSSSSSSSSSS');

  const Includeservices = [
    {id: 1, type: 'IV Drip (500)'},
    {id: 2, type: 'Fee Type (000)'},
    {id: 3, type: 'Fee Type (000)'},
  ];

  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);

  const handleTimeSlotPress = time => {
    setSelectedTimeSlot(time);
  };

  const [show, setShow] = useState(false);

  const serviceToggle = () => {
    setShow(!show);
  };

  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  return (
    <>
      {bottom ? (
        <View style={{flex: 1}}>
          <ScrollView>
            <View
              style={{
                backgroundColor: backgroundcolorCalendar,
                paddingVertical: verticalScale(10),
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
                    marginVertical: verticalScale(10),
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
                onPress={onPressOK}
              />
            )}
          </ScrollView>
        </View>
      ) : (
        <ScrollView
          style={{
            marginTop: heightPercentageToDP(-3),
            flex: 1,
            marginBottom: heightPercentageToDP(1),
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
                onDayPress={handleDayPress}
                markedDates={{
                  [selectedDate]: {
                    selected: true,
                    disableTouchEvent: true,
                    selectedDotColor: 'orange',
                  },
                }}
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
                  borderRadius: moderateScale(100),
                  alignItems: 'center',
                }}>
                <MaterialCommunityIcons
                  name={'calendar'}
                  size={25}
                  color={AppStyles.color.bluePrimary}
                />
              </View>

              <Text style={styles.followText}>Follow Up Appointment</Text>
            </View>

            <View style={styles.boxView}>
              <View style={{width: '50%'}}>
                <Text style={styles.nameText}>Maria Hashim Bangash</Text>
              </View>
              <View>
                <Text style={styles.femaleText}>24 , Female</Text>
                <Text style={styles.number}>333 4564 789</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.calendarView} onPress={toggleModal}>
              <Text style={styles.dateTimestyle}>
                {selectedDate ? selectedDate : 'Select Date'}
              </Text>
              <MaterialCommunityIcons
                name={'calendar-range'}
                size={25}
                color={AppStyles.color.placeholder}
              />
            </TouchableOpacity>

            <View style={styles.timeView}>
              <Text style={styles.dateTimestyle}>
                {selectedTimeSlot ? selectedTimeSlot : 'Select Time'}
              </Text>
              {/* <Image source={require('../../../assets/images/alarm.png')} /> */}
              <MaterialIcons
                name={'access-time'}
                size={25}
                color={AppStyles.color.placeholder}
              />
            </View>

            <View style={styles.slotView}>
              <Text
                style={[
                  styles.afternoonText,
                  {marginBottom: verticalScale(5)},
                ]}>
                Afternoon Slots
              </Text>

              <FlatList
                data={slots}
                keyExtractor={item => item.id.toString()}
                horizontal={false}
                numColumns={3}
                style={styles.flatlist}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={[
                      styles.timeSlot,
                      {
                        width: '30%',
                        backgroundColor:
                          selectedTimeSlot === item.afternoontime
                            ? AppStyles.color.bluePrimary
                            : AppStyles.color.bluePrimary3,
                      },
                    ]}
                    onPress={() => handleTimeSlotPress(item.afternoontime)}>
                    <Text
                      style={[
                        styles.timeText,
                        {
                          color:
                            selectedTimeSlot === item.afternoontime
                              ? 'white'
                              : '#191919',
                        },
                      ]}>
                      {item.afternoontime}
                    </Text>
                  </TouchableOpacity>
                )}
              />

              <Text
                style={[
                  styles.afternoonText,
                  {marginVertical: verticalScale(5)},
                ]}>
                Evening Slots
              </Text>

              <FlatList
                data={slots}
                keyExtractor={item => item.id.toString()}
                horizontal={false}
                numColumns={3}
                style={styles.flatlist}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={[
                      styles.timeSlot,
                      {
                        width: '30%',
                        backgroundColor:
                          selectedTimeSlot === item.eveningTime
                            ? AppStyles.color.bluePrimary
                            : AppStyles.color.bluePrimary3,
                      },
                    ]}
                    onPress={() => handleTimeSlotPress(item.eveningTime)}>
                    <Text
                      style={[
                        styles.timeText,
                        {
                          color:
                            selectedTimeSlot === item.eveningTime
                              ? 'white'
                              : '#191919',
                        },
                      ]}>
                      {item.eveningTime}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <Procedure />

            {/* <Card/> */}
            <View style={styles.buttonView}>
              <CustomButton
                fontSize={moderateScale(16)}
                title={'Cancel'}
                align={'center'}
                color={'white'}
                borderColor={AppStyles.color.greyoutline}
                onPress={onPressCancel}
              />
            </View>
          </>
        </ScrollView>
      )}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#DCDEE6',
    marginHorizontal: scale(10),
    paddingHorizontal: widthPercentageToDP(3),
    paddingVertical: heightPercentageToDP(2),
    marginTop: heightPercentageToDP(1),
    borderRadius: 5,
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
    color: '#191919',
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
  opdstyleView: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingVertical: verticalScale(1.5),
    borderRadius: 100,
    justifyContent: 'center',
    marginRight: scale(10),
    marginBottom: verticalScale(10),
    paddingHorizontal: scale(10),
  },
  opdTextStyle: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    // marginBottom:verticalScale(1)
  },
  includeView: {
    marginHorizontal: scale(12),
    marginVertical: verticalScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  addService: {
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
    color: AppStyles.color.bluePrimary,
  },
  addServiceView: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(20),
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
});

export default BottomSheet;
