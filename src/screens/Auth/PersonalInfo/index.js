import {useNavigation} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  BackHandler,
  Keyboard,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Calendar} from 'react-native-calendars';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP,
  heightPercentageToDP as hp,
  widthPercentageToDP,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import BTPicker from '../../../components/BTPicker';
import CustomButton from '../../../components/Button';
import MonthsPicker from '../../../components/CustomPicker/months';
import YearsPicker from '../../../components/CustomPicker/years';
import FormInput from '../../../components/form';
import {useOnboarding} from '../../../context/Onboarding.context';
import {months} from '../../../utils/constants';

const PersonalInfo = ({navigation}) => {
  const {personalInfo} = useOnboarding();
  const genderRBref = useRef();

  const [showMonth, setShowMonth] = useState(false);
  const [showYear, setShowYear] = useState(false);
  const [dateVal, setDateVal] = useState('2002-01-01');
  const [showDate, setShowDate] = useState(false);
  const [gender, setGender] = useState(null);
  const [selectedYear, setSelectedYear] = useState(
    new Date('2002-01-01').getFullYear(),
  );
  const [selectedMonth, setSelectedMonth] = useState(
    moment(new Date('2002-01-01')).format('MMMM'),
  );

  const [items, setItems] = useState([
    {
      label: 'Male',
      value: 'male',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Female',
      value: 'female',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Rather not say',
      value: 'other',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
  ]);
  const startYear = 2002;
  const numberOfYears = 52;

  const yearsArray = [];
  for (let i = startYear; i >= startYear - numberOfYears; i--) {
    yearsArray.push(i);
  }

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    personalInfo.form.resetForm();
  }, []);

  const onMonthChange = m => {
    setDateVal(m?.dateString);

    let mon = moment(m?.dateString).format('MMMM');
    let year = moment(m?.dateString).format('YYYY');

    setSelectedMonth(mon);
    setSelectedYear(year);
  };

  const onDayPress = day => {
    // console.log(day, 'data');
    setDateVal(day?.dateString);
  };

  const onMonthPress = month => {
    setSelectedMonth(month);
    const monthIndex = months.indexOf(month);

    let d = moment(dateVal).format(
      `YYYY-${monthIndex < 9 ? `0` : ''}${monthIndex + 1}-DD`,
    );
    setDateVal(d);
    setShowMonth(false);
    setShowDate(true);
  };

  const onYearPress = year => {
    setSelectedYear(year);

    let d = moment(dateVal).format(`${year}-MM-DD`);
    // console.log(typeof d);
    setDateVal(d);
    setShowYear(false);
    setShowDate(true);
  };

  return (
    <Layout>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{
          zIndex: 99,
          paddingBottom:
            Platform.OS === 'ios' ? moderateScale(50) : moderateScale(0),
        }}>
        <View style={styles.container}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{marginTop: wp(6), marginHorizontal: wp(5)}}>
            <Feather
              name="arrow-left"
              size={moderateScale(25)}
              color={AppStyles.color.textColor}
            />
          </TouchableOpacity>
          <Text
            style={[
              styles.H1,
              styles.space,
              {fontSize: AppStyles.fontSize.content},
            ]}>
            Personal Information
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'flex-start',
              width: '100%',
            }}>
            <FormInput
              width={'35%'}
              placeholderText="Title"
              required
              onChangeText={personalInfo.form.handleChange('title')}
              labelValue={personalInfo.form.values.title}
              error={personalInfo.form.errors.title}
              label={'Title'}
              max={6}
            />
            <FormInput
              padL={0}
              width={'65%'}
              placeholderText="Full Name"
              required
              onChangeText={personalInfo.form.handleChange('fullName')}
              labelValue={personalInfo.form.values.fullName}
              error={personalInfo.form.errors.fullName}
              label={'Name'}
              max={34}
            />
          </View>

          <View style={styless.row}>
            <BTPicker
              selectText={gender ? gender : 'Select'}
              selectTextstyle={{
                color: gender ? AppStyles.color.textColor : '#838799',
              }}
              onPressSelect={() => genderRBref.current.open()}
              width={wp(42)}
              required
              padL={AppStyles.globalPads.all}
              padR={0}
              searchable={false}
              labelValue={gender}
              label={'Gender'}
            />

            <TouchableOpacity
              onPressIn={() => setShowDate(!showDate)}
              style={[styless.input, styless.half]}>
              <Text
                style={[
                  styles.inputLabelStyle,
                  {
                    paddingLeft: 0,
                    paddingBottom: moderateScale(5),
                    color: showDate
                      ? AppStyles.color.bluePrimary
                      : personalInfo.form?.values?.dateOfBirth
                      ? AppStyles.color.greenOutline
                      : AppStyles.color.textColor,
                    marginTop: moderateScale(4),
                  },
                ]}>
                Date of Birth{' '}
                <Text
                  style={[
                    styles.inputLabelStyle,
                    {color: AppStyles.color.danger},
                  ]}>
                  *
                </Text>
              </Text>

              <TouchableOpacity
                onPressIn={() => setShowDate(!showDate)}
                style={[
                  styless.dateInput,
                  {
                    borderColor: showDate
                      ? AppStyles.color.bluePrimary
                      : personalInfo.form?.values?.dateOfBirth
                      ? AppStyles.color.greenOutline
                      : 'transparent',
                    backgroundColor: showDate
                      ? AppStyles.color.bluetertiary
                      : personalInfo.form?.values?.dateOfBirth
                      ? AppStyles.color.greenSuccess
                      : AppStyles.color.inputbg,
                    paddingVertical:
                      Platform.OS === 'ios'
                        ? moderateScale(15)
                        : moderateScale(12),
                  },
                ]}>
                <Text
                  style={[
                    styles.t1,
                    styless.txt,
                    {
                      color: dateVal ? '#000' : AppStyles.color.placeholder,
                    },
                  ]}>
                  {personalInfo.form?.values?.dateOfBirth
                    ? personalInfo.form?.values?.dateOfBirth
                    : 'dd-mm-yyyy'}
                </Text>
                <MaterialCommunityIcons
                  name={'calendar-range-outline'}
                  size={moderateScale(20)}
                  color={AppStyles.color.neutral}
                />
              </TouchableOpacity>
              <Modal animationType="fade" visible={showDate} transparent={true}>
                <View style={styless.view}>
                  <Calendar
                    headerStyle={
                      Platform.OS === 'ios' ? styless.headerStyle : null
                    }
                    current={dateVal}
                    style={
                      Platform.OS === 'android'
                        ? styless.calendar
                        : styless.iosCalendar
                    }
                    theme={styless.theme}
                    minDate={new Date('1950-01-01')}
                    maxDate={new Date('2100-12-31')}
                    onMonthChange={onMonthChange}
                    onDayPress={onDayPress}
                    date={dateVal}
                    markedDates={{
                      [dateVal]: {
                        selected: true,
                        disableTouchEvent: true,
                        selectedDotColor: AppStyles.color.bluePrimary,
                      },
                    }}
                    renderHeader={props => (
                      <View style={styless.pickerView}>
                        <MonthsPicker
                          show={() => {
                            setShowDate(false);
                            setShowMonth(true);
                          }}
                          selectedData={selectedMonth}
                        />

                        <YearsPicker
                          show={() => {
                            setShowDate(false);
                            setShowYear(true);
                          }}
                          selectedData={selectedYear}
                        />
                      </View>
                    )}
                  />

                  <View style={styless.calBtns}>
                    <TouchableOpacity
                      onPress={() => {
                        personalInfo.form.setFieldValue(
                          'dateOfBirth',
                          personalInfo.form.values.dateOfBirth,
                        );
                        setShowDate(false);
                      }}>
                      <Text style={styless.btn}>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => {
                        // console.log(dateVal, 'log');
                        const formatted = moment(dateVal).format('DD-MM-YYYY');
                        personalInfo.form.setFieldValue(
                          'dateOfBirth',
                          formatted,
                        );
                        setShowDate(false);
                      }}>
                      <Text
                        style={[
                          styless.btn,
                          {marginLeft: widthPercentageToDP(7)},
                        ]}>
                        OK
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>

              <Modal visible={showMonth} transparent={true}>
                <View style={styless.centeredView}>
                  <View style={styless.modalView}>
                    <TouchableOpacity
                      style={styless.cancel}
                      onPress={() => {
                        setShowMonth(false);
                        setShowDate(true);
                      }}>
                      <Text style={styless.btn}>X</Text>
                    </TouchableOpacity>
                    {months.map(m => {
                      const month = m;
                      return (
                        <TouchableOpacity
                          style={styless.option}
                          onPress={() => onMonthPress(month)}>
                          <Text style={styles.textSmall}>{month}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              </Modal>

              <Modal visible={showYear} transparent={true}>
                <View style={styless.centeredView}>
                  <View style={styless.modalView}>
                    <TouchableOpacity
                      style={styless.cancel}
                      onPress={() => {
                        setShowYear(false);
                        setShowDate(true);
                      }}>
                      <Text style={styless.btn}>X</Text>
                    </TouchableOpacity>
                    <ScrollView
                      style={{width: moderateScale(250)}}
                      contentContainerStyle={{}}>
                      {yearsArray.map(m => {
                        const year = m;
                        return (
                          <TouchableOpacity
                            style={styless.option}
                            onPress={() => onYearPress(year)}>
                            <Text style={styles.textSmall}>{year}</Text>
                          </TouchableOpacity>
                        );
                      })}
                    </ScrollView>
                  </View>
                </View>
              </Modal>
            </TouchableOpacity>
          </View>

          <View style={[{alignItems: 'center'}, styles.space]}>
            <CustomButton
              align={'center'}
              onPress={personalInfo.form.handleSubmit}
              // onPress={() => console.log(personalInfo.form.errors)}
              marginT={moderateScale(25)}
              title={'Continue'}
              disabled={!personalInfo?.form?.isValid}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          </View>
        </View>
      </ScrollView>

      <RBSheet
        ref={genderRBref}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        animationType="none"
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: [styless.container, {height: moderateScale(320)}],
        }}>
        <ScrollView contentContainerStyle={{paddingBottom: moderateScale(30)}}>
          <Text style={[styles.t1, styless.heading]}>Gender</Text>
          {items?.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styless.stateWrapper,
                  gender === item?.label && styless.focus,
                ]}
                onPress={() => {
                  Keyboard.dismiss();
                  genderRBref.current.close();
                  setGender(item?.label);
                  personalInfo.form.setFieldValue('gender', item?.value);
                }}>
                {item?.value === 'other' ? (
                  <Entypo
                    name={'cross'}
                    size={moderateScale(24)}
                    color={
                      gender === item?.label
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.placeholder
                    }
                  />
                ) : (
                  <MaterialCommunityIcons
                    name={
                      item?.value === 'male' ? 'gender-male' : 'gender-female'
                    }
                    size={moderateScale(24)}
                    color={
                      gender === item?.label
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.placeholder
                    }
                  />
                )}

                <Text style={styless.stateName}>{item?.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </RBSheet>
    </Layout>
  );
};

export default PersonalInfo;
const styless = StyleSheet.create({
  headerStyle: {
    height: moderateScale(150),
    marginTop: moderateScale(-50),
  },
  cancel: {
    marginTop: moderateScale(-20),
    marginRight: moderateScale(-10),
    alignSelf: 'flex-end',
  },
  option: {
    width: '100%',
    marginVertical: moderateScale(10),
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    backgroundColor: AppStyles.color.bluePrimary3,
    borderRadius: moderateScale(10),
    padding: moderateScale(30),
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: moderateScale(300),
    height: Platform.OS === 'android' ? moderateScale(550) : moderateScale(500),
  },
  view: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: 'red',
    width: moderateScale(90),
  },
  pickerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txt: {
    fontFamily: 'NotoSans-Regular',
    fontWeight: '400',
    fontSize: AppStyles.fontSize.normalSmall,
    paddingLeft: moderateScale(15),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '95%',
  },
  half: {width: '45%', marginLeft: -moderateScale(60)},
  calBtns: {
    alignSelf: 'flex-end',
    marginTop: heightPercentageToDP(-5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: widthPercentageToDP(10),
  },
  btn: {
    color: '#2960EC',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  iosCalendar: {
    height: heightPercentageToDP('50%'),
    marginTop: heightPercentageToDP(2),
    marginHorizontal: widthPercentageToDP(1),
    borderRadius: moderateScale(15),
    width: widthPercentageToDP('90%'),
  },
  calendar: {
    height: moderateScale(400),
    borderRadius: moderateScale(15),
    width: widthPercentageToDP('90%'),
    alignSelf: 'center',
  },
  theme: {
    calendarBackground: AppStyles.color.bluePrimary3,
    selectedDayBackgroundColor: AppStyles.color.bluePrimary,
    arrowColor: AppStyles.color.bluePrimary,
  },

  feeCard: {
    minHeight: hp(20),
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRadius: AppStyles.borderRadius.main,
    margin: AppStyles.globalPads.all,
  },
  addCards: {
    minHeight: hp(7),
    margin: AppStyles.globalPads.all,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    alignItems: 'center',
    padding: 12,
  },
  input: {
    width: '90%',
    alignSelf: 'center',
    marginTop: hp(2),
  },
  dateInput: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: hp(1.5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: moderateScale(15),
  },

  stateWrapper: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: verticalScale(7),
    marginHorizontal: moderateScale(20),
    borderRadius: moderateScale(8),
    padding: moderateScale(15),
  },
  stateName: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    textAlign: 'center',
    marginLeft: moderateScale(20),
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '50%',
  },
  focus: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary3,
  },
  back: {
    borderWidth: 1,
    marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
    borderColor: AppStyles.color.bluePrimary,
    borderRadius: moderateScale(25),
    paddingLeft: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
  },
  heading: {
    fontSize: AppStyles.fontSize.HSmall,
    marginVertical: moderateScale(10),
    alignSelf: 'center',
  },
});
