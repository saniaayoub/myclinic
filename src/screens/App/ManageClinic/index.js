import {useIsFocused} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {FAB, Switch} from 'react-native-paper';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import useGetClinicDashboard from '../../../hooks/useGetClinicDashboard';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import Swiping from './Swipe2';
import History from './historyList';
import Ellipse from '../../../assets/images/Ellipse.svg';
import Ellipse2 from '../../../assets/images/Ellipse2.svg';
import {
  setFlag,
  setLoader,
  setNotiFunction,
  setSendNextData,
  setSession,
} from '../../../redux/actions';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import BottomSheet from '../Appointments/AppointmentBT';
import useEditRequestPatientNew from '../../../hooks/useEditRequestPatientNew';

const ManageClinic = ({navigation, route}) => {
  const dispatch = useDispatch();
  const {sendNextData, dashboardData, session, clinicDetails, role} =
    useSelector(state => state.auth);

  const refRBSheet3 = useRef();
  const api = useApi();
  const refRBSheet = useRef();
  const isFocused = useIsFocused();
  const doctorClinic = useDoctorClinic(mode);
  const clinicDashboard = useGetClinicDashboard(session);
  // const editRequestPatientNew = useEditRequestPatientNew({});

  const [feeTypes, setFeeTypes] = useState();
  const [addFeeTypes, setAddFeeTypes] = useState();
  // const [toggle, setToggle] = useState(se);
  const [rbTitle, setRbTitle] = useState('');
  const [rbText, setRbText] = useState('');
  const [rbIcon, setRbIcon] = useState('');
  const [rbFunc, setRbFunc] = useState(null);
  const [mode, setMode] = useState('current');
  const [history, setHistory] = useState([]);
  const [show, setShow] = useState(false);
  const [count, setCount] = useState();
  const [type, setType] = useState('follow');
  const [h, setH] = useState();
  const [alertMoney, setAlertMoney] = useState();
  const [renderState1, setRenderState1] = useState();
  // const [retoggle,setRetoggle]=useState()

  // const retoggle = useMemo(
  //   () => doctorClinic?.session?.data?.isActive,
  //   [doctorClinic?.session?.data?.isActive],
  // );

  // useEffect(() => {
  //   setToggle(retoggle);
  // }, [retoggle]);

  // useEffect(() => {
  //   setToggle(doctorClinic.session.data?.isActive);
  // }, []);

  useEffect(() => {
    getAddFees();
  }, []);

  useEffect(() => {
    dispatch(setNotiFunction(notificationFunc));
  }, []);

  useEffect(() => {
    getAddFees();
  }, [sendNextData?.patientOPDDetail]);

  useEffect(() => {
    if (isFocused) {
      clinicDashboard.fetch();
      doctorClinic.session.fetch();
      getHistory();
    }
  }, [isFocused]);

  useEffect(() => {
    dispatch(setSendNextData(doctorClinic?.queue?.currentPatient));
    // console.log(sendNextData, 'ppp');
    // console.log(doctorClinic?.queue);
    // console.log(do)
  }, [doctorClinic?.queue?.currentPatient]);

  useEffect(() => {
    clinicDashboard.fetch();
    getHistory();
    // console.log('params', route?.params?.mode);
    if (route?.params?.mode === 'current') {
      setMode('current');
    }
  }, [doctorClinic?.session?.data?.isActive]);

  const updateState = (newCount, newFeeTypes) => {
    setCount(newCount);
    setFeeTypes(newFeeTypes);
  };

  const getAddFees = () => {
    console.log('hehehe', sendNextData?.patientOPDDetail);
    api
      .getAdditionalFees(false)
      .then(res => {
        if (sendNextData?.patientOPDDetail) {
          console.log(sendNextData?.patientOPDDetail, 'fee type');
          let temp = JSON.parse(sendNextData?.patientOPDDetail);
          console.log(res?.data.body, 'addfee');

          let filteredArray = res?.data?.body?.filter(
            obj1 =>
              !temp?.some(
                obj2 =>
                  obj2?.additionalFeeID == obj1?.additionalFeeID ||
                  obj2?.AdditionalFeeID == obj1?.additionalFeeID,
              ),
          );
          console.log('ad fl', filteredArray);
          setAddFeeTypes(filteredArray);
          setFeeTypes(temp);
          let check = false;
          temp.map(e => {
            if (e?.Description == 'OPD') {
              check = true;
            }
          });
          if (!check) {
            setAddFeeTypes([
              {
                Description: 'OPD',
                Amount:
                  role == 'Doctor'
                    ? clinicDetails[0]?.clinicFees
                    : clinicDetails[index]?.clinicFees,
                additionalFeeID: 1,
              },
              ...filteredArray,
            ]);
          }
        }
      })
      .catch(err => {
        // console.log(err, 'errr');
      });
  };

  const getHistory = () => {
    dispatch(setLoader(true));
    api
      .getPatientQueueChecked()
      .then(res => {
        console.log('historrrrryyyyy', res?.data);
        setHistory(res?.data?.body);
      })
      .catch(err => {
        dispatch(setLoader(false));
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const endSession = () => {
    if (session) {
      const func = () => {
        doctorClinic.session.end(() => {
          console.log('end');
          dispatch(setSession(!session));
          setHistory([]);
          refRBSheet.current.close();
          dispatch(setSendNextData(null));
        });
      };
      setRbFunc(() => func);
      setRbTitle('End Session');
      setRbIcon('power');
      setRbText(
        doctorClinic?.queue?.data?.length > 0 || sendNextData
          ? `Your Current Queue shows ${doctorClinic?.queue?.data?.length} patient(s) on your Wait List\n\nKindly press the Cancel button below & move the patients from your current queue to your History Tab.\n\nWarning: Please note that continuing now to End Session will disrupt your cash flow report.\n\nDo you still wish to end this session?`
          : 'Are you sure you want to end this session?',
      );
      refRBSheet.current.open();
      setH(
        doctorClinic?.queue?.data?.length > 0 || sendNextData
          ? moderateScale(430)
          : moderateScale(230),
      );
    } else {
      dispatch(setSession(!session));
      doctorClinic.session.start();
    }
  };

  let previous =
    dashboardData?.dashboard?.totalPatients -
    dashboardData?.dashboard?.uniquePatients;

  const isOpd = patientOPDDetail => {
    let temp = patientOPDDetail?.some(e => e?.serviceName === 'OPD');
    return temp;
  };

  const notificationFunc = () => {
    doctorClinic.session.fetch();
    getHistory();
  };

  const AddFees = ({patientOPDDetail}) => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignSelf: 'flex-start',
          justifyContent: 'flex-start',
          marginLeft: windowWidth * 0.02,
          marginTop: windowHeight * 0.005,
          flexWrap: 'wrap',
          marginBottom: moderateScale(10),
        }}>
        {isOpd(patientOPDDetail) && !show ? (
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
                    Platform.OS === 'ios' ? moderateScale(5) : moderateScale(3),
                  marginLeft: windowWidth * 0.01,
                }}>
                {patientOPDDetail[0]?.serviceName == 'OPD' ? (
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
                {/* <Ellipse /> */}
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
                  {patientOPDDetail[0]?.serviceName}
                </Text>
                <Text
                  style={[
                    styles.textSmall,
                    {color: AppStyles.color.placeholder},
                  ]}>
                  {' '}
                  ({patientOPDDetail[0]?.serviceFees?.toLocaleString()})
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : null}

        {patientOPDDetail?.length > 1 ? (
          <TouchableOpacity
            style={{marginTop: show ? -moderateScale(5) : -moderateScale(0)}}
            onPress={() => {
              setShow(!show);
            }}>
            <MaterialIcons
              name={show ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
              size={moderateScale(24)}
              color={AppStyles?.color?.placeholder}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    );
  };

  const Card = ({iconName, activity}) => {
    const myList = [
      {id: 1, name: 'Send Next', image: 'calendar'},
      {id: 2, name: 'Diagnois', image: 'a'},
      {
        id: 3,
        name: 'Prescribe',
        image: require('../../../assets/images/Appointment.png'),
      },
      {
        id: 4,
        name: 'Follow Up',
        image: require('../../../assets/images/Appointment.png'),
      },
      {
        id: 5,
        name: 'Follow Up',
        image: require('../../../assets/images/Appointment.png'),
      },
      {
        id: 6,
        name: 'Follow Up',
        image: require('../../../assets/images/Appointment.png'),
      },
    ];

    return (
      <View>
        <FlatList
          data={myList}
          horizontal
          keyExtractor={item => item.id.toString()}
          style={styles.flatlist}
          renderItem={({item}) => (
            <TouchableOpacity
              onPress={() => {
                refRBSheet3.current.open();
                // setType('follow')
              }}
              style={styless.cardView}>
              <View
                style={{
                  alignItems: 'center',
                  borderRadius: moderateScale(60 / 2),
                  width: moderateScale(60),
                  height: moderateScale(60),
                  backgroundColor: AppStyles.color.bluePrimary3,
                  justifyContent: 'center',
                  marginVertical: moderateScale(15),
                }}>
                <MaterialCommunityIcons
                  name={'calendar'}
                  size={moderateScale(30)}
                  color={AppStyles.color.bluePrimary}
                />
              </View>
              <Text style={styless.name}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  };
  const Followup = () => {
    const [selectedDate, setSelectedDate] = useState('');

    // console.log("billlsss",sendNextData?.patientOPDDetail)

    const handleDayPress = day => {
      setSelectedDate(day.dateString);
      console.log(day);

      // toggleCalendar(); // Hide the calendar after selecting a date
    };
    //   const handleOK = () => {
    //     toggleModal()
    // };

    // const [isModalVisible, setModalVisible] = useState(false);

    // const toggleModal = () => {
    //     setModalVisible(!isModalVisible);
    // };
    return (
      <View style={{flex: 1}}>
        <BottomSheet
          // onCalendarPress={(val)=>editRequestPatientNew.form.handleChange('followupStartDateTime')}
          onPressCancel={() => {
            refRBSheet3.current.close();
          }}
          markedDates={{
            [selectedDate]: {
              selected: true,
              disableTouchEvent: true,
              selectedDotColor: 'orange',
            },
          }}
          onStateChange={updateState}
          onCalendarPress={handleDayPress}
          // onPressHandleOK={handleOK}
          selectDateTitle={selectedDate ? selectedDate : 'Select Date'}
          fee={feeTypes ? feeTypes : 'no'}
          addFee={addFeeTypes ? addFeeTypes : 'no'}
        />
      </View>
    );
  };
  const AddFees2 = ({patientOPDDetail}) => {
    return (
      <ScrollView horizontal>
        <View
          style={{
            flexDirection: 'row',
            width: '93%',
            alignSelf: 'flex-start',
            marginBottom: moderateScale(15),
            marginHorizontal: moderateScale(15),
          }}>
          {show
            ? patientOPDDetail.map(e => {
                return (
                  <View
                    style={[
                      {
                        marginRight: moderateScale(5),
                      },
                    ]}>
                    <View
                      style={{
                        borderRadius: 25,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingRight: moderateScale(10),
                        borderWidth: 1,
                        borderColor: 'rgba(0,0,0,0.1)',
                        paddingTop:
                          Platform.OS === 'ios' ? moderateScale(5) : 0,
                        paddingBottom:
                          Platform.OS === 'ios'
                            ? moderateScale(5)
                            : moderateScale(3),
                        marginLeft: windowWidth * 0.01,
                      }}>
                      {e?.Description == 'OPD' ? (
                        <Ellipse2
                          width={moderateScale(10)}
                          height={moderateScale(10)}
                          style={{marginHorizontal: moderateScale(5)}}
                        />
                      ) : (
                        <Ellipse
                          width={moderateScale(10)}
                          height={moderateScale(10)}
                          style={{marginHorizontal: moderateScale(5)}}
                        />
                      )}
                      <Text
                        style={[
                          styles.textSmall,
                          {color: AppStyles.color.placeholder},
                        ]}>
                        {' '}
                        {e?.Description}
                      </Text>
                      <Text
                        style={[
                          styles.textSmall,
                          {color: AppStyles.color.placeholder},
                        ]}>
                        {' '}
                        ({e?.Amount?.toLocaleString()})
                      </Text>
                    </View>
                  </View>
                );
              })
            : null}
        </View>
      </ScrollView>
    );
  };

  return (
    <Layout style={{flex: 1}}>
      <ScrollView
        contentContainerStyle={[
          {width: windowWidth, backgroundColor: AppStyles.color.white},
        ]}>
        <View style={[{flexDirection: 'row'}]}>
          <Text
            style={[
              styles.H2,
              {
                fontSize: AppStyles.fontSize.content,
                marginTop: moderateScale(10),
              },
              Platform.OS === 'ios' ? {marginTop: moderateScale(15)} : null,
            ]}>
            Overview{' '}
          </Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[{flexDirection: 'row'}]}>
            <View
              style={[
                styles.ManageBoxes,
                {
                  alignSelf: 'center',
                  borderColor: AppStyles.color.lightpurple,
                  backgroundColor: AppStyles.color.inputbg2,
                },
              ]}>
              <Text
                style={[
                  styles.t1,
                  {
                    marginLeft: 0,
                    textAlign: 'left',
                    color: AppStyles.color.placeholder,
                  },
                ]}>
                Cash Flow
              </Text>
              <Text
                style={[
                  styles.t1,
                  {
                    fontWeight: 'bold',
                    fontSize: AppStyles.fontSize.HSmall,
                    marginVertical: moderateScale(10),
                  },
                ]}>
                {dashboardData?.currency}
                {dashboardData?.dashboard?.length > 0 ? (
                  <Text>
                    {' '}
                    {dashboardData?.dashboard[0]?.patientPayments?.toLocaleString()}
                  </Text>
                ) : null}
              </Text>
              {dashboardData?.dashboard?.length > 0 ? (
                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily: 'NotoSans-Regular',
                      color: AppStyles.color.purpleText,
                    },
                  ]}>
                  Waived - Rs.{' '}
                  {dashboardData?.dashboard[0]?.waivedAmount?.toLocaleString()}
                </Text>
              ) : null}
            </View>
            <View
              style={[
                styles.ManageBoxes,
                {
                  alignSelf: 'center',
                  marginLeft: 0,
                  borderColor: AppStyles.color.bluetertiary,
                  backgroundColor: AppStyles.color.lightblue,
                },
              ]}>
              <Text style={[styles.t1, {color: AppStyles.color.placeholder}]}>
                Total Patients
              </Text>
              {dashboardData?.dashboard?.length > 0 ? (
                <Text
                  style={[
                    styles.t1,
                    {
                      fontWeight: 'bold',
                      fontSize: AppStyles.fontSize.HSmall,
                      marginVertical: moderateScale(10),
                    },
                  ]}>
                  {Number(dashboardData?.dashboard[0]?.patientsChecked) +
                    Number(dashboardData?.dashboard[0]?.patientsUnchecked)}{' '}
                </Text>
              ) : null}
              <Text
                style={[
                  styles.t1,
                  {
                    color: AppStyles.color.danger,
                    fontFamily: 'NotoSans-Regular',
                  },
                ]}>
                Removed -{' '}
                {dashboardData?.dashboard?.length > 0
                  ? `${dashboardData?.dashboard[0]?.patientsRemoved}`
                  : null}
              </Text>
            </View>
            <View
              style={[
                styles.ManageBoxes,
                {
                  alignSelf: 'center',
                  marginLeft: 0,
                  backgroundColor: AppStyles.color.bluePrimary3,
                  borderColor: AppStyles.color.bluePrimary2,
                },
              ]}>
              <Text style={[styles.t1, {color: AppStyles.color.placeholder}]}>
                New Patients
              </Text>

              <Text
                style={[
                  styles.t1,
                  {
                    fontWeight: 'bold',
                    fontSize: AppStyles.fontSize.HSmall,
                    marginVertical: moderateScale(10),
                  },
                ]}>
                {/* {active ? clinicDashboard.data?.dashboard?.PatientsChecked : 0}/
                {active
                  ? clinicDashboard.data?.dashboard?.PatientsUnchecked +
                    clinicDashboard.data?.dashboard?.PatientsChecked
                  : 0} */}
                {dashboardData?.dashboard?.length > 0
                  ? `${dashboardData?.dashboard?.uniquePatients}`
                  : null}{' '}
              </Text>
              <Text
                style={[
                  styles.t1,
                  {
                    color: AppStyles.color.bluePrimary,
                    fontFamily: 'NotoSans-Regular',
                  },
                ]}>
                Follow-up {previous == 0 || previous ? previous : ''}
              </Text>
            </View>
          </ScrollView>
        </View>
        {/* Current Patient */}
        {/* <CurrentPatient
          session={doctorClinic?.session?.data}
          data={doctorClinic?.queue?.currentPatient}
          onWaive={show}
          nextPatient={doctorClinic.queue.nextPatient}
          isLast={!doctorClinic.queue.data?.length}
        /> */}

        <View
          style={[
            {
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'space-between',
              paddingRight: AppStyles.globalPads.all,
              marginBottom: moderateScale(10),
            },
            Platform.OS === 'ios' ? {marginBottom: moderateScale(15)} : null,
          ]}>
          <Text style={[styles.H1, {fontSize: AppStyles.fontSize.content}]}>
            Patients Queue
          </Text>
          <View
            style={[
              {
                alignItems: 'center',
                justifyContent: 'flex-end',
              },
            ]}>
            <Switch
              // value={retoggle}
              value={session}
              onValueChange={endSession}
              style={{
                transform: [
                  {scaleX: windowWidth > 600 ? 1.5 : 1},
                  {scaleY: windowWidth > 600 ? 1.5 : 1},
                ],
              }}
              color={AppStyles.color.bluePrimary}
            />
          </View>
        </View>

        {sendNextData ? (
          <View
            style={[
              styless.searchCard,
              {
                marginVertical: moderateScale(5),
                backgroundColor: AppStyles.color.bluePrimary2,
                borderTopColor: AppStyles.color.bluePrimary,
                borderBottomColor: AppStyles.color.bluePrimary,
              },
            ]}>
            <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  width: '70%',
                  paddingLeft: AppStyles.globalPads.all,
                  paddingTop: moderateScale(10),
                }}>
                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily: AppStyles.fontTypes.semiBold,
                      paddingLeft: 0,
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  {sendNextData?.patientName}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <MaterialCommunityIcons
                    name="cash-multiple"
                    size={moderateScale(20)}
                    color={AppStyles.color.bluePrimary}
                  />
                  <Text
                    style={{
                      color: AppStyles.color.bluePrimary,
                      paddingLeft: 0,
                      fontSize: AppStyles.fontSize.normal,
                      justifyContent: 'center',
                      paddingVertical:
                        Platform.OS === 'ios'
                          ? moderateScale(10)
                          : moderateScale(5),
                      fontWeight: 'bold',
                    }}>
                    {' '}
                    Rs. {sendNextData?.netAmount?.toLocaleString()}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                  }}>
                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: AppStyles.color.placeholder,
                        textAlign: 'left',

                        fontSize:
                          Platform.OS === 'ios'
                            ? AppStyles.fontSize.normalSmall
                            : AppStyles.fontSize.normalSmall,
                      },
                    ]}>
                    {sendNextData?.age},{' '}
                    {sendNextData?.gender?.substring(0, 1).toUpperCase()}
                    {sendNextData?.gender?.substring(
                      1,
                      sendNextData?.gender?.length,
                    )}
                  </Text>
                  <AddFees patientOPDDetail={sendNextData?.patientOPDDetail} />
                </View>
              </View>

              <View
                style={{
                  width: '32%',
                  justifyContent: 'center',
                  paddingRight: AppStyles.globalPads.all,
                }}>
                <CustomButton
                  Width={windowWidth * 0.3}
                  align={'center'}
                  title={'Send Next'}
                  fontSize={AppStyles.fontSize.normalSmall}
                  onPress={() => {
                    doctorClinic?.queue.nextPatient.request(
                      {patientID: sendNextData?.patientId},
                      //  sendNextData?.PatientID
                      () => {
                        dispatch(setSendNextData(null));
                      },
                    );
                  }}
                  paddingV={moderateScale(3)}
                  pB={moderateScale(2)}
                />
                <CustomButton
                  borderColor={AppStyles.color.greyoutline}
                  color={AppStyles.color.white}
                  marginT={10}
                  Width={windowWidth * 0.3}
                  align={'center'}
                  title={'View More'}
                  fontSize={AppStyles.fontSize.normalSmall}
                  onPress={() => {
                    dispatch(setFlag(false));
                    navigation.navigate('currentCard', {
                      data: sendNextData,
                      editable: true,
                    });
                  }}
                  paddingV={moderateScale(3)}
                  pB={moderateScale(2)}
                />
              </View>
            </View>
            {show ? (
              <AddFees2
                patientOPDDetail={JSON.parse(sendNextData?.patientOPDDetail)}
              />
            ) : null}
          </View>
        ) : null}
        {/* <Card /> */}
        <ScrollView>
          <View
            style={{
              flexDirection: 'row',
            }}>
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
                getHistory();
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
                History ({history?.length ? history?.length : 0})
              </Text>
            </TouchableOpacity>
          </View>

          {mode == 'history' ? (
            history?.length ? (
              <History data={history} navigation={navigation} role={role} />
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
                  Patient History is currently empty
                </Text>
              </View>
            )
          ) : doctorClinic?.queue?.data?.length ? (
            <Swiping
              data={doctorClinic?.queue?.data}
              delete1={doctorClinic?.queue?.delete}
              clinicID={clinicDetails[0]?.clinicID}
              sendNext={doctorClinic?.queue?.sendNext?.send}
              setRbFunc={setRbFunc}
              setRbText={setRbText}
              setRbTitle={setRbTitle}
              setRbIcon={setRbIcon}
              refRBSheet={refRBSheet}
              sendNextData={doctorClinic?.queue?.currentPatient}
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
        </ScrollView>
      </ScrollView>

      <RBSheet
        ref={refRBSheet}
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
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height:
              rbTitle == 'Send Next'
                ? moderateScale(270)
                : rbTitle == 'End Session'
                ? h
                : rbTitle == 'Delete Patient'
                ? moderateScale(260)
                : moderateScale(260),
          },
        }}>
        <ScrollView contentContainerStyle={{paddingBottom: 60}}>
          <View style={{flex: 1}}>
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
                <MaterialCommunityIcons
                  name={rbIcon}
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
                  refRBSheet.current.close();
                }}
                title={'Cancel'}
                fontSize={AppStyles.fontSize.normalSmall}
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
                fontSize={AppStyles.fontSize.normalSmall}
              />
            </View>
          </View>
        </ScrollView>
      </RBSheet>
      <RBSheet
        ref={refRBSheet3}
        closeOnPressBack={true}
        closeOnPressMask={false}
        closeOnDragDown={false}
        // height={calculateSheetHeight(appData?.contacts?.length)}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height:
              type == 'Waive'
                ? '60%'
                : type == 'AdditionalCharges'
                ? '50%'
                : type == 'update'
                ? '40%'
                : type == 'follow'
                ? '80%'
                : '50%',
          },
          // draggableIcon: {
          //   backgroundColor: '#fff',
          // },
        }}>
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 100,
            paddingTop: moderateScale(30),
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={'handled'}>
          {type == 'Waive'
            ? WaiveFee(
                () => {
                  refRBSheet.current.close();
                },
                () => {
                  calculateWaive();
                },
              )
            : type == 'AdditionalCharges'
            ? AdditionalCharges(
                () => {
                  refRBSheet.current.close();
                },
                () => {
                  editRequest.form.setFieldValue(
                    'additionalCharges',
                    editRequest.form.values.additionalCharges,
                  );
                  refRBSheet.current.close();
                },
              )
            : type == 'update'
            ? UpdateRBComp(
                () => {
                  refRBSheet.current.close();
                },
                () => {
                  console.log(editRequest.form.values, 'her');
                  editCheckPatient();

                  refRBSheet.current.close();
                },
              )
            : type == 'follow'
            ? Followup(
                () => {
                  refRBSheet.current.close();
                },
                () => {
                  editRequest?.form?.setFieldValue(
                    'followUpAppointment',
                    dateInput,
                  );
                  refRBSheet.current.close();
                },
              )
            : null}
        </ScrollView>
      </RBSheet>

      {doctorClinic?.session?.data?.isActive ? (
        <FAB
          size={Dimensions?.get('screen').width > 600 ? 'large' : 'medium'}
          style={styles.fab}
          icon="account-plus"
          color={AppStyles.color.white}
          onPress={() => {
            navigation.navigate('CreatePatient', {data: {}});
          }}
        />
      ) : null}
    </Layout>
  );
};

export default ManageClinic;

const styless = StyleSheet.create({
  searchCard: {
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRightWidth: 0,
    borderLeftWidth: 0,
    backgroundColor: AppStyles.color.white,
    minHeight: hp(12),
    alignItems: 'center',
  },
  cardView: {
    borderColor: '#DCDEE6',
    alignItems: 'center',
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(8),
    borderRadius: moderateScale(10),
  },
  name: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#6B6F80',
  },
});
