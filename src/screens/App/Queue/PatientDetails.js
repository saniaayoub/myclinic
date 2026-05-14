import React, {useEffect, useRef, useState} from 'react';
import {Alert, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
// import useDoctorClinic from '../../../hooks/useDoctorClinic';
import {useNavigation} from '@react-navigation/native';
import useAssignPA from '../../../hooks/useAssignPA';
import {setIndex, setLoader, setSendNextData} from '../../../redux/actions';
import ConfirmationSheet from './ConfirmationSheet';
import CurrentPatientSection from './CurrentPatientSection';
import HistoryCard from './HistoryCard';
import RBSheet from 'react-native-raw-bottom-sheet';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomButton from '../../../components/Button';
import {windowWidth} from '../../../utils/Dimensions';
import RBSheeet from '../../../components/BottomSheet';

const PatientDetails = ({mode, setMode, doctorClinic}) => {
  const dispatch = useDispatch();
  const {index, sendNextData, session, role, clinicDetails} = useSelector(
    state => state.auth,
  );
  const api = useApi();
  const refOkayRBSheet = useRef();
  const refRBSheet = useRef();
  const navigation = useNavigation();

  const [history, setHistory] = useState([]);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const [rbTitle, setRbTitle] = useState('');
  const [rbText, setRbText] = useState('');
  const [rbFunc, setRbFunc] = useState(null);

  const [rbPatient, setRbPatient] = useState(null);
  const [details, setDetails] = useState();
  const PADetails = useAssignPA();

  useEffect(() => {
    if (isFirstLoad) {
      getHistory(true);
    } else {
      getHistory(false);
    }
  }, [mode]);

  useEffect(() => {
    if (index) {
      getData(index);
    } else {
      getData(0);
    }
  }, []);

  const getData = i => {
    dispatch(setIndex(i));
  };

  const getHistory = load => {
    load && dispatch(setLoader(true));

    api
      .getPatientQueueChecked({clinicID: null})
      .then(res => {
        console.log(res?.data);
        setHistory(res?.data?.body);
      })
      .catch(err => {
        setHistory([]);
        if (err?.response?.status === 403) {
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

  useEffect(() => {
    if (session && isFirstLoad) {
      getHistory(true);

      setIsFirstLoad(false);
    } else if (session && !isFirstLoad) {
      getHistory(false);
    } else {
      console.log('here2 nul');
      setHistory([]);
    }
  }, [doctorClinic?.queue?.currentPatient, session]);

  const sendNextPatient = (id, item) => {
    // console.log(item?.patientdId, 'itemn', item, 'nechy wala');
    doctorClinic?.queue?.sendNext?.send(item?.patientId, () => {
      console.log(item?.patientdId, 'itemn', item, 'nechy wala');

      refRBSheet.current.close();
      doctorClinic?.queue?.fetch(false);
      getHistory(false);
    });
  };

  const onSendPatient = item => {
    setDetails(item);
    const text = (
      <Text>
        Notify{' '}
        <Text style={{fontWeight: 'bold', color: AppStyles.color.textColor}}>
          {PADetails?.paDetails?.fullName
            ? PADetails?.paDetails?.fullName
            : 'your PA'}
        </Text>{' '}
        to send{' '}
        <Text style={{fontWeight: 'bold', color: AppStyles.color.textColor}}>
          {item?.patientName}
        </Text>{' '}
        from the queue.
      </Text>
    );

    // if (sendNextData) {
    //   Alert.alert(
    //     `Token# ${item.token_number} is currently with the doctor please wait for the call.`,
    //   );
    // } else {
    setRbTitle('Send Next');
    setRbText(text);
    setTimeout(() => {
      refRBSheet.current.open();
    }, 200);
    // }
  };

  const deleteHandler = item => {
    const text = (
      <Text>
        Are you sure you want to delete the patient{' '}
        <Text style={{fontWeight: 'bold', color: AppStyles.color.textColor}}>
          {item?.patientName}
        </Text>{' '}
        from the queue? This action cannot be undone.
      </Text>
    );
    setRbPatient(item);
    setRbTitle('Delete Patient');
    setRbText(text);
    console.log('I am caled 1', item);

    const func = () => {
      console.log('I am caled');
      doctorClinic?.queue?.delete(null, item?.patientId);
    };
    setRbFunc(() => func);
    setTimeout(() => {
      refRBSheet.current.open();
    }, 200);
  };

  const editHandler = data => {
    navigation.navigate('EditPatient', {
      data,
    });
  };

  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          marginHorizontal: moderateScale(20),
          marginBottom: moderateScale(15),
          marginTop: moderateScale(-10),
        }}>
        <TouchableOpacity
          onPress={() => setMode('current')}
          style={[
            mode === 'current' ? styles.selected : styles.Notselected,
            {width: '50%'},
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
          onPress={() => setMode('history')}
          style={[
            mode === 'history' ? styles.selected : styles.Notselected,
            {width: '50%'},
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
      <ScrollView>
        {mode == 'history' ? (
          history?.length ? (
            <HistoryCard data={history} navigation={navigation} role={role} />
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
                No Data in history
              </Text>
            </View>
          )
        ) : doctorClinic?.queue?.data?.length ? (
          <CurrentPatientSection
            data={doctorClinic?.queue?.data}
            onSendPatient={onSendPatient}
            deleteHandler={deleteHandler}
            editHandler={editHandler}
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
              {`${
                mode === 'history' ? 'Patient FEDIT' : 'Queue'
              } is currently empty`}
            </Text>
          </View>
        )}
      </ScrollView>
      <ConfirmationSheet
        refRBSheet={refRBSheet}
        rbText={rbText}
        rbTitle={rbTitle}
        rbFunc={() => {
          rbTitle === 'Send Next'
            ? sendNextPatient(rbPatient?.patientId, details)
            : rbFunc();
        }}
        name={rbPatient?.patientName}
        success={() => {
          setTimeout(() => {
            refOkayRBSheet.current.open();
          }, 200);
        }}
      />
      <RBSheeet refRBSheet={refOkayRBSheet} height={moderateScale(260)}>
        <View
          style={[
            {
              backgroundColor: AppStyles.color.white,
              alignItems: 'center',
              width: widthPercentageToDP(100),
              alignSelf: 'baseline',
            },
          ]}>
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(48 / 2),
              backgroundColor: AppStyles.color.greenSuccess,
              width: moderateScale(48),
              height: moderateScale(48),
              justifyContent: 'center',
              marginVertical: moderateScale(5),
            }}>
            <MaterialCommunityIcons
              name={'check-outline'}
              size={moderateScale(24)}
              color={AppStyles.color.greenOutline}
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
            Patient Deleted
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
            {`${rbPatient?.patientName} is deleted from the queue`}
          </Text>
        </View>
        <View style={[styles.buttonView, {gap: 10}]}>
          <CustomButton
            // Width={windowWidth * 0.42}
            textColor={'white'}
            borderColor={AppStyles.color.bluePrimary}
            align={'center'}
            color={AppStyles.color.bluePrimary}
            onPress={() => {
              refOkayRBSheet.current.close();
            }}
            title={'Okay'}
          />
        </View>
      </RBSheeet>
    </>
  );
};

export default PatientDetails;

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
