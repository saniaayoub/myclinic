import {useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import TouchID from 'react-native-touch-id';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import SubViews from '../../../components/SubsView';
import FormInput from '../../../components/form';
import FormPass from '../../../components/formPass';
import PhoneNumInput from '../../../components/phoneinput/index1';
import {
  setAccessToken,
  setClinic,
  setFaceId,
  setLoader,
  setRefreshToken,
  setSettingsData,
} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import SelectAppointment from '../../Hannan/Component/SelectAppointment';
import SwitchSms from '../../Hannan/Component/SwitchSms';

const SettingsScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const api = useApi();
  const refRBSheet = useRef();
  const refRBSheet1 = useRef();
  const {clinicDetails, index, role, number, settingsData, userName, faceID} =
    useSelector(state => state.auth);

  const isFocus = useIsFocused();
  const [notiData, setNotiData] = useState({});
  const [type, setType] = useState('');
  const [secondaryCellNumber, setSecondaryCellNumber] = useState('');
  const [pinCode, setPinCode] = useState(null);
  const [appointmentSwitch, setAppointmentSwitch] = useState(
    clinicDetails[0]?.isAppointment,
  );
  const [followUp, setFollowUp] = useState(clinicDetails[0]?.isFollowUp);
  const [showManageApp, setShowManageApp] = useState(false);
  const [overlapAppt, setOverlapAppt] = useState(false);
  const [singleAppt, setSingleAppt] = useState(false);
  const [multiAppt, setMultiAppt] = useState(false);
  const [face, setFace] = useState(faceID);
  const [duration, setDuration] = useState('30');

  useEffect(() => {
    isFocus && refereshAppSettings();
  }, [isFocus]);

  const refereshAppSettings = () => {
    setFollowUp(clinicDetails[0]?.isFollowUp);
    setSingleAppt(
      !settingsData?.allowMultiAppointment &&
        !settingsData?.allowOverlapAppointment
        ? true
        : false,
    );
    setOverlapAppt(settingsData?.allowOverlapAppointment);
    setMultiAppt(settingsData?.allowMultiAppointment);
    settingsData?.appointmentDuration &&
      setDuration(settingsData?.appointmentDuration);
    console.log(duration, 'hjh');
    setShowManageApp(false);
  };
  // useEffect(() => {
  //   if (!appointmentSwitch) {
  //     // Alert.alert('hi');
  //     apptManage(false);
  //   }
  // }, appointmentSwitch);

  useEffect(() => {
    // console.log('sett', settingsData);
    checkStatus();
  }, []);

  const pressed = id => {
    if (id === 'single') {
      setSingleAppt(true);
      setMultiAppt(false);
      setOverlapAppt(false);
    } else if (id === 'multi') {
      setMultiAppt(true);
      setOverlapAppt(false);
      setSingleAppt(false);
    } else {
      setOverlapAppt(true);
      setMultiAppt(false);
      setSingleAppt(false);
    }
  };

  const followSwitch = () => {
    setFollowUp(!followUp);
  };

  const updateSecondaryNum = () => {
    dispatch(setLoader(true));
    api
      .updateSecondaryCellNumber({
        secondaryCellNumber: secondaryCellNumber
          .substring(4, 16)
          .split(' ')
          .join(''),
      })
      .then(res => {
        refRBSheet.current.close();
        setSecondaryCellNumber('');
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const updatePassword = () => {
    dispatch(setLoader(true));
    api
      .updatePassword({password: pinCode})
      .then(res => {
        refRBSheet.current.close();
        setPinCode('');
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const loginDetails = async () => {
    await api
      .refresh()
      .then(response => {
        console.log('login§', response?.data);
        dispatch(setClinic(response?.data?.body?.clinicData));
        dispatch(setAccessToken(response?.data?.body?.accessToken));
        dispatch(setRefreshToken(response?.data?.body?.refreshToken));
        dispatch(setSettingsData(response?.data?.body?.settingsData));
      })
      .catch(err => {
        console.log(err, 'err');
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const updateFollowUps = async ({val}) => {
    // dispatch(setLoader(true))
    await api
      .updateFollowUpVisits({followUpVisit: followUp})
      .then(res => {
        loginDetails();
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(e => {
        console.log('come in finally');
      });
  };

  const apptManage = async isAppointment => {
    let data = {};
    if (isAppointment === false) {
      data = {
        isAppointment: isAppointment,
        isFollowUp: false,
        allowOverlapAppointment: false,
        allowMultiAppointment: false,
        appointmentDuration: Number(duration),
      };
      // console.log('new', data);
    } else {
      if (!duration) {
        Alert.alert('Please enter duration');
        return;
      }

      data = {
        isAppointment: isAppointment,
        isFollowUp: followUp,
        allowOverlapAppointment: singleAppt ? false : overlapAppt,
        allowMultiAppointment: singleAppt ? false : multiAppt,
        appointmentDuration: Number(duration),
      };
    }

    dispatch(setLoader(true));
    console.log(data, duration, 'data');
    await api
      .appointManage(data)
      .then(res => {
        dispatch(
          setClinic([
            {
              ...clinicDetails[0],
              isAppointment: data?.isAppointment,
              isFollowUp: data?.isFollowUp,
            },
          ]),
        );
        dispatch(
          setSettingsData({
            ...settingsData,
            allowOverlapAppointment: data?.allowOverlapAppointment,
            allowMultiAppointment: data?.allowMultiAppointment,
            appointmentDuration: data?.appointmentDuration,
          }),
        );
        setAppointmentSwitch(isAppointment);
      })
      .catch(err => {
        console.log('err appointmnts', err);
        api.sessionTimeOut(err);
        dispatch(setLoader(false));
      })
      .finally(e => {
        dispatch(setLoader(false));
      });
  };

  const logOut = () => {
    api.logout();
  };

  const PhoneInput = (cancel, func, title) => {
    return (
      <View>
        <View
          style={[
            {
              backgroundColor: AppStyles.color.white,
              alignItems: 'center',
              width: wp(100),
            },
          ]}>
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(50 / 2),
              width: moderateScale(50),
              height: moderateScale(50),
              backgroundColor: AppStyles.color.bluePrimary3,
              justifyContent: 'center',
              marginVertical: moderateScale(5),
            }}>
            <MaterialCommunityIcons
              name={'phone-outline'}
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <View style={{marginBottom: -moderateScale(35)}}>
            <Text
              style={[
                styles.H2,
                {
                  paddingLeft: 0,
                  fontFamily: AppStyles.fontTypes.bold,
                  fontSize: AppStyles.fontSize.HSmall,
                },
              ]}>
              {title}
            </Text>
          </View>
          <View style={{width: '100%', marginVertical: hp(3)}}>
            <PhoneNumInput
              placeholderText="xxx xxx xxxx"
              required
              keyboardType={'numeric'}
              labelValue={secondaryCellNumber}
              onChangeText={val => setSecondaryCellNumber(val)}
              label="Cell Number"
            />
          </View>
        </View>
        <View
          style={[
            {
              flexDirection: 'row',
              width: wp(90),
              alignSelf: 'center',
              justifyContent: 'space-between',
            },
          ]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            onPress={cancel}
            align={'center'}
            color={AppStyles.color.white}
            title={'Cancel'}
            fontSize={AppStyles.fontSize.normalSmall}
          />
          <CustomButton
            onPress={() => updateSecondaryNum()}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Save'}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </View>
    );
  };

  const PinCode = (cancel, func, title) => {
    return (
      <View>
        <View
          style={[
            {
              backgroundColor: AppStyles.color.white,
              alignItems: 'center',
              width: wp(100),
            },
          ]}>
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(48 / 2),
              width: moderateScale(48),
              height: moderateScale(48),
              backgroundColor: AppStyles.color.bluePrimary3,
              justifyContent: 'center',
              marginVertical: moderateScale(5),
            }}>
            <MaterialCommunityIcons
              name={'phone-outline'}
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <View style={{marginBottom: -moderateScale(30)}}>
            <Text
              style={[
                styles.H2,
                {
                  paddingLeft: 0,
                  fontFamily: AppStyles.fontTypes.bold,
                  fontSize: AppStyles.fontSize.HSmall,
                },
              ]}>
              {title}
            </Text>
          </View>
          <View style={{width: '100%', marginVertical: hp(3)}}>
            <FormPass
              keyboardType={'numeric'}
              placeholderText="Enter Pin"
              onChangeText={val => setPinCode(val)}
              // error={signin.form.errors.password}
              labelValue={pinCode}
              max={4}
              required
              label={'Pin'}
            />
          </View>
          {/* <FormInput width={'100%'} placeholderText={'Enter Fee'} /> */}
        </View>
        <View
          style={[
            {
              flexDirection: 'row',
              width: wp(90),
              alignSelf: 'center',
              justifyContent: 'space-between',
              // marginTop: AppStyles.globalPads.all,
            },
          ]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            onPress={cancel}
            align={'center'}
            color={AppStyles.color.white}
            title={'Cancel'}
            fontSize={AppStyles.fontSize.normalSmall}
          />
          <CustomButton
            onPress={() => updatePassword()}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Save'}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </View>
    );
  };

  const checkStatus = async () => {
    const optionalConfigObject = {
      title: 'Authentication Required', // Android
      imageColor: '#e00606', // Android
      imageErrorColor: '#ff0000', // Android
      sensorDescription: 'Touch sensor', // Android
      sensorErrorDescription: 'Failed', // Android
      cancelText: 'Cancel', // Android
      fallbackLabel: 'Show Passcode', // iOS (if empty, then label is hidden)
      unifiedErrors: false, // use unified error messages (default false)
      passcodeFallback: false, // use unified error messages (default false)
      // passcodeFallback: false // if true is passed, itwill allow isSupported to return an error if the device is not enrolled in touch id/face id etc. Otherwise, it will just tell you what method is supported, even if the user is not enrolled.  (default false)
    };
    // console.log('hehe', TouchID?.isSupported(optionalConfigObject));
    TouchID?.isSupported(optionalConfigObject)
      .then(biometryType => {
        console.log(biometryType, 'check');
      })
      .catch(err => {
        console.log(err, 'error');
      });

    await TouchID?.isSupported(optionalConfigObject)
      .then(biometryType => {
        console.log(biometryType);
        // setTouchFlag(true);

        // Success code
        if (biometryType === 'FaceID') {
          console.log('FaceID is supported.');
          // setTouchFlag(true);
          // Alert.alert("Ho raha")
        } else {
          console.log('TouchID is supported.');
          // setTouchFlag(true);
        }
      })
      .catch(error => {
        // Failure code
        console.log(error);
      });
  };

  const naviagteToSelfFilled = () => {
    refRBSheet1.current.close();
    navigation.navigate('Walk-in');
  };

  return (
    <Layout style={{flex: 1}}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SubViews type={'avatar'} title={userName} />

        <SubViews
          marginT
          type={'phone'}
          flag
          text={
            '+92 ' +
            number?.substring(0, 3) +
            ' ' +
            number?.substring(3, 6) +
            ' ' +
            number?.substring(6, number?.length)
          }
          title={'Phone'}
        />

        <SubViews
          type={'user'}
          title={'Personal Profile'}
          marginT
          onPress={() => {
            navigation.navigate('ProfileScreens');
          }}
        />
        {/* <SubViews
          marginT
          onPress={() => {
            setType('SecPhone');
            refRBSheet.current.open();
          }}
          iconName={'edit'}
          type={'phone'}
          flag
          text={'Add a Secondary number'}
          title={'Secondary Phone'}
        /> */}

        {/* <SubViews
          marginT
          iconName={'edit'}
          type={'lock'}
          flag
          text={'Change Your Pin Code'}
          title={'Pin Code'}
          onPress={() => {
            setType('PinCode');
            refRBSheet.current.open();
          }}
        /> */}
        {role === 'Doctor' ? (
          <>
            <SubViews
              onPress={() => {
                navigation.navigate('SettingFee');
              }}
              marginT
              iconName={'arrow'}
              type={'payments'}
              flag
              text={'Manage OPD And Addtl Fees'}
              title={'Fees'}
            />
              <SubViews
              onPress={() => {
                navigation.navigate('MyMedicines');
              }}
              marginT
              iconName={'pill'}
              type={'pill'}
              flag
              text={'Track And Manage Your Medicine'}
              title={'My Medicine(s)'}
            />
            <SubViews
              onPress={() => {
                navigation.navigate('SettingClinicTime');
              }}
              marginT
              iconName={'arrow'}
              type={'clock'}
              flag
              text={'Manage Clinic Time'}
              title={'Clinic Times'}
            />
            <SubViews
              marginT
              iconName={'switch'}
              type={'calendar'}
              flag
              value={appointmentSwitch}
              text={'Manage patient schedules'}
              title={'Appointment'}
              onPress={val => {
                if (appointmentSwitch) {
                  console.log(false);
                  apptManage(false);
                  setShowManageApp(false);
                } else {
                  console.log(true);

                  apptManage(true);
                  setShowManageApp(true);
                }
              }}
            />
            {appointmentSwitch ? (
              <View style={styless.enableAppointment}>
                <TouchableOpacity
                  onPress={() => setShowManageApp(!showManageApp)}
                  style={styless.row}>
                  <Text
                    style={[
                      styles.t1,
                      {
                        paddingLeft: 0,
                        fontFamily: AppStyles.fontTypes.semiBold,
                        fontSize: AppStyles.fontSize.normal,
                      },
                    ]}>
                    Manage Appointment
                  </Text>
                  <Feather
                    name={showManageApp ? 'chevron-right' : 'chevron-down'}
                    size={moderateScale(20)}
                  />
                </TouchableOpacity>
                {showManageApp && (
                  <View>
                    <Text
                      style={[
                        styles.t1,
                        {
                          marginTop: moderateScale(10),
                          paddingLeft: 0,
                          fontFamily: AppStyles.fontTypes.semiBold,
                          fontSize: AppStyles.fontSize.normal,
                        },
                      ]}>
                      Duration Per Patient
                    </Text>
                    <View
                      style={{
                        marginLeft: -moderateScale(20),
                        marginTop: -moderateScale(15),
                        width: '112%',
                      }}>
                      <FormInput
                        placeholderText={
                          settingsData?.appointmentDuration
                            ? settingsData?.appointmentDuration?.toString()
                            : 'Duration'
                        }
                        onChangeText={text => {
                          const valid = /^\d*$/.test(text);
                          if (valid) {
                            console.log(valid, 'valid');
                            setDuration(text);
                          }
                        }}
                        labelValue={duration}
                        max={3}
                        keyboardType={'number-pad'}
                        rightText={'Minutes'}
                      />
                    </View>

                    <Text style={styless.session}>
                      Session time per patient
                    </Text>

                    <SelectAppointment
                      AppointmentText={'Single Appointment'}
                      onPressBox={() => pressed('single')}
                      text={
                        'Allows only one (1) appointment booking per available slot.'
                      }
                      boxViewStyle={{
                        backgroundColor: singleAppt
                          ? AppStyles.color.bluePrimary
                          : 'white',
                        borderColor: singleAppt
                          ? AppStyles.color.bluePrimary
                          : '#838799',
                      }}
                      isSelected={
                        singleAppt ? AppStyles.color.bluePrimary : 'white'
                      }
                    />

                    <SelectAppointment
                      AppointmentText={'Overlap Appointment'}
                      onPressBox={() => pressed('overlap')}
                      text={
                        'Allows max of two (2) appointments per available slot.'
                      }
                      boxViewStyle={{
                        backgroundColor: overlapAppt
                          ? AppStyles.color.bluePrimary
                          : 'white',
                        borderColor: overlapAppt
                          ? AppStyles.color.bluePrimary
                          : '#838799',
                      }}
                      isSelected={
                        overlapAppt ? AppStyles.color.bluePrimary : 'white'
                      }
                    />

                    {/* <SelectAppointment
                      AppointmentText={'Multi Appointment'}
                      onPressBox={() => pressed('multi')}
                      text={
                        'Allows multiple appointments per available slot. No Restrictions.'
                      }
                      boxViewStyle={{
                        backgroundColor:
                          multiAppt === 3
                            ? AppStyles.color.bluePrimary
                            : 'white',
                        borderColor: multiAppt
                          ? AppStyles.color.bluePrimary
                          : '#838799',
                      }}
                      isSelected={
                        multiAppt ? AppStyles.color.bluePrimary : 'white'
                      }
                    /> */}

                    <SwitchSms
                      title={'Follow Up'}
                      message={
                        'Enabling this feature allows you to assign follow up slot to patients in the manage clinic window.'
                      }
                      value={followUp}
                      onValueChange={followSwitch}
                    />
                    <TouchableOpacity onPress={() => apptManage(true)}>
                      <Text style={[styles.t1, styless.savebtn]}>Save</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ) : null}
            <SubViews
              onPress={() => {
                navigation.navigate('SMSStack');
              }}
              marginT
              iconName={'arrow'}
              type={'email-outline'}
              flag
              text={'Manage SMS and Subscription'}
              title={'Manage SMS'}
            />
            {/* <SubViews
              onPress={() => {
                setNotiData({
                  title: 'Alert',
                  text: 'Are you sure you want to switch to walk-in patient account?',
                  icon: 'exclamation-thick',
                  buttonText: 'Confirm',
                });
                refRBSheet1.current.open();
              }}
              marginT
              iconName={'arrow'}
              type={'user-follow'}
              flag
              text={
                'Conveniently manage your patient in-flow with self queue registration'
              }
              title={'Walk-in Patient'}
            /> */}

            <SubViews
              onPress={() => {
                navigation.navigate('AssignRole');
              }}
              marginT
              iconName={'arrow'}
              type={'users'}
              flag
              // text={
              //   // 'Conveniently manage your patient in-flow with self queue registration'
              // }
              title={'Assign Role'}
            />
            <SubViews
              marginT
              iconName={'switch'}
              type={'lock'}
              flag
              value={face}
              text={'Enable Auto Authentication'}
              title={'Biometric Authentication'}
              onPress={val => {
                setFace(!face);
                dispatch(setFaceId(!face));
                console.log(faceID);
                console.log(faceID, 'updated');
              }}
            />
          </>
        ) : null}

        <CustomButton
          textColor={AppStyles.color.danger}
          color={AppStyles.color.white}
          title={'Logout'}
          marginB={20}
          Width={'90%'}
          align={'center'}
          borderColor={AppStyles.color.greyoutline}
          marginT={hp(3)}
          Height={50}
          onPress={logOut}
          fontSize={AppStyles.fontSize.normalSmall}
        />
      </ScrollView>
      <RBSheet
        ref={refRBSheet}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        animationType="fade"
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height: moderateScale(300),
          },
        }}>
        <ScrollView
          contentContainerStyle={{paddingBottom: 100}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={'handled'}>
          {type == 'Phone'
            ? PhoneInput(
                () => {
                  refRBSheet.current.close();
                },
                () => {},
                'Edit Phone',
              )
            : type == 'SecPhone'
            ? PhoneInput(
                () => {
                  refRBSheet.current.close();
                },
                () => {},
                'Edit Secondary Phone',
              )
            : type == 'PinCode'
            ? PinCode(
                () => {
                  refRBSheet.current.close();
                },
                () => {},
                'Edit Pin Code',
              )
            : null}
        </ScrollView>
      </RBSheet>

      <RBSheet
        ref={refRBSheet1}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        // ?dragFromTopOnly={true}
        animationType="fade"
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height: moderateScale(240),
          },
        }}>
        <ScrollView contentContainerStyle={{paddingBottom: moderateScale(60)}}>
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
                borderRadius: moderateScale(48 / 2),
                backgroundColor: AppStyles.color.bluePrimary3,
                minWidth: moderateScale(48),
                minHeight: moderateScale(48),
                justifyContent: 'center',
                marginVertical: moderateScale(8),
              }}>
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
            <Text
              style={[
                styles.textSmall,
                {
                  fontSize: AppStyles.fontSize.normalSmall,
                  paddingHorizontal: AppStyles.globalPads.all,
                  paddingTop: moderateScale(10),
                  paddingBottom: moderateScale(15),
                  color: AppStyles.color.placeholder,
                  alignItems: 'flex-start',
                  lineHeight: moderateScale(20),
                },
              ]}>
              {notiData?.text}
            </Text>
          </View>

          <View
            style={[
              {
                flexDirection: 'row',
                width: '90%',
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: moderateScale(5),
              },
            ]}>
            <CustomButton
              borderColor={AppStyles.color.greyoutline}
              Width={windowWidth * 0.42}
              textColor={AppStyles.color.bluePrimary}
              align={'center'}
              color={AppStyles.color.white}
              onPress={() => {
                refRBSheet1.current.close();
              }}
              title={'Cancel'}
              fontSize={AppStyles.fontSize.normalSmall}
            />

            <CustomButton
              MarginL={AppStyles.globalPads.all}
              Width={windowWidth * 0.42}
              align={'center'}
              title={notiData?.buttonText}
              onPress={naviagteToSelfFilled}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          </View>
        </ScrollView>
      </RBSheet>
    </Layout>
  );
};

export default SettingsScreen;

const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    alignSelf: 'center',
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    borderBottomEndRadius: 0,
  },
  cardin1: {
    width: '70%',
    height: '50%',
  },
  cardMain: {
    width: wp(90),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    marginHorizontal: wp(2),
    marginVertical: hp(2),
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(20),
    alignSelf: 'center',
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(25),
    alignSelf: 'center',
    flexDirection: 'row',
  },
  enableAppointment: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: AppStyles.globalPads.all,
    marginBottom: moderateScale(15),
    borderRadius: moderateScale(8),
    paddingHorizontal: AppStyles.globalPads.all,
    paddingVertical: verticalScale(10),
  },
  manage: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  time: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F6F7F9',
    paddingHorizontal: moderateScale(15),
    borderRadius: moderateScale(8),
    paddingVertical:
      Platform.OS === 'ios' ? moderateScale(10) : moderateScale(5),
    marginVertical: moderateScale(5),
  },
  minutes: {
    color: '#BBBFCC',
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
  input: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    width: '80%',
  },
  session: {
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
  },
  savebtn: {
    alignSelf: 'center',
    marginTop: moderateScale(20),
    paddingLeft: 0,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.bluePrimary,
    marginBottom: moderateScale(5),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
