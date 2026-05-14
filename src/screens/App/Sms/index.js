import {useIsFocused, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../../../api';
import {AppStyles} from '../../../AppStyles';
import SubViews from '../../../components/SubsView';
import WebViewThatOpensLinksInNavigator from '../../../components/WebView';
import useAssignPA from '../../../hooks/useAssignPA';
import {
  GET_SMS_SUBSCRIPTION,
  getSMSSubscription,
  setAccessToken,
  setClinic,
  setLoader,
  setNotiFunction,
  setRefreshToken,
  setSettingsData,
} from '../../../redux/actions';
import AvailedPackage from '../../Hannan/Component/AvailedPackage';
import Icon from '../../Hannan/Component/Icon';
import PMBottomSheet from '../../Hannan/Component/PMBottomSheet';
import SwitchSms from '../../Hannan/Component/SwitchSms';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SmsBundles = () => {
  const drNumber = useSelector(state => state.auth.number);
  const settingsData = useSelector(state => state.auth.settingsData);
  const isFocus = useIsFocused();
  const [toggleCheckBox, setToggleCheckBox] = useState(false);

  const {userName} = useSelector(state => state.auth);

  const assignpa = useAssignPA();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const myContact = [
    {
      name: 'Dr.[Name]',
      numbers: '0323 2621 407',
    },
    {
      name: '[PA Name]',
      numbers: '0333 6663 002',
    },
  ];
  const [timeType, setTimeType] = useState(null);
  const [selectedNumber, setSelectedNumber] = useState(null);

  const handlePress = onfocus => {
    setSelectedNumber(onfocus);
  };

  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => {
    setIsEnabled(!isEnabled);
  };

  const [show, setShow] = useState(false);
  const [contact, setContact] = useState(false);

  const contactUpDown = () => {
    setContact(!contact);
  };

  const updown = () => {
    setShow(!show);
  };

  useEffect(() => {
    dispatch(setNotiFunction(notificationFunc));
  }, []);

  const loginDetails = async () => {
    // dispatch(setLoader(true));
    await api
      .refresh()
      .then(response => {
        console.log(response?.data?.body, 'new dataa');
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
        refereshSMSSettings();
        fetchSMSPackage();
        getSMSSubs();
        dispatch(setNotiFunction(null));
      })
      .catch(err => {
        console.log(err, 'err');
      })
      .finally(() => {
        // dispatch(setLoader(false));
      });
  };

  const notificationFunc = () => {
    loginDetails();
  };

  const refRBSheet = useRef();
  const refRBSheet1 = useRef();

  const [promotion, setPromotion] = useState(false);

  const promote = () => {
    setPromotion(!promotion);
  };

  const [showmessage, setshowMessage] = useState(true);

  const pMessage = () => {
    setshowMessage(!showmessage);
  };

  useEffect(() => {
    isFocus ? refereshSMSSettings() : null;
  }, [isFocus]);
  useEffect(() => {
    console.log(settingsData, 'settingsData');
    refereshSMSSettings();
  }, [settingsData]);
  const refereshSMSSettings = () => {
    console.log('mai chala')
    const allTrue =
      settingsData.smsIsInvoice &&
      settingsData.smsIsCreationOfAppointment &&
      settingsData.smsIsAppointmentReminder &&
      settingsData.smsIsRescheduleOfAppointment &&
      settingsData.smsIsCancellationOfAppointment;

    setAppointment({
      selectAllSms: allTrue,
      // selectAllNumber: false,
      enableSms: settingsData.smsIsAuto,
      creation: settingsData?.smsIsCreationOfAppointment,
      reminder: settingsData?.smsIsAppointmentReminder,
      reschedule: settingsData?.smsIsRescheduleOfAppointment,
      cancellation: settingsData?.smsIsCancellationOfAppointment,
      prescription: settingsData?.smsIsPrescription,
      invoice: settingsData?.smsIsInvoice,
      drNumber: settingsData?.smsIsIncludeDoctorNumber,
      paNumber: settingsData?.smsIsIncludePaNumber,
      reminderTime: settingsData?.smsAppointmentReminderTime,
    });

    if (settingsData?.smsAppointmentReminderTime?.length === 3) {
      setmyInput(settingsData?.smsAppointmentReminderTime?.substring(0, 1));
    } else {
      setmyInput(settingsData?.smsAppointmentReminderTime?.substring(0, 2));
    }

    setTimeType(
      settingsData?.smsAppointmentReminderTime?.substring(3, 4) === 'M'
        ? 'Minutes'
        : 'Hours',
    );
  };

  const api = useApi();

  const smsBundlesApi = updatedState => {
    const reminderTime = `${myinput ? myinput : '24'}-${
      timeType === 'Hours' ? 'H' : 'M'
    }`;

    const data = {
      smsIsAuto: updatedState.enableSms,
      smsIsInvoice: updatedState.invoice,
      smsIsPrescription: updatedState.prescription,
      smsIsCreationOfAppointment: updatedState.creation,
      smsIsRescheduleOfAppointment: updatedState.reschedule,
      smsIsCancellationOfAppointment: updatedState.cancellation,
      smsIsAppointmentReminder: updatedState.reminder,
      smsAppointmentReminderTime: reminderTime,
      smsIsIncludeDoctorNumber: updatedState.drNumber,
      smsIsIncludePaNumber: updatedState.paNumber,
    };
    console.log(data, 'dataaa');
    dispatch(setLoader(true));
    api
      .smsControls(data)
      .then(res => {
        console.log('Response=========>>>', res.config.data);
        // setPdf(res.data)
        let a={...settingsData, ...data}
        // AsyncStorage.setItem('settingsData', JSON.stringify(a));
        dispatch(setSettingsData(a));
        console.log('jsjsjsjsjsjqioqoqo',a)
      })
      .catch(error => {
        console.log('EROOOOO====/>>>>', error);
        api.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const [appointment, setAppointment] = useState({
    selectAllSms: false,
    selectAllNumber: false,
    enableSms: false,
    creation: false,
    reminder: false,
    reschedule: false,
    cancellation: false,
    prescription: false,
    invoice: false,
    drNumber: false,
    paNumber: false,
    reminderTime: '12-M',
  });

  //                                                                      TIME INPUT                                                                  //

  const [myinput, setmyInput] = useState('24');

  // console.log('MY INPUTTTTTTTT===>>>', myinput);

  //                                                                      SMS                                                                         //

  const handleSelectAllSmsChange = () => {
    const newValue = !appointment.selectAllSms;
    setAppointment(prev => ({
      ...prev,
      selectAllSms: newValue,
      // Set all SMS related switches to the newValue
      invoice: newValue,
      creation: newValue,
      reminder: newValue,
      reschedule: newValue,
      cancellation: newValue,
      prescription: newValue,
    }));

    // After updating the state, call the API to reflect these changes
    smsBundlesApi({
      ...appointment, // Spread the existing state to maintain other values
      selectAllSms: newValue,
      invoice: newValue,
      creation: newValue,
      reminder: newValue,
      reschedule: newValue,
      cancellation: newValue,
      prescription: newValue,
    });
  };

  const handleIndividualSwitchChange = field => {
    setAppointment(prev => {
      const newAppointment = {
        ...prev,
        [field]: !prev[field],
      };
      const allTrue =
        newAppointment.invoice &&
        newAppointment.creation &&
        newAppointment.reminder &&
        newAppointment.reschedule &&
        newAppointment.cancellation;

      // newAppointment.prescription;

      const updatedAppointment = {
        ...newAppointment,
        selectAllSms: allTrue,
      };
      smsBundlesApi(updatedAppointment); // Call API with updated state
      return updatedAppointment;
    });
  };

  //                                                                     NUMBER                                                                 //

  const handleSelectAllNumber = () => {
    const myValue = !appointment.selectAllNumber;
    setAppointment(prev => ({
      ...prev,
      selectAllNumber: myValue,
      drNumber: myValue,
      paNumber: myValue,
    }));

    smsBundlesApi({
      ...appointment, // Spread the existing state to maintain other values
      selectAllNumber: myValue,
      drNumber: myValue,
      paNumber: myValue,
    });
  };

  // const handleIndividualNumber = (number,focus) => {
  //     // setSelectedNumber(focus)
  //     setAppointment(prev => {
  //         const myAppointment = {
  //             ...prev,
  //             [number]: !prev[number],
  //         };

  //         const myTrue = myAppointment.drNumber && myAppointment.paNumber;

  //         const anotherAppointment = {
  //             ...myAppointment,
  //             selectAllNumber: myTrue,
  //         };

  //         smsBundlesApi(anotherAppointment); // Call API with updated state
  //         return anotherAppointment;

  //     });
  // };
  useEffect(() => {
    if (settingsData?.smsIsIncludePaNumber) {
      setSelectedNumber('Pa[Name]');
    } else {
      setSelectedNumber('Dr[Name]');
    }
  }, []);
  const handleIndividualNumber = (number, focus) => {
    console.log(number, 'number', focus);
    if (selectedNumber === focus) {
      setSelectedNumber(null); // Unselect if already selected
      setAppointment(prev => ({
        ...prev,
        [number]: false,
        selectAllNumber: false,
      }));
    } else {
      setSelectedNumber(focus); // Select the new number
      setAppointment(prev => ({
        ...prev,
        [number]: false,
        selectAllNumber: false,
      }));
    }
    // Call API with updated state
    smsBundlesApi({
      ...appointment,
      [number]: selectedNumber !== focus, // Toggle the selected state
      selectAllNumber: selectedNumber !== focus, // Toggle the select all state
    });
  };

  //                                                           GET SMS PACKAGES                          //

  const [subscriptionSMSData, setSubscriptionSMSData] = useState([]);

  const fetchSMSPackage = () => {
    api
      .getSMSPackages()
      .then(res => {
        const data = res.data.body.packages.row;
        console.log('My Dataaaa', data);
        setSubscriptionSMSData(data);
      })
      .catch(err => {
        console.log('My Eroor', err);
      });
  };

  useEffect(() => {
    fetchSMSPackage();
    getSMSSubs();
  }, []);

  // console.log('MY SMS DATAAAAAAAAA===>>>>', subscriptionSMSData);

  //                                                                 GET SMS SUBSCRIPTION                                         //

  const [getSmsSubs, setSMS] = useState(null);

  const getSMSSubs = () => {
    api
      .getSMSSubscription({pageNumber: 1, pageSize: 50, isPaid: null})
      .then(res => {
        const data = res.data.body.data;
        console.log('My SMS SUBSCRIPTION=======>>>>>>>>>', data);
        // dispatch({ type: GET_SMS_SUBSCRIPTION, payload: data });
        setSMS(data);
        console.log(getSmsSubs, 'paggege');
        // dispatch({type: GET_SMS_SUBSCRIPTION, payload: data});
        // dispatch(getSMSSubscription(data));
        // setSMS(data)
      })
      .catch(err => {
        console.log('My SMS SUBSCRIPTION ERROR====>>>', err);
      });
  };

  const mygetSubscription = useSelector(state => state.auth.getsmsSubscription);

  // console.log('HAHAHAHAHAHAHAHA', mygetSubscription);

  const filteredArray = getSmsSubs
    ? getSmsSubs?.filter(
        item => item.isPaid === false && item.isCancelled === false,
      )
    : [];

  //                                                          ADD SMS SUBSCRIPTION                                    //

  const [selectedPackage, setSelectedPackage] = useState(null);

  // console.log('MY PACKAGEEE===>>>>>>>>', selectedPackage);
  const active = id => {
    setSelectedPackage(id);
    setToggleCheckBox(false);
    refRBSheet1.current.open();
  };

  const [url, setUrl] = useState('');
  const addSMSSubs = (selectedPackage, paymentMethod) => {
    console.log(selectedPackage, paymentMethod, 'sp');

    dispatch(setLoader(true));

    api
      .addMergeSubscription({
        smsPackageId: selectedPackage,
        paymentMethod: paymentMethod,
        packageId:null
      })

      .then(res => {
        setUrl(res?.data?.body?.formUrl);
        console.log('ADDEDDDD======>>>>', res.data);

        if (paymentMethod === 'Cash') {
          Alert.alert('Request Generated', 'Cash Payment Pending ', [
            {text: 'OK'},
          ]);
        } else if (paymentMethod === 'Card') {
          // Alert.alert('CARD', 'Card Payment Pending ', [{ text: 'OK' }]);
        }
        setToggleCheckBox(false);
        getSMSSubs();
        refRBSheet1?.current?.close();
      })

      .catch(err => {
        console.log('MY ERROR', err);
        Alert.alert(err?.response?.data?.header?.msg);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const [showSubscription, setshowSubscription] = useState(false);

  const showAll = () => {
    setshowSubscription(!showSubscription);
  };

  const [activeButton, setActiveButton] = useState(1);

  const handlePresses = buttonId => {
    setActiveButton(buttonId);
  };

  // const cardpayment = (selectpkg, method) => {

  // };

  // const renderItem = ({ item }) => {
  //     console.log('item', item)
  //     if (item?.isPaid) {
  //         return (
  //             <AvailedPackage
  //                 currentPackage={'a'}
  //                 PackageTitle={item.subscriptionNote}
  //                 SMSPerMonth={item.assignedNoOfSMS}
  //                 // Days={"22 Days"}
  //                 Days={calculateAgo(item?.subscriptionEndDate)}
  //                 SMS={item.assignedNoOfSMS}
  //                 onPressAvailedPackage={() => navigation.navigate('PackageHistory')}
  //             />
  //         )
  //     } else { return null }
  //     // return(  <View>
  //     //     {item?.isPaid ?
  //     //         <AvailedPackage
  //     //             currentPackage={'a'}
  //     //             PackageTitle={item.subscriptionNote}
  //     //             SMSPerMonth={item.assignedNoOfSMS}
  //     //             // Days={"22 Days"}
  //     //             Days={calculateAgo(item?.subscriptionEndDate)}
  //     //             SMS={item.assignedNoOfSMS}
  //     //             onPressAvailedPackage={() => navigation.navigate('PackageHistory')}
  //     //         />
  //     //         : null}
  //     // </View>)
  // }

  const calculateAgo = endDate => {
    var a = new Date(endDate);
    return moment(a).fromNow();
  };

  //                                                                 DELETE SMS SUBSCRIPTION                                      //

  const deleteSMSSubs = subscriptionID => {
    api
      .deleteSMSSubscription({subscriptionID: subscriptionID})
      .then(res => {
        const data = res.data;
        console.log('My DELETE SUBSCRIPTION=====>>>>>>>>>', data);

        getSMSSubs();
      })
      .catch(err => {
        console.log('My SMS SUBSCRIPTION ERROR====>>>', err);
      });
  };
  console.log(assignpa?.paDetails, 'jj');
  return (
    <>
      {url ? (
        <WebViewThatOpensLinksInNavigator
          url={url}
          setUrl={setUrl}
          navigation={navigation}
        />
      ) : (
        <View style={{backgroundColor: 'white', flex: 1}}>
          <ScrollView
            contentContainerStyle={{
              paddingHorizontal: AppStyles.globalPads.all,
              paddingBottom: Platform.OS === 'ios' ? moderateScale(40) : null,
            }}>
            {mygetSubscription?.length && filteredArray.length > 0 ? (
              <TouchableOpacity
                onPress={showAll}
                style={styles.collapsableView}>
                <Text style={styles.subscriptionStyle}>
                  Subscription Pending ({filteredArray.length})
                </Text>
                <TouchableOpacity onPress={showAll}>
                  {showSubscription ? (
                    <Feather
                      name={'chevron-up'}
                      size={moderateScale(20)}
                      color={AppStyles.color.bluePrimary}
                    />
                  ) : (
                    <Feather
                      name={'chevron-down'}
                      size={moderateScale(20)}
                      color={AppStyles.color.bluePrimary}
                    />
                  )}
                </TouchableOpacity>
              </TouchableOpacity>
            ) : null}

            {/* {mygetSubscription?.length && filteredArray.length > 0 ? */}
            {showSubscription ? (
              <FlatList
                data={mygetSubscription}
                style={{
                  marginHorizontal: scale(10),
                  marginBottom: verticalScale(10),
                }}
                keyExtractor={(item, index) => item.subscriptionID.toString()}
                renderItem={({item}) => (
                  <View>
                    {item.isPaid === false && item.isCancelled === false && (
                      <View style={styles.requestView}>
                        {/* <Text>{item.subscriptionID}</Text> */}

                        <View style={styles.request}>
                          <View style={{width: '20%'}}>
                            <Icon
                              IconType={'MaterialCommunityIcons'}
                              iconName={
                                item?.paymentMethod === 'Card'
                                  ? 'credit-card-outline'
                                  : 'cash-multiple'
                              }
                              iconViewStyle={{
                                backgroundColor: 'white',
                                borderWidth: 1,
                                borderRadius: 4,
                                borderColor: AppStyles.color.greyoutline,
                                marginLeft: scale(10),
                              }}
                            />
                          </View>
                          <View style={{width: '80%', paddingRight: scale(10)}}>
                            <Text style={styles.paymentStyle}>
                              {item.subscriptionNote}{' '}
                            </Text>

                            {item.paymentMethod === 'Cash' ? (
                              <Text style={styles.verificationStyle}>
                                Our Sales Rep. will contact you within 24 hours
                                for Cash Collection.
                              </Text>
                            ) : (
                              <Text style={styles.verificationStyle}>
                                System Verification may take up to 24 hours to
                                process.For queries and issues raise a ticket{' '}
                              </Text>
                            )}
                          </View>
                        </View>

                        {item?.paymentMethod === 'Cash' ? (
                          <TouchableOpacity
                            onPress={() => deleteSMSSubs(item.subscriptionID)}>
                            <Text style={styles.cancelStyle}>
                              Cancel Request
                            </Text>
                          </TouchableOpacity>
                        ) : null}
                      </View>
                    )}
                  </View>
                )}
              />
            ) : null}

            {/* 



        <FlatList
            data={mygetSubscription}
            keyExtractor={(item, index) => item.subscriptionID.toString()}

            renderItem={({ item }) => (

                <View>
                    {item?.isPaid ?

                        <AvailedPackage
                            currentPackage={'a'}
                            PackageTitle={item.subscriptionNote}
                            SMSPerMonth={item.assignedNoOfSMS}
                            // Days={"22 Days"}
                            Days={calculateAgo(item?.subscriptionEndDate)}
                            SMS={item.assignedNoOfSMS}
                            onPressAvailedPackage={() => navigation.navigate('PackageHistory')}

                        />
                        : null}




                </View>
            )}
        />


*/}
            {/* {mygetSubscription?.length > 1}

            <AvailedPackage
              currentPackage={'a'}
              PackageTitle={item.subscriptionNote}
              SMSPerMonth={item.assignedNoOfSMS}
              // Days={"22 Days"}
              Days={calculateAgo(item?.subscriptionEndDate)}
              SMS={item.assignedNoOfSMS}
              // SMS={item.rowNum}
              onPressAvailedPackage={() =>
                navigation.navigate('PackageHistory')
              }
            /> */}
            {mygetSubscription
              ?.filter(item => item?.isPaid)
              .slice(0, 1)
              .map((item, i) => {
                return item?.isPaid ? (
                  <AvailedPackage
                    currentPackage={'a'}
                    PackageTitle={item.subscriptionNote}
                    SMSPerMonth={item.assignedNoOfSMS}
                    // Days={"22 Days"}
                    Days={calculateAgo(item?.subscriptionEndDate)}
                    SMS={item.assignedNoOfSMS}
                    // SMS={item.rowNum}
                    onPressAvailedPackage={() =>
                      navigation.navigate('PackageHistory')
                    }
                  />
                ) : null;
              })}

            <FlatList
              horizontal
              contentContainerStyle={{marginLeft: -moderateScale(10)}}
              showsHorizontalScrollIndicator={false}
              data={subscriptionSMSData}
              keyExtractor={item => item.packageID.toString()}
              style={styles.flatlist}
              
              renderItem={({item}) => (
                <TouchableOpacity
                  onPress={() => active(item.packageID)}
                  style={[
                    styles.packageView,
                    item.packageName === 'Standard Package' && styles.standard,
                  ]}>
                  {item.packageName === 'Standard Package' ? (
                    <View>
                      <Text style={styles.popular}>Most Popular</Text>
                    </View>
                  ) : // <Text style={styles.popular}>Most Popular</Text>
                  null}

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Text style={[styles.title, {marginRight: scale(20)}]}>
                      {item.packageName}
                    </Text>

                    {item.baseAmount !== item.packageAmount && (
                      <Text
                        style={[
                          styles.oldPrice,
                          {
                            textDecorationLine:
                              item.baseAmount && 'line-through',
                          },
                        ]}>
                        {item.baseAmount && 'Rs.'}{' '}
                        {item.baseAmount?.toLocaleString()}
                      </Text>
                    )}
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Text style={[styles.permonth, {marginRight: scale(20)}]}>
                      {item.noOfSMS} SMS Per Month
                    </Text>
                    <Text style={[styles.title]}>
                      Rs. {item.packageAmount.toLocaleString()}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
            <SubViews
              iconName={'switch'}
              type={'email-outline'}
              flag
              value={appointment?.enableSms}
              text={'Enable Auto SMS Feature'}
              title={'Manage SMS Control'}
              onPress={val => {
                setAppointment(prevPerson => {
                  const updatedAppointment = {
                    ...prevPerson,

                    enableSms: !appointment?.enableSms,
                    selectAllSms: !appointment.enableSms
                      ? appointment.selectAllSms
                      : false,
                    selectAllNumber: !appointment.enableSms
                      ? appointment.selectAllNumber
                      : false,
                    creation: !appointment.enableSms
                      ? appointment.creation
                      : false,
                    reminder: !appointment.enableSms
                      ? appointment.reminder
                      : false,
                    reschedule: !appointment.enableSms
                      ? appointment.reschedule
                      : false,
                    cancellation: !appointment.enableSms
                      ? appointment.cancellation
                      : false,
                    prescription: !appointment.enableSms
                      ? appointment.prescription
                      : false,
                    invoice: !appointment.enableSms
                      ? appointment.invoice
                      : false,

                    drNumber: !appointment.enableSms
                      ? appointment.drNumber
                      : false,
                    paNumber: !appointment.enableSms
                      ? appointment.paNumber
                      : false,
                  };
                  smsBundlesApi(updatedAppointment); // Call API with updated state
                  return updatedAppointment;
                });
              }}
            />

            {/* <View style={styles.enableView}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '80%',
                }}>
                <View>
                  <Icon IconType={'Feather'} iconName={'settings'} />
                </View>

                <View style={{marginLeft: scale(10)}}>
                  <Text style={styles.feature}>Manage Sms </Text>
                  <Text style={styles.sms}>Manage SMS Control</Text>
                </View>
              </View>

              <View>
                <Switch
                  trackColor={{false: '#9EA2B3', true: '#C1D2FE'}}
                  thumbColor={
                    appointment.enableSms
                      ? AppStyles.color.bluePrimary
                      : 'white'
                  }
                  ios_backgroundColor={AppStyles.color.white}
                  onValueChange={() => {
                    setAppointment(prevPerson => {
                      const updatedAppointment = {
                        ...prevPerson,

                        enableSms: !appointment?.enableSms,
                        selectAllSms: !appointment.enableSms
                          ? appointment.selectAllSms
                          : false,
                        selectAllNumber: !appointment.enableSms
                          ? appointment.selectAllNumber
                          : false,
                        creation: !appointment.enableSms
                          ? appointment.creation
                          : false,
                        reminder: !appointment.enableSms
                          ? appointment.reminder
                          : false,
                        reschedule: !appointment.enableSms
                          ? appointment.reschedule
                          : false,
                        cancellation: !appointment.enableSms
                          ? appointment.cancellation
                          : false,
                        prescription: !appointment.enableSms
                          ? appointment.prescription
                          : false,
                        invoice: !appointment.enableSms
                          ? appointment.invoice
                          : false,

                        drNumber: !appointment.enableSms
                          ? appointment.drNumber
                          : false,
                        paNumber: !appointment.enableSms
                          ? appointment.paNumber
                          : false,
                      };
                      smsBundlesApi(updatedAppointment); // Call API with updated state
                      return updatedAppointment;
                    });
                  }}
                  value={appointment?.enableSms}
                />
              </View>
            </View> */}

            {appointment.enableSms ? (
              <View style={styles.smsView}>
                {/* <View style={styles.sendSmsStyle}>
                    <Text style={[styles.sendsms]}>Send SMS</Text>
                    <TouchableOpacity onPress={updown} >
                        {show ?
                            <Feather name={'chevron-right'} size={20} color={"#6B6F80"} />
                            :
                            <Feather name={'chevron-down'} size={20} color={"#6B6F80"} />
                        }
                    </TouchableOpacity>

                </View> */}

                <TouchableOpacity onPress={updown} style={styles.contactView}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: '80%',
                    }}>
                    <View style={{width: '80%'}}>
                      <Text style={styles.feature}>Send SMS</Text>
                      <Text style={styles.sms}>
                        Choose when to send SMS to patients{' '}
                      </Text>
                    </View>
                  </View>

                  <View>
                    <TouchableOpacity onPress={updown}>
                      {show ? (
                        <Feather
                          name={'chevron-right'}
                          size={20}
                          color={'#6B6F80'}
                        />
                      ) : (
                        <Feather
                          name={'chevron-down'}
                          size={20}
                          color={'#6B6F80'}
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>

                {show ? (
                  <View>
                    <View style={{marginVertical: verticalScale(10)}}>
                      <SwitchSms
                        title={'Select all'}
                        myMessage={'true'}
                        value={appointment?.selectAllSms}
                        onValueChange={handleSelectAllSmsChange}
                      />
                    </View>

                    <SwitchSms
                      title={'Invoice'}
                      message={'Send a SMS of the patients invoice'}
                      value={appointment?.invoice}
                      onValueChange={() =>
                        handleIndividualSwitchChange('invoice')
                      }
                    />
                    <SwitchSms
                      title={'Prescription'}
                      message={'Send a prescription to the patient'}
                      value={appointment?.prescription}
                      onValueChange={() =>
                        handleIndividualSwitchChange('prescription')
                      }
                    />
                    <SwitchSms
                      title={'Creation of Appointment'}
                      message={
                        'Send a SMS whenever a new appointment is created'
                      }
                      value={appointment?.creation}
                      onValueChange={() =>
                        handleIndividualSwitchChange('creation')
                      }
                    />
                    <SwitchSms
                      input={appointment?.reminder && 'show'}
                      inputValue={myinput}
                      onChangeText={text => {
                        setmyInput(text);
                      }}
                      title={'Appointment Reminder SMS'}
                      timeType={timeType}
                      setTimeType={setTimeType}
                      message={'Send a SMS before every scheduled appointment'}
                      value={appointment?.reminder}
                      onValueChange={() =>
                        handleIndividualSwitchChange('reminder')
                      }
                    />
                    <SwitchSms
                      title={'Reschedule of Appointment'}
                      message={'Send a SMS whenever appointment is rescheduled'}
                      value={appointment?.reschedule}
                      onValueChange={() =>
                        handleIndividualSwitchChange('reschedule')
                      }
                    />
                    <SwitchSms
                      title={'Cancellation of Appointment'}
                      message={'Send a SMS whenever appointment is cancelled'}
                      value={appointment?.cancellation}
                      onValueChange={() =>
                        handleIndividualSwitchChange('cancellation')
                      }
                    />

                    {/* 
                                        <SwitchSms
                            title={'Prescription'}
                            message={'Send an SMS of the patients prescription'}
                            value={appointment?.prescription}
                            onValueChange={() => handleIndividualSwitchChange('prescription')}

                        
                        /> */}
                  </View>
                ) : null}
              </View>
            ) : null}

            {/* // Promotional Message Section */}

            {/* <View style={styles.promotion}>
            <View style={styles.promotionfirstView}>


                <View style={styles.promotionalView}>

                    <View>
                        <Icon IconType={'Feather'} iconName={'file-text'} />
                    </View>

                    <View style={{ marginLeft: scale(10) }}>
                        <Text style={styles.feature}>Promotional Message</Text>
                        <Text style={styles.addMessage} onPress={() => refRBSheet.current.open()}>Add Message</Text>
                    </View>

                </View>
                <View>
                    <TouchableOpacity onPress={promote}>
                        {promotion ?
                            <Feather name={'chevron-up'} size={20} color={'#6B6F80'} />
                            :
                            <Feather name={'chevron-down'} size={20} color={'#6B6F80'} />
                        }
                    </TouchableOpacity>
                </View>

            </View>
            {promotion ?
                <View style={styles.myMessage}>
                    <View style={styles.messageView}>
                        <Text style={styles.titleMessage}>[Message Name]</Text>
                        <TouchableOpacity onPress={pMessage}>
                            {showmessage ?
                                <Feather name={'chevron-up'} size={20} color={'#6B6F80'} />
                                :
                                <Feather name={'chevron-down'} size={20} color={'#6B6F80'} />
                            }
                        </TouchableOpacity>
                    </View>



                    : null}





  {getSmsSubs?.map((item)=>{
    return item?.isPaid ?(
        <AvailedPackage
        currentPackage={'a'}
        PackageTitle={item.subscriptionNote}
        SMSPerMonth={item.assignedNoOfSMS}
        // Days={"22 Days"}
        Days={calculateAgo(item?.subscriptionEndDate)}
        SMS={item.assignedNoOfSMS}
        onPressAvailedPackage={() => navigation.navigate('PackageHistory')}
        
        />
    
    ):null
  })}








                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={subscriptionSMSData}
                    keyExtractor={item => item.packageID.toString()}
                    style={styles.flatlist}
                    renderItem={({ item }) =>


                        <TouchableOpacity onPress={() => active(item.packageID)} style={[styles.packageView, item.packageName === "Standard Package" && styles.standard]}>


                            {item.packageName === "Standard Package" ?
                                <View >
                                    <Text style={styles.popular}>Most Popular</Text>
                                </View>
                                // <Text style={styles.popular}>Most Popular</Text>
                                :
                                null
                            }


                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={[styles.title, { marginRight: scale(20) }]}>{item.packageName}</Text>
                                <Text style={[styles.oldPrice, { textDecorationLine: item.baseAmount && 'line-through' }]}>
                                    {item.baseAmount && "Rs."} {item.baseAmount?.toLocaleString()}
                                </Text>
                            </View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={[styles.permonth, { marginRight: scale(20) }]}>{item.noOfSMS} SMS Per Month</Text>
                                <Text style={[styles.title,]}>Rs. {item.packageAmount.toLocaleString()}</Text>
                            </View>

                        </TouchableOpacity>
                    }

                />


                <View style={styles.enableView}>

                    <View style={{ flexDirection: 'row', alignItems: 'center', width: '80%' }}>

                        <View>
                            <Icon IconType={'Feather'} iconName={'settings'} />
                    {showmessage ?
                        <View style={[styles.messageView, { marginTop: verticalScale(10) }]}>
                            <Text style={styles.message}>Lorem ipsum dolor sit amet consectetur. Cras morbi penatibus diam purus ipsum. Sagittis sit adipiscing egestas imperdiet sodales nulla ante. Sollicitudin massa</Text>
                            <TouchableOpacity>
                                <AntDesign name={'delete'} size={20} color={'#6B6F80'} />
                            </TouchableOpacity>
                        </View>
                        : null}

                    {showmessage ?
                        <View style={{ marginTop: verticalScale(10) }}>
                            <SwitchSms
                                title={'Active / InActive'}
                                titleStyle={{ fontSize: AppStyles.fontSize.normalSmall }}
                                myMessage={'notshow'}
                            />
                        </View>
                        : null}
                </View>
                : null}
        </View> */}

            <RBSheet
              ref={refRBSheet}
              closeOnDragDown={true}
              closeOnPressMask={true}
              customStyles={{
                wrapper: {
                  // backgroundColor: "transparent"
                },
                container: {
                  height: '60%',

                  // height: '85%',
                  width: '100%',
                  borderTopLeftRadius: 15,
                  borderTopRightRadius: 15,
                },
                draggableIcon: {
                  backgroundColor: '#9EA2B3',
                  width: '12%',
                  height: '6%',
                },
              }}>
              <PMBottomSheet
                onPressBack={() => refRBSheet.current.close()}
                onPressYes={() => refRBSheet.current.close()}
                titleSave={'Save'}
                titleCancel={'Cancel'}
              />
            </RBSheet>

            <RBSheet
              ref={refRBSheet1}
              closeOnDragDown={true}
              closeOnPressMask={true}
              customStyles={{
                wrapper: {
                  // backgroundColor: "transparent"
                },
                container: {
                  height: moderateScale(340),
                  height: '60%',
                  width: '100%',
                  borderTopLeftRadius: 15,
                  borderTopRightRadius: 15,
                },
                draggableIcon: {
                  backgroundColor: '#9EA2B3',
                  width: '12%',
                  height: '6%',
                },
              }}>
              <PMBottomSheet
                Payment={'show'}
                onPressPaymentConfirm={() => {
                  // Alert.alert(toggleCheckBox);
                  if (toggleCheckBox) {
                    addSMSSubs(
                      selectedPackage,
                      activeButton === 1 ? 'Cash' : 'Card',
                    );
                  }
                }}
                disable={!toggleCheckBox}
                titleCash={'Cash'}
                onPressCashPayment={() => handlePresses(1)}
                buttonStyleCash={
                  activeButton === 1 && {
                    borderColor: AppStyles.color.bluePrimary,
                  }
                }
                titleCard={'Credit/Debit Card'}
                buttonStyleCard={
                  activeButton === 2 && {
                    borderColor: AppStyles.color.bluePrimary,
                  }
                }
                onPressCardPayment={() => handlePresses(2)}
                titleButton={activeButton === 1 ? 'Submit' : 'Next'}
                toggleCheckBox={toggleCheckBox}
                setToggleCheckBox={setToggleCheckBox}
                type={true}
              />
            </RBSheet>

            {appointment.enableSms ? (
              <View style={styles.contact}>
                <TouchableOpacity
                  onPress={contactUpDown}
                  style={styles.contactView}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: '80%',
                    }}>
                    {/* <View>
                            <Icon IconType={'Feather'} iconName={'phone'} />
                        </View> */}

                    <View style={{width: '80%'}}>
                      <Text style={styles.feature}>Include Phone Number</Text>
                      <Text style={styles.sms}>
                        Include Doctor and/or PA’s number in the SMS{' '}
                      </Text>
                    </View>
                  </View>

                  <View>
                    <TouchableOpacity onPress={contactUpDown}>
                      {contact ? (
                        <Feather
                          name={'chevron-right'}
                          size={20}
                          color={'#6B6F80'}
                        />
                      ) : (
                        <Feather
                          name={'chevron-down'}
                          size={20}
                          color={'#6B6F80'}
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>

                {contact ? (
                  // <FlatList
                  //     // style={{ marginHorizontal: scale(0) }}
                  //     // style={{marginVertical:10}}
                  //     data={myContact}
                  //     keyExtractor={(item, index) => index.toString()}
                  //     renderItem={({ item }) => (
                  //         <View>

                  //             <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                  //                 <Text style={styles.drname}>{item.name}</Text>
                  //             </View>
                  //             <Text style={styles.numberStyle}>{item.numbers}</Text>

                  //         </View>
                  //     )}
                  // />

                  // <View>

                  //     <View style={{ marginVertical: verticalScale(10), }}>
                  //         <SwitchSms
                  //             title={'Select all'}
                  //             myMessage={'true'}
                  //             value={appointment?.selectAllNumber}

                  //             onValueChange={handleSelectAllNumber}
                  //         />

                  //     </View>

                  //     <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: verticalScale(10), }}>

                  //         <View>

                  //             <Text style={styles.drname}>Dr [Name]</Text>
                  //             <Text style={styles.numberStyle}>0310 2345 678</Text>
                  //         </View>

                  //         <View>
                  //             <Switch
                  //                 trackColor={{ false: '#9EA2B3', true: "#C1D2FE" }}

                  //                 thumbColor={appointment.drNumber ? AppStyles.color.bluePrimary : 'white'}
                  //                 ios_backgroundColor={AppStyles.color.white}

                  //                 onValueChange={() => handleIndividualNumber('drNumber')}

                  //                 value={appointment?.drNumber}
                  //             />

                  //         </View>
                  //     </View>

                  //     <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: verticalScale(10), }}>

                  //         <View>
                  //             <Text style={styles.drname}>[PA Name]</Text>
                  //             <Text style={styles.numberStyle}>0310 1234 567</Text>
                  //         </View>

                  //         <View>
                  //             <Switch
                  //                 trackColor={{ false: '#9EA2B3', true: "#C1D2FE" }}
                  //                 thumbColor={appointment.paNumber ? AppStyles.color.bluePrimary : 'white'}
                  //                 ios_backgroundColor={AppStyles.color.white}

                  //                 onValueChange={() => handleIndividualNumber('paNumber')}

                  //                 value={appointment?.paNumber}
                  //             />
                  //         </View>

                  //     </View>
                  // </View>

                  <View>
                    <TouchableOpacity
                      style={[
                        styles.drView,
                       ( selectedNumber === 'Dr[Name]' ||settingsData?.smsIsIncludeDoctorNumber) &&
                          styles.numberSelectedView,
                        // settingsData?.smsIsIncludeDoctorNumber &&
                        // styles.numberSelectedView
                      ]}
                      onPress={() =>
                        handleIndividualNumber('drNumber', 'Dr[Name]')
                      }>
                      <Text style={[styles.drname]}>Dr. {userName}</Text>
                      <Text style={styles.numberStyle}>
                        +92 {drNumber?.toString().substring(0, 3)}{' '}
                        {drNumber?.toString().substring(3, 6)}{' '}
                        {drNumber?.toString().substring(6, 10)}
                      </Text>
                    </TouchableOpacity>
                    {assignpa?.paDetails?.cellNumber ? (
                      <TouchableOpacity
                        style={[
                          styles.drView,
                          (selectedNumber === 'Pa[Name]' ||settingsData?.smsIsIncludePaNumber) &&
                            styles.numberSelectedView,
                        ]}
                        onPress={() =>
                          handleIndividualNumber('paNumber', 'Pa[Name]')
                        }>
                        <Text style={styles.drname}>
                          {assignpa?.paDetails?.fullName}
                        </Text>
                        <Text style={styles.numberStyle}>
                          {assignpa?.paDetails?.cellNumber
                            ?.toString()
                            ?.substring(0, 3)}{' '}
                          {assignpa?.paDetails?.cellNumber
                            ?.toString()
                            ?.substring(3, 6)}{' '}
                          {assignpa?.paDetails?.cellNumber
                            ?.toString()
                            ?.substring(6, 9)}{' '}
                          {assignpa?.paDetails?.cellNumber
                            ?.toString()
                            ?.substring(9, 14)}
                        </Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
                ) : null}
              </View>
            ) : null}
          </ScrollView>
        </View>
      )}
    </>
  );
};

export default SmsBundles;

const styles = StyleSheet.create({
  packageView: {
    marginVertical: verticalScale(8),
    borderWidth: 1,
    borderRadius: moderateScale(10),
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(15),
    marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    borderColor: AppStyles.color.greyoutline,
    // height: '20%'
  },

  standard: {},

  title: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  oldPrice: {
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.regular,
    // textDecorationLine: 'line-through',
    color: '#9EA2B3',
  },
  permonth: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#191919',
  },
  flatlist: {
    marginTop: verticalScale(15),
  },
  buttonView: {
    marginVertical: verticalScale(15),
  },
  popular: {
    color: AppStyles.color.bluePrimary,
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.semiBold,
    position: 'absolute',
    top: verticalScale(-17),
    left: scale(1),
    zIndex: 1,
    backgroundColor: 'white',
    // backgroundColor:'red'
  },
  enableView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginTop: verticalScale(15),
    marginBottom: verticalScale(8),
    paddingVertical: verticalScale(10),
    // marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(10),
  },
  contact: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginBottom: verticalScale(10),
    paddingVertical: verticalScale(10),
    // marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(10),
  },
  contactView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // borderWidth: 1,
    // borderColor: AppStyles.color.greyoutline,
    // marginBottom: verticalScale(10),
    // paddingVertical: verticalScale(10),
    // marginHorizontal: scale(10),
    // paddingHorizontal: scale(10),
    // borderRadius: moderateScale(10),
  },

  promotion: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(10),
    marginBottom: verticalScale(10),
  },

  promotionfirstView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promotionalView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingsView: {
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(100),
  },
  feature: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  sms: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    // width:'6%'
  },
  addMessage: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.bluePrimary,
    textDecorationLine: 'underline',
  },
  sendSmsStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  smsView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    // marginHorizontal: scale(10),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(10),
    marginBottom: verticalScale(8),
    borderRadius: moderateScale(10),
  },
  sendsms: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  drname: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    width: '25%',
    // marginHorizontal: scale(15),
  },
  selectedNumber: {
    backgroundColor: AppStyles.color.bluePrimary2,
    borderColor: AppStyles.color.bluePrimary,
    borderWidth: 1,
    borderRadius: moderateScale(5),
    // marginTop:verticalScale(5)
  },
  numberStyle: {
    fontFamily: AppStyles.fontTypes.regular,
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normalSmall,
    width: '75%',
    // marginHorizontal: scale(15),
    // marginBottom: verticalScale(20)
  },
  myMessage: {
    marginTop: verticalScale(20),
  },
  messageView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleMessage: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  message: {
    color: '#545766',
    width: '80%',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.small,
  },

  drView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginVertical: verticalScale(5),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(5),
  },
  numberSelectedView: {
    backgroundColor: AppStyles.color.bluePrimary3,
  },

  requestView: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    // marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(10),
  },

  request: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentStyle: {
    color: '#191919',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  verificationStyle: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  cancelStyle: {
    textAlign: 'center',
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    textDecorationLine: 'underline',
    fontSize: AppStyles.fontSize.normalSmall,
  },
  subscriptionStyle: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  collapsableView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(10),
  },
});
