import {useIsFocused} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  BackHandler,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {FAB, Switch} from 'react-native-paper';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import Ellipse from '../../../assets/images/Ellipse.svg';
import Ellipse2 from '../../../assets/images/Ellipse2.svg';
import CustomButton from '../../../components/Button';
import Header from '../../../components/Header';
import WelcomeText from '../../../components/WelcomeText';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import useGetClinicDashboard from '../../../hooks/useGetClinicDashboard';
import {windowWidth} from '../../../utils/Dimensions';
import Swiping from './Swipe2';
import History from './historyList';
import {
  setAccessToken,
  setClinic,
  setIndex,
  setLoader,
  setNotiFunction,
  setNotificationData,
  setRefreshToken,
  setRole,
  setSettingsData,
  setUserName,
} from '../../../redux/actions';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PAManageClinic = ({navigation, route}) => {
  const dispatch = useDispatch();
  const {
    sendNextData,
    userName,
    index,
    notificationData,
    number,
    pin,
    role,
    clinicDetails,
    ph,
    accessToken,
  } = useSelector(state => state.auth);
  const api = useApi();
  const isFocused = useIsFocused();
  const clinicDashboard = useGetClinicDashboard(toggle);
  const doctorClinic = useDoctorClinic(mode);
  const [toggle, setToggle] = useState(
    doctorClinic?.session?.data?.isActive ? true : false,
  );

  const refRBSheet = useRef();
  const refRBSheet1 = useRef();
  const [rbTitle, setRbTitle] = useState('');
  const [rbText, setRbText] = useState('');
  const [rbFunc, setRbFunc] = useState(null);
  const [mode, setMode] = useState('current');
  const [history, setHistory] = useState([]);
  const [count, setCount] = useState(0);
  const [disable, setDisable] = useState(false);
  const [rbIcon, setRbIcon] = useState('');
  useEffect(() => {
    if (index) {
      getData(index);
    } else {
      getData(0);
    }
  }, []);

  useEffect(() => {
    getCount();
  }, [history, doctorClinic?.queue?.currentPatient, doctorClinic?.queue?.data]);

  useEffect(() => {
    if (index === 0 || index) {
      setTimeout(() => {
        dispatch(setNotiFunction(notificationFunc));
      }, 3000);
    }
  }, [index]);

  useEffect(() => {
    const onBackPress = () => {
      BackHandler.exitApp();
    };
    BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () =>
      BackHandler.removeEventListener('hardwareBackPress', onBackPress);
  }, []);

  useEffect(() => {
    if (clinicDetails?.length && notificationData && accessToken) {
      console.log('for notification');
      getHistory(index);
      doctorClinic?.session?.fetch();
    }
  }, [accessToken]);

  useEffect(() => {
    console.log('index', index, 'newew');
    getHistory(index);
    doctorClinic?.session?.fetch();
  }, [index]);

  useEffect(() => {
    clinicDashboard.fetch();
    getHistory(index);
    setToggle(doctorClinic?.session?.data?.isActive);
  }, []);

  useEffect(() => {
    if (isFocused) {
      doctorClinic.session.fetch();
    }
  }, [isFocused]);

  useEffect(() => {
    getHistory(index);
  }, [mode]);

  const getData = i => {
    dispatch(setIndex(i));
  };

  const getHistory = i => {
    console;
    dispatch(setLoader(true));
    console.log('hiis', i, index, clinicDetails[i]?.clinicID);

    api
      .getPatientQueueChecked({clinicID: clinicDetails[i]?.clinicID})
      .then(res => {
        console.log(res?.data?.body?.patientQueue, 'history get');
        setHistory(res?.data?.body?.patientQueue);
        setDisable(false);
      })
      .catch(err => {
        console.log(err, 'errr');
        setHistory([]);
        if (err?.response?.status === 403) {
          setDisable(true);
          console.log(err?.response?.data?.header?.msg, 'history');
          Alert.alert(err?.response?.data?.header?.msg);
          setHistory([]);
        }
        if (err?.response?.status === 403) {
          // navigation.navigate('Login');
        }
        api.sessionTimeOut(err);
        dispatch(setLoader(false));
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const notificationFunc = notificationData => {
    console.log('npt', notificationData);
    if (notificationData?.id === 17) {
      loginDetails();
    }
    if (notificationData?.id == 13 || notificationData?.id == 14) {
      loginDetails(notificationData);
    } else {
      doctorClinic.session.fetch();
      getHistory(index);
    }
    if (notificationData?.id == 4) {
      setHistory([]);
    }
  };

  const loginDetails = async notificationData => {
    dispatch(setLoader(true));
    await api
      .refresh()
      .then(response => {
        // console.log(
        //   response?.data?.body?.accessToken,
        //   response?.data?.body?.refreshToken,
        //   response?.data?.body?.clinicData,
        //   'new dataa',
        // );

        dispatch(setClinic(response?.data?.body?.clinicData));
        dispatch(setAccessToken(response?.data?.body?.accessToken));
        dispatch(setRefreshToken(response?.data?.body?.refreshToken));
        dispatch(setSettingsData(response?.data?.body?.settingsData));

        AsyncStorage.setItem(
          'clinicData',
          JSON.stringify(response?.data?.body?.clinicData),
        );
        AsyncStorage.setItem(
          'settingsData',
          JSON.stringify(response?.data?.body?.settingsData),
        );
        AsyncStorage.setItem(
          'accessToken',
          JSON.stringify(response?.data?.body?.accessToken),
        );

        AsyncStorage.setItem(
          'refreshToken',
          JSON.stringify(response?.data?.body?.refreshToken),
        );
        // if (notificationData?.id === 14) {
        //   dispatch(setIndex(0));
        // } else {
        //   doctorClinic.session.fetch();
        //   getHistory(0);
        // }

        // setTimeout(() => {
        //   dispatch(setIndex(0));
        //   // doctorClinic.session.fetch();
        //   // getHistory(notificationData?.id == 14 ? 0 : index);
        // }, 2000);
      })
      .catch(err => {
        console.log(err, 'err');
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };
  const getCount = () => {
    let curr = doctorClinic?.queue?.currentPatient ? 1 : 0;
    let queueDataLength = doctorClinic?.queue?.data?.length || 0;
    let historyLength = history?.length || 0;

    let countt = queueDataLength + historyLength + curr;

    console.log(
      curr,
      queueDataLength,
      historyLength,
      doctorClinic?.queue?.currentPatient,
      countt,
    );
    setCount(countt);
  };
  // const getCount = () => {
  //   let curr = doctorClinic?.queue?.currentPatient ? 1 : 0;
  //   let countt = doctorClinic?.queue?.data?.length + history?.length+curr  ;
  //   console.log(curr,doctorClinic?.queue?.data?.length,history?.length,doctorClinic?.queue?.currentPatient,countt)
  //   setCount(countt);
  // };

  const AddFees = ({patientOPDDetail}) => {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View
          style={{
            flexDirection: 'row',
            alignSelf: 'flex-start',
            justifyContent: 'flex-start',
            marginLeft: wp(2),
            marginTop: hp(1),
            flexWrap: 'wrap',
            paddingBottom: moderateScale(10),
          }}>
          {patientOPDDetail?.map((e, i) => {
            return (
              <View>
                <TouchableOpacity
                  style={[{justifyContent: 'center', alignContent: 'center'}]}>
                  <View
                    style={{
                      borderRadius: 25,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingRight: moderateScale(10),
                      borderWidth: 1,
                      borderColor: 'rgba(0,0,0,0.1)',
                      paddingTop: Platform.OS === 'ios' ? moderateScale(5) : 0,
                      paddingBottom:
                        Platform.OS === 'ios'
                          ? moderateScale(5)
                          : moderateScale(3),
                      marginLeft: windowWidth * 0.01,
                    }}>
                    {e?.serviceName == 'OPD' ? (
                      <Ellipse2
                        width={moderateScale(10)}
                        height={moderateScale(10)}
                        style={{
                          marginLeft: moderateScale(10),
                          marginRight: moderateScale(5),
                        }}
                      />
                    ) : (
                      <Ellipse
                        width={moderateScale(10)}
                        height={moderateScale(10)}
                        style={{
                          marginLeft: moderateScale(10),
                          marginRight: moderateScale(5),
                        }}
                      />
                    )}
                    <Text
                      style={[
                        styles.textSmall,
                        {
                          color: AppStyles.color.placeholder,
                          verticalAlign: 'middle',
                          textAlign: 'center',
                        },
                      ]}>
                      {' '}
                      {e?.serviceName}
                    </Text>
                    <Text
                      style={[
                        styles.textSmall,
                        {color: AppStyles.color.placeholder},
                      ]}>
                      {' '}
                      ({e?.serviceFees?.toLocaleString()})
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </ScrollView>
    );
  };

  const logOut = () => {
    api.logout();
  };

  const LogoutRBSheet = notificationData => {
    return (
      <View style={{flex: 1}}>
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
              backgroundColor: AppStyles.color.greyoutline,
              width: moderateScale(30),
              height: moderateScale(3),
              marginVertical: moderateScale(10),
              borderRadius: moderateScale(5),
            }}></View>
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(48 / 2),
              backgroundColor: AppStyles.color.bluePrimary3,
              minWidth: moderateScale(48),
              minHeight: moderateScale(48),
              justifyContent: 'center',
              marginVertical: moderateScale(5),
            }}>
            <MaterialCommunityIcons
              name={notificationData?.icon}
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
            {notificationData?.title}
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
            {notificationData?.description}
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
              refRBSheet1.current.close();
            }}
            fontSize={AppStyles.fontSize.normalSmall}
          />
          <CustomButton
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Confirm'}
            onPress={logOut}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </View>
    );
  };

  const RenderAlert = () => {
    return (
      <View style={{flex: 1}}>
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
              name={'trash-can-outline'}
              size={moderateScale(24)}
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
            {rbTitle}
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
            {rbText}
          </Text>
        </View>

        <View style={styles.buttonView}>
          <CustomButton
            Width={windowWidth * 0.42}
            borderColor={AppStyles.color.greyoutline}
            align={'center'}
            color={AppStyles.color.white}
            onPress={() => {
              refRBSheet.current.close();
            }}
            title={'Cancel'}
          />
          <CustomButton
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Continue'}
            onPress={() => {
              rbFunc();
              refRBSheet.current.close();
            }}
          />
        </View>
      </View>
    );
  };

  const CurrentPatient = data => {
    return (
      <View style={[styless.currentCard, {paddingRight: moderateScale(15)}]}>
        <View
          style={{
            flexDirection: 'row',
            marginBottom: hp(2),
          }}>
          <View
            style={{
              width: '60%',
              alignSelf: 'flex-start',
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              paddingLeft: AppStyles.globalPads.all,
              paddingTop: AppStyles.globalPads.top - moderateScale(5),
            }}>
            <Text
              style={[
                styles.t1,
                {
                  fontFamily: AppStyles.fontTypes.semiBold,
                  fontSize: AppStyles.fontSize.HSmall,
                  paddingLeft: 0,
                },
              ]}>
              {data?.patientName}
            </Text>
          </View>
          <View
            style={{
              width: '40%',
              paddingTop: AppStyles.globalPads.top - moderateScale(5),
              alignItems: 'flex-end',
              paddingRight:
                Platform.OS === 'ios'
                  ? AppStyles.globalPads.onlyRight
                  : AppStyles.globalPads.onlyRight - moderateScale(10),
            }}>
            <View
              style={{
                flexDirection: 'row',
              }}>
              <MaterialCommunityIcons
                name="cash-multiple"
                size={moderateScale(20)}
                color={AppStyles.color.bluePrimary}
                style={{
                  marginTop: Platform.OS === 'ios' ? null : moderateScale(5),
                }}
              />
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.bluePrimary,
                    fontFamily: AppStyles.fontTypes.bold,
                    fontSize: AppStyles.fontSize.normal,
                  },
                ]}>
                {' '}
                Rs. {data?.netAmount?.toLocaleString()}
              </Text>
            </View>
            <Text
              style={[
                styles.textSmall,
                {
                  color: AppStyles.color.placeholder,
                  textAlign: 'left',
                  marginTop:
                    Platform.OS === 'ios'
                      ? moderateScale(5)
                      : -moderateScale(2),
                },
              ]}>
              {data?.age}, {data?.gender.substring(0, 1).toUpperCase()}
              {data?.gender.substring(1, data?.gender?.length)}
            </Text>
          </View>
        </View>
        <AddFees patientOPDDetail={data?.patientOPDDetail} />
      </View>
    );
  };

  return (
    <Layout style={{flex: 1}}>
      <Header
        navigation={navigation}
        onLogout={() => {
          dispatch(
            setNotificationData({
              title: 'Logout',
              icon: 'logout',
              description: 'Are you sure you wan to Logout?',
            }),
          );
          refRBSheet1.current.open();
        }}
      />
      <ScrollView
        contentContainerStyle={[
          {width: windowWidth, backgroundColor: AppStyles.color.white},
        ]}>
        <WelcomeText userName={userName} />

        {clinicDetails?.length ? (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View
                style={[
                  {
                    flexDirection: 'row',
                    width: '100%',
                    flex: 1,
                    justifyContent: 'space-evenly',
                  },
                ]}>
                {clinicDetails.map((e, i) => {
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        getData(i);
                        getHistory(i);
                        setMode('current');
                      }}
                      style={[
                        styless.drName,
                        {
                          borderBottomColor:
                            index === i
                              ? AppStyles.color.bluePrimary
                              : AppStyles.color.greyoutline,
                          marginTop: 0,
                          paddingHorizontal: 0,
                          width:
                            clinicDetails?.length > 2 && index === i
                              ? (windowWidth / clinicDetails?.length) * 1.2
                              : windowWidth / clinicDetails?.length,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.t1,
                          {
                            color:
                              index === i
                                ? AppStyles.color.bluePrimary
                                : AppStyles.color.textColor,
                            width: '100%',
                            paddingLeft: 0,
                            fontSize: AppStyles.fontSize.HSmall,
                            textAlign: 'center',
                          },
                        ]}>
                        Dr. {/* {e?.doctorName} */}
                        {clinicDetails.length === 3 &&
                        e?.doctorName?.length > 10
                          ? `${e?.doctorName.split(' ')[0].substring(0, 11)} `
                          : e?.doctorName}{' '}
                        {index == i ? `(${count})` : null}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            <View
              style={[
                {
                  flexDirection: 'row',
                  width: '90%',
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                },
              ]}>
              <Text
                style={[
                  styles.H1,
                  {paddingLeft: 0, fontSize: AppStyles.fontSize.content},
                ]}>
                Patients Queue
              </Text>
              <View
                style={[
                  {
                    // marginLeft: wp(35),
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                  },
                ]}>
                <Switch
                  value={doctorClinic?.session?.data?.isActive}
                  onValueChange={val => {
                    setToggle(!toggle);
                    if (doctorClinic?.session?.data?.isActive) {
                      doctorClinic.session.end();
                    } else {
                      doctorClinic.session.start();
                    }
                  }}
                  color={AppStyles.color.bluePrimary}
                />
              </View>
            </View>

            {doctorClinic?.queue?.currentPatient
              ? CurrentPatient(doctorClinic?.queue?.currentPatient)
              : null}

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => setMode('current')}
                style={[
                  mode === 'current' ? styles.selected : styles.Notselected,
                ]}>
                <Text
                  style={[
                    styles.t1,
                    {
                      textAlign: 'center',
                      marginLeft: 0,
                      color:
                        mode === 'current'
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder,
                      fontFamily:
                        mode === 'current'
                          ? AppStyles.fontTypes.bold
                          : AppStyles.fontTypes.regular,
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  Current (
                  {doctorClinic?.queue?.data?.length
                    ? doctorClinic?.queue?.data?.length
                    : 0}
                  )
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setMode('history');
                  getHistory(index);
                }}
                style={[
                  mode === 'history' ? styles.selected : styles.Notselected,
                ]}>
                <Text
                  style={[
                    styles.t1,
                    {
                      textAlign: 'center',
                      marginLeft: 0,
                      color:
                        mode === 'history'
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.placeholder,
                      fontFamily:
                        mode === 'history'
                          ? AppStyles.fontTypes.bold
                          : AppStyles.fontTypes.regular,
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  History ({history?.length > 0 ? history?.length : 0})
                </Text>
              </TouchableOpacity>
            </View>

            {mode == 'history' ? (
              <History data={history} navigation={navigation} role={role} />
            ) : doctorClinic?.queue?.data?.length ? (
              <Swiping
                data={doctorClinic?.queue?.data}
                delete1={doctorClinic?.queue?.delete}
                clinicID={clinicDetails[index]?.clinicID}
                sendNext={api.sendNextPatient}
                setRbFunc={setRbFunc}
                setRbText={setRbText}
                setRbTitle={setRbTitle}
                setRbIcon={setRbIcon}
                refRBSheet={refRBSheet}
                sendNextData={doctorClinic?.queue?.currentPatient}
                extraFunc={doctorClinic.session.fetch}
              />
            ) : (
              <View
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  marginVertical: 20,
                }}>
                <Text
                  style={[
                    styles.t1,
                    {
                      textAlign: 'center',
                      marginLeft: 0,
                      color: AppStyles.color.placeholder,
                    },
                  ]}>
                  Queue is currently empty
                </Text>
              </View>
            )}
          </>
        ) : (
          <View
            style={{
              width: '100%',
            }}>
            <Text
              style={[
                styles.t1,
                {
                  textAlign: 'center',
                  paddingLeft: 0,
                  marginTop: hp(4),
                  color: AppStyles.color.placeholder,
                },
              ]}>
              You are not assigned to any doctor.
            </Text>
          </View>
        )}
      </ScrollView>

      <RBSheet
        ref={refRBSheet}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height:
              rbTitle == 'Send Next'
                ? moderateScale(270)
                : rbTitle == 'Delete Patient'
                ? moderateScale(260)
                : moderateScale(260),
          },
        }}>
        <RenderAlert />
      </RBSheet>

      <RBSheet
        ref={refRBSheet1}
        closeOnPressBack={false}
        closeOnPressMask={false}
        closeOnDragDown={false}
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
        {LogoutRBSheet(notificationData)}
      </RBSheet>
      {doctorClinic?.session?.data?.isActive ? (
        <FAB
          style={styles.fab}
          icon="account-plus"
          disabled={disable}
          color={AppStyles.color.white}
          onPress={() => {
            navigation.navigate('CreatePatient', {data: {}});
          }}
        />
      ) : null}
    </Layout>
  );
};

export default PAManageClinic;

const styless = StyleSheet.create({
  currentCard: {
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    backgroundColor: AppStyles.color.white,
    minHeight: hp(12),
    margin: AppStyles.globalPads.all,
    alignItems: 'center',
    borderRadius: 8,
  },
  drName: {
    marginVertical: 15,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  header: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'flex-start',
    paddingVertical: hp(2),
    paddingLeft: AppStyles.globalPads.all,
  },
});
