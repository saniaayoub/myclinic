import {useIsFocused} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import Header from '../../../components/Header';
import Message from '../../../components/Messages';
import WelcomeText from '../../../components/WelcomeText';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import useDoctorDashboard from '../../../hooks/useDoctorDashboard';
import {setLoader} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';

const HomeScreen1 = ({navigation}) => {
  const dispatch = useDispatch();
  const {userName, clinicDetails, notificationData, settingsData} = useSelector(
    state => state.auth,
  );
  const api = useApi();
  const refRBSheet = useRef();
  const isFocused = useIsFocused();
  const doctorClinic = useDoctorClinic('current');
  const doctorDashboard = useDoctorDashboard();
  const [paid, setPaid] = useState(null);
  const [unpaid, setUnPaid] = useState(null);

  useEffect(() => {
    getpaidSubs();
    getUnpaidSubs();
  }, []);

  useEffect(() => {
    doctorDashboard.fetch();
  }, [clinicDetails]);

  useEffect(() => {
    if (isFocused) {
      doctorDashboard.fetch();
      doctorClinic.session.fetch();
    }
  }, [isFocused]);

  const logOut = () => {
    api.logout();
  };

  const getUnpaidSubs = () => {
    dispatch(setLoader(true));
    api
      .getUnPaidSubscription()
      .then(res => {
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
        setPaid(res?.data?.body?.rows[0]);
      })
      .catch(err => {
        dispatch(setLoader(false));
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const LogoutPopUp = data => {
    return (
      <View>
        <View
          style={[
            {
              backgroundColor: AppStyles.color.white,
              alignItems: 'center',
              width: wp(100),
              alignSelf: 'baseline',
            },
          ]}>
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(48 / 2),
              backgroundColor: AppStyles.color.bluePrimary3,
              width: moderateScale(48),
              height: moderateScale(48),
              justifyContent: 'center',
              marginVertical: moderateScale(5),
            }}>
            <MaterialCommunityIcons
              name={data?.icon}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
              style={{marginLeft: moderateScale(5)}}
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
            {data?.title}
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
            {data?.description}
          </Text>
        </View>

        <View style={styles.buttonView}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            textColor={AppStyles.color.bluePrimary}
            color={AppStyles.color.white}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Cancel'}
            onPress={() => {
              refRBSheet.current.close();
            }}
            fontSize={AppStyles.fontSize.normalSmall}
          />
          <CustomButton
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Confirm'}
            onPress={() => {
              logOut();
            }}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </View>
    );
  };

  const TrialMsg = () => {
    // console.log(moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1);
    return moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1 <=
      15 ? (
      <View
        style={[
          {
            marginVertical: moderateScale(10),
            borderRadius: 8,
            flexDirection: 'row',
            borderWidth: 1,
            padding: AppStyles.globalPads.all - 10,
            justifyContent: 'center',
            width: '100%',
            // marginVertical: moderateScale(15),
            borderColor: AppStyles.color.greyoutline,
          },
        ]}>
        <View
          style={[
            {
              width: '60%',
              flexDirection: 'row',
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              marginHorizontal: moderateScale(10),
            },
          ]}>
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
          <Text
            style={[
              {
                fontFamily: AppStyles.fontTypes.regular,
                color: AppStyles.color.placeholder,
                textAlign: 'left',
                paddingLeft: wp(2),
                fontSize: AppStyles.fontSize.normalSmall,
              },
            ]}>
            Trial period valid till{' '}
            {moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1}{' '}
            day(s)
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Subscriptions');
          }}
          style={[
            {
              width: '35%',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              alignItems: 'flex-start',
            },
          ]}>
          <Text
            style={[
              styles.t1,
              {
                color: AppStyles.color.bluePrimary,
                textAlign: 'center',
                fontFamily: AppStyles.fontTypes.semiBold,
                fontSize: AppStyles.fontSize.normal,
              },
            ]}>
            Subscribe
          </Text>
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
      <View
        style={[
          {
            marginVertical: moderateScale(10),
            borderRadius: 8,
            flexDirection: 'row',
            borderWidth: 1,
            padding: AppStyles.globalPads.all - 10,
            justifyContent: 'center',
            width: '100%',
            // marginVertical: moderateScale(15),
            borderColor: AppStyles.color.greyoutline,
          },
        ]}>
        <View
          style={[
            {
              width: '60%',
              flexDirection: 'row',
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              marginHorizontal: moderateScale(10),
            },
          ]}>
          <Octicons
            name={'dot-fill'}
            size={moderateScale(18)}
            color={color}
            style={{
              marginTop: moderateScale(4),
            }}
          />
          <Text
            style={[
              {
                fontFamily: AppStyles.fontTypes.regular,
                color: AppStyles.color.placeholder,
                textAlign: 'left',
                paddingLeft: wp(2),
                fontSize: AppStyles.fontSize.normalSmall,
              },
            ]}>
            {msg}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            navigation.navigate('SmsStack');
          }}
          style={[
            {
              width: '35%',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              alignItems: 'flex-start',
            },
          ]}>
          <Text
            style={[
              styles.t1,
              {
                color: AppStyles.color.bluePrimary,
                textAlign: 'center',
                fontFamily: AppStyles.fontTypes.semiBold,
                fontSize: AppStyles.fontSize.normal,
              },
            ]}>
            {btnText}
          </Text>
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
  const va = 159999984;
  const SmsSubscriptionMsg = () => {
    let today = new Date();
    let notSubscribed =
      clinicDetails[0]?.smsSubscriptionEnd === '0001-01-01T00:00:00';
    // let expiry = new moment(clinicDetails[0]?.smsSubscriptionEnd).format(
    //   'DD MMM YYYY',
    // );
    let expiry = new Date(clinicDetails[0]?.smsSubscriptionEnd);
    // console.log(clinicDetails[0]?.smsSubscriptionEnd, 'expiry');

    let condition = settingsData?.smsIsAuto && expiry < today;
    // console.log(
    //   condition,
    //   expiry,
    //   'dataa',
    //   today,
    //   clinicDetails[0]?.smsSubscriptionEnd < today,
    // );

    let remainingCount =
      clinicDetails[0].assignedNoOfSMS - clinicDetails[0].consumedNoOfSMS;
    let condition2 = settingsData?.smsIsAuto && remainingCount <= 15;
    // console.log(condition2, remainingCount, 'dataa');

    let condition3 = !condition && remainingCount <= 5;
    // console.log(condition3, remainingCount, 'dataa');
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
  return (
    <Layout style={{flex: 1}}>
      <Header
        navigation={navigation}
        onLogout={() => {
          refRBSheet.current.open();
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: moderateScale(120)}}>
        <WelcomeText tag={`${clinicDetails[0]?.title}. `} userName={userName} />
        <View key={1} style={[styles.container, {height: windowHeight - 200}]}>
          <View
            style={[
              styles.docProfileCon,
              {
                width: '100%',
                marginTop: 0,
                marginBottom: AppStyles.globalPads.all,
                padding: AppStyles.globalPads.all,
                paddingTop: moderateScale(10),
              },
            ]}>
            <View>
              {paid ? <TrialMsg /> : null}

              {/* {clinicDetails[0]?.assignedNoOfSMS > 0 ? (
                <TrialMsgFormsgs />
              ) : null} */}
              {settingsData?.smsIsAuto && <SmsSubscriptionMsg />}

              {!doctorDashboard?.data ? (
                <Message pad mess={'No Active Session'} />
              ) : (
                <View
                  style={[
                    styles.tokenCon,
                    {
                      width: '100%',
                      paddingHorizontal: 0,
                      paddingVertical:
                        Platform.OS === 'ios'
                          ? moderateScale(15)
                          : moderateScale(10),
                      marginBottom: moderateScale(15),
                      marginTop: moderateScale(10),
                      borderColor: AppStyles.color.lightpurple,
                      backgroundColor: AppStyles.color.inputbg2,
                    },
                  ]}>
                  <View style={[styles.tok1, {width: '55%'}]}>
                    <Text
                      style={[
                        styles.H2,
                        {
                          textAlign: 'left',
                          fontSize: AppStyles.fontSize.HSmall,
                        },
                      ]}>
                      Token Number
                    </Text>
                    <Text
                      style={[
                        styles.t1,
                        {
                          fontSize: AppStyles.fontSize.normalSmall,
                          color: AppStyles.color.placeholder,
                          marginTop:
                            Platform.OS === 'ios'
                              ? moderateScale(10)
                              : moderateScale(5),
                          marginBottom:
                            Platform.OS === 'android'
                              ? moderateScale(10)
                              : moderateScale(5),
                        },
                      ]}>
                      {doctorDashboard?.data?.dashboard[0]?.patientsUnchecked}{' '}
                      Patients Remaining
                    </Text>
                  </View>

                  <View style={[styles.tok1, {width: '45%'}]}>
                    <Text
                      style={[
                        styles.H2,
                        {
                          textAlign: 'center',
                          fontSize: AppStyles.fontSize.HSmall,
                        },
                      ]}>
                      {doctorDashboard?.data?.dashboard[0]?.patientsChecked}/
                      {`${
                        doctorDashboard?.data?.dashboard[0]?.patientsChecked +
                        doctorDashboard?.data?.dashboard[0]?.patientsUnchecked
                      }`}
                    </Text>
                    <Text
                      style={[
                        styles.t1,
                        {
                          textAlign: 'center',
                          fontFamily: AppStyles.fontTypes.semiBold,
                          fontSize: AppStyles.fontSize.normal,
                          marginTop:
                            Platform.OS === 'ios'
                              ? moderateScale(10)
                              : moderateScale(5),
                        },
                      ]}>
                      Rs. {/* {va?.toLocaleString()} */}
                      {doctorDashboard?.data?.dashboard[0]?.patientPayments?.toLocaleString()}
                    </Text>
                  </View>
                </View>
              )}
              <View
                style={{
                  alignItems: 'center',
                }}>
                <View
                  style={[
                    styles.manageMeneu,
                    {
                      // height: null,
                      alignSelf: 'center',
                      marginLeft: -wp(2),
                    },
                  ]}>
                  <View style={styles.manageMeneuCon}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate(
                          'ManageClinicStack',
                          // 'Smsbundles',
                          // 'SubscriptionPlan',
                          {
                            screen: 'QueueStack',
                            // screen: 'manageClinic',
                            params: {
                              active: doctorClinic?.session?.data?.isActive,
                            },
                          },
                        )
                      }>
                      <Image
                        style={styles.imgMenu}
                        resizeMode="cover"
                        source={require('../../../assets/images/mcimage.png')}
                      />
                      <Text
                        style={[
                          styles.H2,
                          {
                            marginTop: moderateScale(8),
                            fontSize: AppStyles.fontSize.normalSmall,
                          },
                        ]}>
                        Manage Clinic
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.manageMeneuCon}>
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate('StatisticsStack');
                        // linkTest()
                      }}>
                      <Image
                        style={styles.imgMenu}
                        resizeMode="cover"
                        source={require('../../../assets/images/stimage.png')}></Image>

                      <Text
                        style={[
                          styles.H2,
                          {
                            marginTop: moderateScale(8),
                            fontSize: AppStyles.fontSize.normalSmall,
                          },
                        ]}>
                        Statistics
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                  style={[
                    styles.manageMeneu,
                    {
                      alignSelf: 'center',
                      marginLeft: -wp(2),
                    },
                  ]}>
                  <View style={styles.manageMeneuCon}>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('PatientStack')}>
                      <Image
                        style={styles.imgMenu}
                        resizeMode="cover"
                        source={require('../../../assets/images/patientsimage.png')}></Image>
                      <Text
                        style={[
                          styles.H2,
                          {
                            marginTop: moderateScale(8),
                            fontSize: AppStyles.fontSize.normalSmall,
                          },
                        ]}>
                        Patients
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {clinicDetails[0]?.isAppointment ? (
                    <View style={styles.manageMeneuCon}>
                      <TouchableOpacity
                        onPress={() => {
                          // navigation.navigate('FollowUps')
                          navigation.navigate('Appointments', {
                            // screen: 'addAppointments',
                            screen: 'Appointment',
                          });
                        }}>
                        <Image
                          style={styles.imgMenu}
                          resizeMode="cover"
                          source={require('../../../assets/images/followup.png')}></Image>
                        <Text
                          style={[
                            styles.H2,
                            {
                              marginTop: moderateScale(8),
                              fontSize: AppStyles.fontSize.normalSmall,
                            },
                          ]}>
                          Appointments
                        </Text>
                      </TouchableOpacity>
                    </View>
                  ) : null}

                  {/* <View style={styles.manageMeneuCon}>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('AssignRole')}>
                      <Image
                        style={styles.imgMenu}
                        resizeMode="cover"
                        source={require('../../../assets/images/asimage.png')}></Image>

                      <Text
                        style={[
                          styles.H2,
                          {
                            marginTop: moderateScale(8),
                            fontSize: AppStyles.fontSize.normalSmall,
                          },
                        ]}>
                        Assign Role
                      </Text>
                    </TouchableOpacity>
                  </View> */}
                </View>
                {/* <View style={styles.manageMeneuCon}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate(
                        'ManageClinicStack',
                        // 'Smsbundles',
                        // 'SubscriptionPlan',
                        {
                          screen: 'Queue',
                          params: {
                            active: doctorClinic?.session?.data?.isActive,
                          },
                        },
                      )
                    }>
                    <Image
                      style={styles.imgMenu}
                      resizeMode="cover"
                      source={require('../../../assets/images/followup.png')}></Image>
                    <Text
                      style={[
                        styles.H2,
                        {
                          marginTop: moderateScale(8),
                          fontSize: AppStyles.fontSize.normalSmall,
                        },
                      ]}>
                      Queue
                    </Text>
                  </TouchableOpacity>
                </View> */}
                {/* {clinicDetails[0]?.isFollowUp ? ( */}
                <View
                  style={[
                    styles.manageMeneu,
                    {
                      marginLeft: -wp(2),
                    },
                  ]}>
                  {/* {clinicDetails[0]?.isFollowUp ? ( */}
                  {/* <View style={styles.manageMeneuCon}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('ManageClinicStack', {
                          screen: 'PatientAuto',
                        })
                      }>
                      <Image
                        style={styles.imgMenu}
                        resizeMode="cover"
                        source={require('../../../assets/images/followup.png')}></Image>
                      <Text
                        style={[
                          styles.H2,
                          {
                            marginTop: moderateScale(8),
                            fontSize: AppStyles.fontSize.normalSmall,
                          },
                        ]}>
                        Self Filled
                      </Text>
                    </TouchableOpacity>
                  </View> */}
                  {/* ) : null} */}
                </View>
                {/* ) : null} */}
              </View>
            </View>
          </View>
        </View>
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
            borderTopLeftRadius: moderateScale(20),
            borderTopRightRadius: moderateScale(20),
            height: moderateScale(240),
          },
        }}>
        {LogoutPopUp({
          title: 'Logout',
          icon: 'logout',
          description: 'Are you sure you wan to Logout?',
        })}
      </RBSheet>
    </Layout>
  );
};

export default HomeScreen1;
