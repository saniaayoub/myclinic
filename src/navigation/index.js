import {NavigationContainer} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {Alert, AppState, Platform} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Loader from '../components/Loader';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import messaging from '@react-native-firebase/messaging';
import moment from 'moment';
import BootSplash from 'react-native-bootsplash';
import NotificationSounds, {
  playSampleSound,
} from 'react-native-notification-sounds';
import {useApi} from '../api';
import Notification from '../components/NotificationPopUp';
import {OnboardingProvider} from '../context/Onboarding.context';
import useAssignPA from '../hooks/useAssignPA';
import {
  addPAClinic,
  addPatient,
  deleteNotification,
  editCheckedPatient,
  editPatientDetails,
  editRequestPatient,
  fcmStatus,
  removePAClinic,
  requestNextPatient,
  sendNextNotification,
  sessionEnd,
  sessionStart,
  updatePatientFee,
  updateSubscription,
} from '../NotificationService/data';
import {
  setAccessToken,
  setClinic,
  setClinicDashboardData,
  setFCM,
  setIntroductory,
  setLoader,
  setLoggedIn,
  setNotificationData,
  setNumber,
  setPin,
  setRefreshToken,
  setRole,
  setSettingsData,
  setUserName,
} from '../redux/actions';
import {AuthStack} from './AppStack';
import DrawerStack from './DrawerNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppNavContainer = () => {
  const dispatch = useDispatch();
  const navigationRef = useRef();
  const api = useApi();
  const [exist, setExist] = useState('');
  const assignpa = useAssignPA();
  const {
    accessToken,
    loader,
    role,
    clinicDetails,
    rbsheetRef,
    paDetails,
    notiFunc,
    settingsData,
    number,
    password,
    dashboardData,
  } = useSelector(state => state.auth);
  // const accessToken = useSelector((state) => state.auth.accessToken);
  // const refreshToken = useSelector((state) => state.auth.refreshToken);
  // const loggedIn = useSelector((state) => state.auth.loggedIn);
  // const userName = useSelector((state) => state.auth.userName);
  // const role = useSelector((state) => state.auth.role);
  // console.log(accessToken, role);
  useEffect(() => {
    const handleAppStateChange = nextAppState => {
      if (nextAppState === 'active') {
        dispatch(setLoader(false));
        console.log('App is in the foreground');
      } else {
        dispatch(setLoader(false));
        console.log('App is in the background');
      }
    };
    AppState.addEventListener('change', handleAppStateChange);
  }, []);

  // const call = async () => {
  //   const persistedState = await AsyncStorage.getItem('persist:root');
  //   console.log('Persisted State:', JSON.parse(persistedState)?.userReducer);
  // };

  useEffect(() => {
    if (Platform.OS == 'ios') {
      // console.log('iioss');
      PushNotificationIOS.requestPermissions({
        alert: true,
        badge: true,
        sound: true,
        critical: true,
      }).then(
        data => {
          PushNotificationIOS.addEventListener(
            'error',
            function (key, message) {
              Alert.alert('error: ' + message);
            },
          );
        },
        data => {},
      );
    }
  }, []);

  useEffect(() => {
    if (role) {
      setTimeout(() => {
        notificationService();
      }, 1000);
    }
  }, [role]);

  const notificationService = () => {
    // Assume a message-notification contains a "type" property in the data payload of the screen to open
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage.notification,
      );
    });
    // foreGround
    messaging().onMessage(async remoteMessage => {
      let msg = remoteMessage?.data?.msg;
      console.log('msg1', clinicDetails, remoteMessage?.data);
      const details = remoteMessage?.data;
      let cid = Number(remoteMessage?.data?.clinicId);
      let drData = clinicDetails.find(e => e?.clinicId === cid);
      let name = role == 'Doctor' ? 'Your PA' : `Dr. ${drData?.doctorName}`;

      if (msg === 'Add Patient Queue') {
        dispatch(
          setNotificationData({
            ...addPatient,
            description: `${name} added a new patient ${details?.patientName} to the queue`,
          }),
        );
      } else if (msg === 'End Session') {
        dispatch(
          setNotificationData({
            ...sessionEnd,
            description: `${name} has ended the session`,
          }),
        );
      } else if (msg === 'Start Session') {
        dispatch(
          setNotificationData({
            ...sessionStart,
            description: `${name} has started the session`,
          }),
        );
      } else if (msg === 'Request Next Patient') {
        dispatch(
          setNotificationData({
            ...requestNextPatient,
            title: 'Next Patient',
            description: `${name} has requested the patient ${details?.patientName} from the queue`,
          }),
        );
      } else if (msg === 'Send Next Patient') {
        dispatch(
          setNotificationData({
            ...sendNextNotification,
            description: `${name} has sent the next patient from the queue`,
          }),
        );
      } else if (msg === 'Delete Patient Queue') {
        dispatch(
          setNotificationData({
            ...deleteNotification,
            description: `${name} has deleted a patient ${details?.patientName} from the queue`,
          }),
        );
      } else if (msg === 'Fcm Status') {
        dispatch(
          setNotificationData({
            ...fcmStatus,
            description: `${name} has just logged in`,
          }),
        );
      } else if (msg === 'Edit Checked Patient Queue') {
        dispatch(
          setNotificationData({
            ...editCheckedPatient,
            description: `${name} edited a checked patient`,
          }),
        );
      } else if (msg === 'Update Patient Queue Fees') {
        dispatch(
          setNotificationData({
            ...updatePatientFee,
            description: `${name} updated a patient fee`,
          }),
        );
      } else if (msg === 'Add PA Clinic') {
        dispatch(
          setNotificationData({
            ...addPAClinic,
            description: `Dr. ${details?.doctorName} assigned you as a PA of the Clinic`,
          }),
        );
      } else if (msg === 'Remove PA Clinic') {
        dispatch(
          setNotificationData({
            ...removePAClinic,
            description: `Dr. ${details?.doctorName} removed you from the Clinic`,
          }),
        );
      } else if (msg === 'Edit Patient Details') {
        dispatch(
          setNotificationData({
            ...editPatientDetails,
            description: `${name} edited patient details`,
          }),
        );
      } else if (msg === 'Update Subscription') {
        dispatch(
          setNotificationData({
            ...updateSubscription,
            description: `Your subscription status has been updated`,
          }),
        );
      } else if (msg === 'Edit Request Patient') {
        dispatch(
          setNotificationData({
            ...editRequestPatient,
            title:
              Number(details?.waiveAmount) &&
              !Number(details?.additionalCharges)
                ? `Waived Fee - ${name}`
                : name,
            description:
              details?.waiveAmount != 0 &&
              details?.additionalCharges != 0 &&
              details?.appointmentStartDateTime != '0000-00-00T00:00:00.000Z'
                ? `Doctor has Waived Rs. ${Number(
                    details?.waiveAmount,
                  ).toLocaleString()}, added an additional fee of Rs. ${Number(
                    details?.additionalCharges,
                  ).toLocaleString()} and created an appointment on ${moment(
                    details?.appointmentStartDateTime,
                  ).format(
                    'D MMM YYYY [and] hh:mm A',
                  )} for last patient. \n\nSend next patient from the queue.`
                : details?.waiveAmount != 0 && details?.additionalCharges != 0
                ? `Doctor has Waived Rs. ${Number(
                    details?.waiveAmount,
                  ).toLocaleString()} and added an additional fee of Rs. ${Number(
                    details?.additionalCharges,
                  ).toLocaleString()} for last patient. \n\nSend next patient from the queue.`
                : details?.waiveAmount != 0 &&
                  details?.appointmentStartDateTime !=
                    '0000-00-00T00:00:00.000Z'
                ? `Doctor has Waived Rs. ${Number(
                    details?.waiveAmount,
                  ).toLocaleString()} and created an appointment on ${moment(
                    details?.appointmentStartDateTime,
                  ).format(
                    'D MMM YYYY [and] hh:mm A',
                  )} for last patient. \n\nSend next patient from the queue.`
                : details?.additionalCharges != 0 &&
                  details?.appointmentStartDateTime !=
                    '0000-00-00T00:00:00.000Z'
                ? `Doctor has added an additional fee of Rs. ${Number(
                    details?.additionalCharges,
                  ).toLocaleString()} and created an appointment on ${moment(
                    details?.appointmentStartDateTime,
                  ).format(
                    'D MMM YYYY [and] hh:mm A',
                  )} for last patient. \n\nSend next patient from the queue.`
                : details?.waiveAmount != 0
                ? `Doctor has Waived Rs. ${Number(
                    details?.waiveAmount,
                  ).toLocaleString()} for last patient \n\nSend next patient from the queue`
                : details?.additionalCharges != 0
                ? `Doctor has added an additional fee of Rs. ${Number(
                    details?.additionalCharges,
                  ).toLocaleString()} for last patient. \n\nSend next patient from the queue.`
                : details?.appointmentStartDateTime !=
                  '0000-00-00T00:00:00.000Z'
                ? `Doctor has created an appointment on ${moment(
                    details?.appointmentStartDateTime,
                  ).format(
                    'D MMM YYYY [and] hh:mm A',
                  )} for last patient. \n\nSend next patient from the queue.`
                : `Send next patient from the queue.`,
          }),
        );
      }
      NotificationSounds.getNotifications('notification').then(soundsList => {
        // console.log('SOUNDS', JSON.stringify(soundsList));
        playSampleSound(soundsList[9]);
        // if you want to stop any playing sound just call:
        // stopSampleSound();
      });
      if (msg === 'Update Subscription' && role === 'PA') {
        console.log('subscription renew');
      } else {
        rbsheetRef?.current?.open();
        console.log('notfication', msg);
      }
    });

    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage.notification,
          );
          // setInitialRoute(remoteMessage.data.type); // e.g. "Settings"
        }
      });
  };

  const findExist = async () => {
    let e = await AsyncStorage.getItem('exist');
    let a = await AsyncStorage.getItem('accessToken');
    let b = await AsyncStorage.getItem('clinicData');
    let c = await AsyncStorage.getItem('settingsData');
    let d = await AsyncStorage.getItem('role');
    let f = await AsyncStorage.getItem('userName');
    let g = await AsyncStorage.getItem('refreshToken');
    let h = await AsyncStorage.getItem('loggedIn');
    let k = await AsyncStorage.getItem('fcmToken');
    let i = await AsyncStorage.getItem('number');
    let l = await AsyncStorage.getItem('password');
    let m = await AsyncStorage.getItem('dashboardData');
    // console.log(d, 'ssa');
    // console.log(a, b, c, d, f, g, h, 'checkkk');
    dispatch(setAccessToken(JSON.parse(a)));
    dispatch(setClinic(JSON.parse(b)));
    dispatch(setSettingsData(JSON.parse(c)));
    dispatch(setRole(JSON.parse(d)));
    dispatch(setUserName(JSON.parse(f)));
    dispatch(setRefreshToken(JSON.parse(g)));
    dispatch(setLoggedIn(JSON.parse(h)));
    dispatch(setIntroductory(e == 'true' ? false : true));
    dispatch(setFCM(k));
    dispatch(setClinicDashboardData(JSON.parse(m)));
    setExist(e ? 'true' : 'hello');
    dispatch(setNumber(JSON.parse(i)));
    dispatch(setPin(JSON.parse(l)));
    // setTimeout(() => {
    //   BootSplash.hide({fade: true});
    // }, 1000);
  };

  useEffect(() => {
    if (exist) {
      setTimeout(() => {
        BootSplash.hide({fade: true});
      }, 1000);
    }
  }, [exist]);

  const Hal = async (val, val2) => {
    await AsyncStorage.setItem(val2, JSON.stringify(val));
  };

  useEffect(() => {
    findExist();
  }, []);

  useEffect(() => {
    if (settingsData?.smsIsAuto) {
      console.log('settingsData', settingsData);
      Hal(settingsData, 'settingsData');
    }
  }, [settingsData]);

  useEffect(() => {
    if (clinicDetails?.length) {
      Hal(clinicDetails, 'clinicData');
    }
  }, [clinicDetails]);
  useEffect(() => {
    if (number) {
      Hal(number, 'number');
    }
  }, [number]);
  useEffect(() => {
    if (dashboardData) {
      Hal(dashboardData, 'dashboardData');
    }
  }, [dashboardData]);
  useEffect(() => {
    if (password) {
      Hal(password, 'password');
    }
  }, [password]);

  return (
    <NavigationContainer ref={navigationRef}>
      <OnboardingProvider>
        {loader ? <Loader /> : null}
        {/* <TodayAppointmentScreen/> */}
        {/* // <MyTabs/> */}
        {
          accessToken && role ? <DrawerStack /> : <AuthStack />
          // <UpdatedDesignStack/>
          // <HannanUI/>
        }
        <Notification onPress={notiFunc} />
      </OnboardingProvider>
    </NavigationContainer>
  );
};

export default AppNavContainer;
