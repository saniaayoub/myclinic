import React, {useEffect, useRef, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {AppStyles} from '../../../AppStyles';
import {useNavigation} from '@react-navigation/native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from '../../../GlobalStyles';
import ActionSection from './ActionSection';
import ConfirmationSheet from './ConfirmationSheet';
import useAssignPA from '../../../hooks/useAssignPA';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import {setFlag, setSendNextData} from '../../../redux/actions';
import {useDispatch, useSelector} from 'react-redux';

export const QueueCard = ({data, isActive}) => {
  const refRBSheet = useRef();

  const {currentPatient} = data;
  const dispatch = useDispatch();
  const navigate = useNavigation();
  const PADetails = useAssignPA();
  let Status = currentPatient?.isAppointmentPatient
    ? 'Appointment'
    : currentPatient?.isFollowupPatient
    ? 'Follow up'
    : 'Walk In Patient';

  const [selectedAction, setSelectedAction] = useState('diagnosis'); //next, diagnosis, prescribe, followup, more
  const [rbTitle, setRbTitle] = useState('');
  const [rbText, setRbText] = useState('');
  const [rbFunc, setRbFunc] = useState(null);

  useEffect(() => {
    isActive === true && currentPatient
      ? setSelectedAction('next')
      : setSelectedAction('');
  }, [isActive, currentPatient]);

  const getFullDetails = () => {
    dispatch(setFlag(false));
    if (currentPatient !== undefined)
      navigate.navigate('currentPatient', {data: currentPatient});
  };

  const {session} = useSelector(state => state.auth);
  const doctorsendNextPatient = () => {
    data?.nextPatient?.request(
      {
        patientID: currentPatient?.patientId,
      },
      () => {
        console.log('success called uper wala', data?.currentPatient);
        dispatch(setSendNextData(null));
      },
    );
  };

  const sendNextHandler = () => {
    const text = (
      <Text>
        Notify{' '}
        <Text style={{fontWeight: 'bold', color: AppStyles.color.textColor}}>
          {PADetails?.paDetails?.fullName}
        </Text>{' '}
        to send next patient from the queue.
      </Text>
    );
    setRbTitle('Send Next');
    setRbText(text);
    const func = () => {};
    setRbFunc(() => func);
    setTimeout(() => {
      refRBSheet.current.open();
    }, 200);
  };

  return (
    <>
      <Pressable style={styless.card} onPress={getFullDetails}>
        {currentPatient ? (
          <>
            <View style={styless.basicInfo}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.content,
                    paddingLeft: moderateScale(0),
                    lineHeight: moderateScale(30),
                  },
                ]}>
                {currentPatient?.patientName}
              </Text>
              <Text
                style={[
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.normal,
                    paddingLeft: moderateScale(0),
                  },
                ]}>
                0{currentPatient?.cellNumber?.toString().substring(3, 6)}{' '}
                {currentPatient?.cellNumber?.toString().substring(6, 9)}{' '}
                {currentPatient?.cellNumber?.toString().substring(9, 13)}
              </Text>
            </View>
            <View style={styless.otherInfo}>
              <View style={styless.amount}>
                <MaterialCommunityIcons
                  name="cash-multiple"
                  size={moderateScale(20)}
                  color={AppStyles.color.bluePrimary}
                />
                <Text
                  style={[
                    styles.H2Blue,
                    {fontSize: AppStyles.fontSize.normal},
                  ]}>
                  Rs. {currentPatient?.grossAmount?.toLocaleString()}
                </Text>
              </View>
              <Text
                style={[
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.normal,
                    color: AppStyles.color.placeholder,
                    flexWrap: 'wrap',
                    // width:'100%'
                  },
                ]}>
                Dues{' '}
                <Text
                  style={[
                    {
                      color: AppStyles.color.danger,
                      fontFamily: AppStyles.fontTypes.semiBold,
                      width: '100%',
                    },
                  ]}>
                  Rs.{currentPatient?.balanceAmount?.toLocaleString()}
                </Text>
              </Text>
              <Text
                style={[
                  styles.normal,
                  {fontSize: AppStyles.fontSize.normal, marginLeft: 0},
                ]}>
                {`${currentPatient?.age}, ${
                  currentPatient?.gender?.charAt(0).toUpperCase() +
                  currentPatient?.gender?.slice(1)
                }`}
              </Text>
            </View>
          </>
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
                  color: AppStyles.color.neutral,
                  fontWeight: '300',
                  fontFamily: AppStyles.fontTypes.regular,
                },
              ]}>
              {session ? 'Waiting for Patients' : 'No Active Session'}
            </Text>
          </View>
        )}
      </Pressable>
      <ActionSection
        selectedAction={selectedAction}
        setSelectedHandler={value => {
          setSelectedAction(value);
        }}
        waiting={currentPatient === undefined}
        getFullDetails={getFullDetails}
        sendNextHandler={sendNextHandler}
        isActive={isActive && currentPatient}
        diagnosisHandler={() => {
          navigate.navigate('diagnosis', {data: currentPatient});
        }}
        prescribeHandler={() => {
          navigate.navigate('Prescription', {data: currentPatient});
        }}
      />
      <ConfirmationSheet
        refRBSheet={refRBSheet}
        rbFunc={() => {
          doctorsendNextPatient();
        }}
        rbText={rbText}
        rbTitle={rbTitle}
      />
    </>
  );
};

const styless = StyleSheet.create({
  card: {
    // minHeight: '15%',
    width: wp(90),
    display: 'flex',
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: moderateScale(10),
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRadius: AppStyles.borderRadius.main,
    marginBottom: moderateScale(10),
  },
  basicInfo: {
    maxWidth: '50%',
    alignSelf: 'flex-start',
    marginVertical: moderateScale(5),
    // gap: 5,
  },

  otherInfo: {
    maxWidth: '45%',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
  },
});
