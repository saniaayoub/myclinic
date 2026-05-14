import {useIsFocused} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import {FAB} from 'react-native-paper';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale} from 'react-native-size-matters';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import {PopUp} from '../../../components/Popup';
import styles from '../../../GlobalStyles';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import {setAppointData, setSession} from '../../../redux/actions';
import PatientDetails from './PatientDetails';
import {QueueCard} from './QueueCard';
import SwitchComp from '../../../components/Switch';
import RBSheeet from '../../../components/BottomSheet';

const Queue = ({navigation}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const doctorClinic = useDoctorClinic(mode);
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const {session} = useSelector(state => state.auth);

  const refRBSheet = useRef();

  const [mode, setMode] = useState('current');
  const [type, setType] = useState(null);
  const [fabState, setFab] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setFab(false);
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (isFirstLoad) {
      // Fetch data with loader
      console.log(true, 'fectch');
      doctorClinic.session.fetch(true);
      doctorClinic?.queue.fetch(true);
      // Mark first load as complete
      setIsFirstLoad(false);
    }
  }, [isFirstLoad]);

  useEffect(() => {
    if (!isFirstLoad && isFocused) {
      doctorClinic?.queue?.data?.length
        ? doctorClinic?.queue.fetch(false)
        : doctorClinic?.queue.fetch(true);
    }
    dispatch(setAppointData(null));
  }, [isFocused]);

  const endSession = () => {
    doctorClinic.session.end(() => {
      dispatch(setSession(!session));
      refRBSheet.current.close();
    });
  };

  const toggleSwitch = () => {
    if (session) {
      setType('endsession');
      refRBSheet.current.open();
    } else {
      doctorClinic.session.start();
    }
  };

  return (
    <>
      <ScrollView
        style={{backgroundColor: '#ffff', flex: 1}}
        contentContainerStyle={[{paddingBottom: moderateScale(50)}]}>
        <View
          style={{padding: moderateScale(20), paddingTop: moderateScale(10)}}>
          <SwitchComp
            onValueChange={toggleSwitch}
            value={session}
            styles={styles}
            title={session ? 'Active Session' : 'Start Session'}
          />

          <QueueCard data={doctorClinic?.queue} isActive={session} />
        </View>
        <View style={styless.patientDetails}>
          <PatientDetails
            mode={mode}
            setMode={setMode}
            doctorClinic={doctorClinic}
          />
        </View>

        <RBSheeet
          refRBSheet={refRBSheet}
          height={
            type === 'endsession' && doctorClinic?.queue?.data?.length > 0
              ? moderateScale(450)
              : moderateScale(260)
          }>
          {PopUp({
            refRBSheet: refRBSheet,
            title: 'End Session',
            icon: 'power',
            description:
              doctorClinic?.queue?.data?.length > 0
                ? `Your Current Queue shows ${doctorClinic?.queue?.data?.length} patient(s) on your Wait List\n\nKindly press the Cancel button below & move the patients from your current queue to your History Tab.\n\nWarning: Please note that continuing now to End Session will disrupt your cash flow report.\n\nDo you still wish to end this session?`
                : 'Are you sure you want to end this session?',
            function: endSession,
          })}
        </RBSheeet>
      </ScrollView>
      {session && !fabState ? (
        <FAB
          size={Dimensions?.get('screen').width > 600 ? 'large' : 'medium'}
          style={styles.fab}
          icon="plus"
          color={AppStyles.color.white}
          onPress={() => setFab(true)}
        />
      ) : session && fabState ? (
        <View style={[styles.fab, {backgroundColor: null}]}>
          <FAB
            size={Dimensions?.get('screen').width > 600 ? 'large' : 'medium'}
            style={styles.fab2}
            icon="calendar"
            color={AppStyles.color.white}
            onPress={() => {
              navigation.navigate('TodaysAppointmnet', {data: {}});
            }}
          />
          <FAB
            size={Dimensions?.get('screen').width > 600 ? 'large' : 'medium'}
            style={styles.fab2}
            icon="account-plus"
            color={AppStyles.color.white}
            onPress={() => {
              navigation.navigate('CreateP', {data: {}});
            }}
          />

          <FAB
            size={Dimensions?.get('screen').width > 600 ? 'large' : 'medium'}
            style={styles.fab2}
            icon="close"
            color={AppStyles.color.white}
            onPress={() => {
              setFab(false);
            }}
          />
        </View>
      ) : null}
    </>
  );
};

export default Queue;

const styless = StyleSheet.create({
  patientDetails: {
    // marginHorizontal: moderateScale(20),
  },
});
