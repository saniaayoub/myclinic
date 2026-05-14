import {CheckBox, Layout, Text} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Fontawesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import DiagnoseSvg from '../../../assets/images/DiagnosisSvg.svg';
import Ellipse from '../../../assets/images/Ellipse.svg';
import Ellipse2 from '../../../assets/images/Ellipse2.svg';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import PatientCard from '../../../components/UComponent/PatientCard';
import FormInput from '../../../components/form';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import useEditRequestPatientNew from '../../../hooks/useEditRequestPatientNew';
import {
  setAppointData,
  setAppointmentFlag,
  setFollowUpObject,
  setForConditions,
  setSendNextData,
} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import BottomSheet from '../Appointments/AppointmentBT';
import Vitals from '../../../components/Vitals';
import {useIsFocused} from '@react-navigation/native';
import getDoctorClinicId from '../../../utils/getDoctorClinicId';
import {
  groupAndCountServices,
  handleMessaging,
  hasChanges,
  sendSMS,
} from '../../../utils/functions';

const CurrentCard = ({navigation, route}) => {
  const dispatch = useDispatch();
  const FollowUpBTSheet = useRef();
  const api = useApi();
  const doctorClinic = useDoctorClinic('current');
  const {clinicDetails, appointData, index, role, followupObject, flag} =
    useSelector(state => state.auth);
  const doctorClinicID = getDoctorClinicId(clinicDetails, index, role);
  const isFocus = useIsFocused();
  const [vitalSwitch, setVitalSwitch] = useState(false);
  const minimumDate = moment().toDate();
  const refRBSheet = useRef();
  const [type, setType] = useState('');
  const [selectedPercent, setSelectedPercent] = useState(0); // Default selected value
  const percentages = [25, 50, 75, 100];
  const [disable, setDisable] = useState(false);
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState(false);
  const [dateInput, setDateInput] = useState('');
  const [dateVal, setDateVal] = useState('');
  const [showDate, setShowDate] = useState(false);
  const [show, setShow] = useState(false);
  const [prevInfo, setPrevInfo] = useState(null);
  const [addIntoWaive, setAddIntoWav] = useState(false);
  const [addcharge, setAddcharge] = useState('');
  const [waivefeee, setWaivefeee] = useState('');
  const [addpartial, setAddpartial] = useState('');
  const [percent, setPercent] = useState('');

  const [addFeeTypes, setAddFeeTypes] = useState([
    // {feeName: 'OPD', feeAmount: 500},
    {feeName: 'Vaccination', feeAmount: 1500},
    {feeName: 'IV Drip', feeAmount: 1500},
  ]);

  const [feeTypes, setFeeTypes] = useState([
    {
      serviceName: 'OPD',
      serviceFees:
        role == 'Doctor'
          ? clinicDetails[0]?.clinicFees
          : clinicDetails[index]?.clinicFees,
    },
  ]);

  const editRequest = useEditRequestPatientNew({
    successCallBack: () => {
      navigation.goBack();
      dispatch(setSendNextData(null));
    },
  });

  useEffect(() => {
    const groupedServices = groupAndCountServices(
      route?.params?.data?.patientOPDDetail,
    );

    setFeeTypes(groupedServices);
    getAddFees();
    dispatch(setFollowUpObject(null));
    editRequest.form.setFieldValue('patientId', route?.params?.data?.patientId);
  }, []);

  useEffect(() => {
    if (isFocus) {
      getMedicalInfo();
      if (appointData) {
        console.log(appointData, 'dtae');
        FollowUpBTSheet.current.open();
      }
    }
  }, [isFocus]);

  useEffect(() => {
    if (followupObject) {
      editRequest?.form?.setFieldValue('isAppointment', true);
      editRequest?.form?.setFieldValue(
        'appointmentIsOpd',
        followupObject?.isOpd,
      );
      editRequest?.form?.setFieldValue(
        'appointmentAppliedFees',
        followupObject?.appliedFees,
      );
      editRequest?.form?.setFieldValue(
        'appointmentStartDateTime',
        followupObject?.appointmentStartDateTime,
      );
      editRequest?.form?.setFieldValue(
        'appointmentEndDateTime',
        followupObject?.appointmentEndDateTime,
      );
      FollowUpBTSheet.current.close();
    }
  }, [followupObject]);

  const getMedicalInfo = () => {
    api
      .getOPDetails({opdId: route?.params?.data?.opdId})
      .then(res => {
        console.log(res?.data?.body, 'med info');
        setPrevInfo(res?.data?.body);
      })
      .catch(err => {
        console.log(err?.response, 'aaa');
      });
  };

  const addMoreServices = () => {
    let opd = false;
    let temp = [];
    feeTypes?.forEach(e => {
      if (e?.serviceName === 'OPD') {
        opd = true;
      }
    });

    let filterd = feeTypes?.filter(e => e?.serviceName !== 'OPD');
    temp = filterd.flatMap(service =>
      service.serviceId !== null
        ? Array(service.count).fill(service.serviceId)
        : [],
    );

    let body = {
      doctorClinicId: doctorClinicID,
      opdId: route?.params?.data?.opdId,
      isOpd: opd,
      appliedFees: temp,
    };
    api
      .editPatientQueuFees(body)
      .then(res => {
        console.log(res?.data, 'edit fee');
      })
      .catch(err => {
        console.log(err?.response, 'aaa');
      });
  };

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        setAddFeeTypes(res?.data?.body);
      })
      .catch(err => {
        api.sessionTimeOut(err);
      });
  };

  const Followup = () => {
    const [selectedDate, setSelectedDate] = useState('');

    const handleDayPress = day => {
      setSelectedDate(day.dateString);
    };

    return (
      <View style={{flex: 1}}>
        <BottomSheet
          refRBSheet={FollowUpBTSheet}
          onPressCancel={() => {
            FollowUpBTSheet.current.close();
            setTimeout(() => {
              dispatch(setAppointData(null));
            }, 1000);
          }}
          sTime={appointData?.dateObj?.startTime}
          eTime={appointData?.dateObj?.endTime}
          sDate={appointData?.dateObj?.startTime}
          onsuccess={val => console.log(val)}
          markedDates={{
            [selectedDate]: {
              selected: true,
              disableTouchEvent: true,
              selectedDotColor: 'orange',
            },
          }}
          controll={false}
          info={route?.params?.data}
          // onStateChange={updateState}
          onCalendarPress={handleDayPress}
          screenName={true}
          fee={[
            {
              serviceName: 'OPD',
              serviceFees:
                role == 'Doctor'
                  ? clinicDetails[0]?.clinicFees
                  : clinicDetails[index]?.clinicFees,
            },
          ]}
          addFee={addFeeTypes ? addFeeTypes : 'no'}
        />
      </View>
    );
  };
  const refPrev = useRef();

  const PreviousHistory = () => {
    return (
      <View style={{alignItems: 'center'}}>
        <View style={[styles.notiIcon]}>
          <MaterialCommunityIcons
            name={'history'}
            size={moderateScale(24)}
            color={AppStyles.color.bluePrimary}
          />
        </View>
        <Text
          style={[
            styles.H2,
            styles.heading,
            {marginBottom: moderateScale(-10)},
          ]}>
          Previous History
        </Text>

        <View
          style={[
            styless.addCards,
            {width: '90%', justifyContent: 'space-between', marginBottom: 0},
          ]}>
          <Text
            style={[
              styles.H1,
              {
                fontSize: AppStyles.fontSize.normal,
                paddingLeft: moderateScale(4),
              },
            ]}>
            Prescription
          </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('finalprescription', {
                patient: route.params.data,
                medication: route?.params?.data?.patientOPDMedicine,
                test: route?.params?.data?.patientOPDLabTest,
                prescriptionUrl: route?.params?.data?.prescriptionUrl,
              });
            }}>
            <AntDesign
              name="arrowright"
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </TouchableOpacity>
        </View>
        {prevInfo?.patientOPDVitals?.length ? (
          <Vitals prevInfo={prevInfo?.patientOPDVitals[0]} />
        ) : null}

        {prevInfo?.patientOPDDiagnosis[0] ? (
          <View
            style={[
              styless.addCards,
              {flexDirection: 'column', width: '90%', alignItems: 'flex-start'},
            ]}>
            <Text style={[styles.boldTxt]}>Diagnosis</Text>
            <Text
              style={[
                {
                  fontFamily: AppStyles.fontTypes.regular,
                  fontSize: AppStyles.fontSize.normalSmall,
                  color: AppStyles.color.placeholder,
                },
              ]}>
              {prevInfo?.patientOPDDiagnosis[0]?.dataValue}
            </Text>
          </View>
        ) : null}

        <CustomButton
          Width={windowWidth * 0.9}
          align={'center'}
          marginT={moderateScale(20)}
          title={'Okay'}
          onPress={() => {
            refPrev?.current?.close();
          }}
          fontSize={AppStyles.fontSize.normalSmall}
        />
      </View>
    );
  };

  const calculateWaive = () => {
    if (editRequest.form.errors.waiveAmount) {
      return;
    }
    let t =
      route?.params?.data?.netAmount +
      Number(
        editRequest?.form?.values?.additionalCharges?.replace(/[^0-9]/g, ''),
      );

    if (Number(waivefeee?.replace(/[^0-9]/g, '')) > t) {
      setWaivefeee('');
      editRequest.form.setFieldValue('waiveAmount', '');
      Alert.alert(
        `Waive fee should be less than or equal to Total charges ${t}`,
      );
    } else {
      if (!editRequest.form.errors.waiveAmount && waivefeee) {
        editRequest.form.setFieldValue('waiveAmount', waivefeee);
        refRBSheet.current.close();
      }
    }
  };

  const editCheckPatient = async () => {
    await api
      .editCheckedPatient({
        patientId: route?.params?.data?.patientId,
        additionalCharges: editRequest?.form?.values?.additionalCharges
          ? Number(
              editRequest?.form?.values?.additionalCharges.replace(
                /[^0-9]/g,
                '',
              ),
            )
          : 0,
        waiveAmount: editRequest?.form?.values?.waiveAmount
          ? Number(
              editRequest?.form?.values?.waiveAmount.replace(/[^0-9]/g, ''),
            )
          : 0,
        isAppointment: followupObject ? true : false,
        appointmentIsOpd: followupObject?.isOpd ? followupObject?.isOpd : false,
        appointmentAppliedFees: followupObject?.appliedFees
          ? followupObject?.appliedFees
          : [],
        appointmentStartDateTime: followupObject?.appointmentStartDateTime
          ? followupObject?.appointmentStartDateTime
          : null,
        appointmentEndDateTime: followupObject?.appointmentEndDateTime
          ? followupObject?.appointmentEndDateTime
          : null,

        // : '0000-00-00T00:00:00.000Z',
      })
      .then(res => {
        navigation.goBack();
        let check2 =
          settingsData?.smsIsAuto &&
          settingsData?.smsIsCreationOfAppointment &&
          followupObject;
        check2
          ? dispatch(
              setClinic([
                {
                  ...clinicDetails[index],
                  consumedNoOfSMS: clinicDetails[index].consumedNoOfSMS + 1,
                },
              ]),
            )
          : null;
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(e => {
        console.log(e);
      });
  };

  const AmountCard = ({title, bold, extra, amount}) => {
    return (
      <View style={[{width: '100%', flexDirection: 'row'}]}>
        <View style={[{width: '50%'}]}>
          <Text
            style={[
              {
                color: bold
                  ? AppStyles.color.textColor
                  : AppStyles.color.placeholder,
                fontFamily: AppStyles.fontTypes.semiBold,
                fontSize: bold
                  ? AppStyles.fontSize.normal
                  : AppStyles.fontSize.normal,
              },
            ]}>
            {title}
          </Text>
        </View>
        <View style={[{width: '50%'}]}>
          <Text
            style={[
              styles.textSmall,
              {
                color: bold
                  ? AppStyles.color.textColor
                  : AppStyles.color.placeholder,
                textAlign: 'right',
                fontSize: bold
                  ? AppStyles.fontSize.normal
                  : AppStyles.fontSize.normal,
              },
            ]}>
            {extra ? (
              <Text
                style={[
                  {
                    color: AppStyles.color.placeholder,
                    fontFamily: AppStyles.fontTypes.bold,
                    textAlign: 'right',
                    fontSize: AppStyles.fontSize.normalSmall,
                  },
                ]}>
                -{' '}
              </Text>
            ) : null}
            Rs. {amount}
          </Text>
        </View>
      </View>
    );
  };

  const Total = ({mFlag, sub = true, waived = true}) => {
    return (
      <View
        style={[
          styless.addCards,
          {flexDirection: 'column'},
          mFlag ? {marginBottom: 0} : null,
        ]}>
        {sub ? (
          <AmountCard
            title={'Subtotal'}
            amount={
              flag
                ? Number(
                    route?.params?.data?.netAmount +
                      Number(
                        editRequest?.form?.values?.additionalCharges?.replace(
                          /[^0-9]/g,
                          '',
                        ),
                      ) +
                      Number(route?.params?.data?.waivedAmount),
                  ).toLocaleString()
                : Number(
                    route?.params?.data?.netAmount +
                      Number(
                        editRequest?.form?.values?.additionalCharges?.replace(
                          /[^0-9]/g,
                          '',
                        ),
                      ),
                  ).toLocaleString()
            }
          />
        ) : null}

        {waived ? (
          <AmountCard
            title={'Waived Amount'}
            extra={'-'}
            amount={
              !editRequest.form.errors.waiveAmount
                ? Number(
                    editRequest.form.values.waiveAmount.replace(/[^0-9]/g, ''),
                  ).toLocaleString()
                : 0
            }
          />
        ) : null}

        <AmountCard
          title={'Grand Total'}
          bold={true}
          amount={(
            (editRequest.form.values.waiveAmount
              ? route?.params?.data?.grossAmount
              : route?.params?.data?.netAmount) +
            Number(
              editRequest?.form?.values?.additionalCharges?.replace(
                /[^0-9]/g,
                '',
              ),
            ) -
            Number(
              !editRequest.form.errors.waiveAmount
                ? editRequest?.form?.values?.waiveAmount?.replace(/[^0-9]/g, '')
                : 0,
            )
          ).toLocaleString()}
        />
        {editRequest?.form?.values?.collectedAmount && (
          <View
            style={{
              width: '100%',
              borderBottomWidth: 1,
              borderBottomColor: AppStyles.color.greyoutline,
              marginVertical: moderateScale(10),
            }}
          />
        )}

        {editRequest?.form?.values?.collectedAmount ? (
          <AmountCard
            title={'Partial Payment'}
            extra={'-'}
            amount={editRequest?.form?.values?.collectedAmount}
          />
        ) : null}
        {editRequest?.form?.values?.collectedAmount && (
          <View
            style={{
              width: '100%',
              borderBottomWidth: 1,
              borderBottomColor: AppStyles.color.greyoutline,
              marginVertical: moderateScale(10),
            }}
          />
        )}
        {editRequest?.form?.values?.collectedAmount ? (
          <AmountCard
            title={'Balance Amount'}
            bold={true}
            amount={(
              (editRequest?.form?.values?.waiveAmount
                ? route?.params?.data?.grossAmount
                : route?.params?.data?.netAmount) +
              Number(
                editRequest?.form?.values?.additionalCharges
                  ? editRequest?.form?.values?.additionalCharges?.replace(
                      /[^0-9]/g,
                      '',
                    )
                  : 0,
              ) -
              Number(
                !editRequest.form.errors.waiveAmount
                  ? editRequest?.form?.values?.waiveAmount?.replace(
                      /[^0-9]/g,
                      '',
                    )
                  : 0,
              ) -
              Number(
                editRequest?.form?.values?.collectedAmount
                  ? editRequest?.form?.values?.collectedAmount?.replace(
                      /[^0-9]/g,
                      '',
                    )
                  : 0,
              )
            ).toLocaleString()}
          />
        ) : null}
      </View>
    );
  };

  const Fee = ({e}) => {
    return (
      <TouchableOpacity style={styles.alignCenter}>
        <View
          style={[
            styles.opdImg,

            {
              backgroundColor: AppStyles.color.bluePrimary3,
              paddingTop: moderateScale(2),
            },
          ]}>
          <Text
            style={[styles.textSmall, {color: AppStyles.color.bluePrimary}]}>
            {e?.serviceName} ({e?.serviceFees?.toLocaleString()})
            {e?.count > 1 ? ` x${e?.count?.toLocaleString()}` : null}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const AddFees = ({billItemsList}) => {
    let array;
    if (billItemsList?.length > 1) {
      array = [billItemsList[0], billItemsList[1]];
    } else {
      array = [billItemsList[0]];
    }

    return (
      <View style={[styles.opdFee, {alignItems: 'center'}]}>
        {array?.map((e, i) => {
          return <Fee e={e} />;
        })}
        {billItemsList.length > 2 ? (
          <TouchableOpacity
            style={{marginLeft: 5}}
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
        {show
          ? billItemsList
              ?.filter((e, i) => i > 1)
              ?.map(e => {
                return <Fee e={e} />;
              })
          : null}
      </View>
    );
  };
  const [disableCheckbox, setDisableCheckbox] = useState(false);

  const WaiveFee = (cancel, waiveFeeFunc) => {
    let addChar = editRequest?.form?.values?.additionalCharges
      ? Number(
          editRequest?.form?.values?.additionalCharges?.replace(/[^0-9]/g, ''),
        )
      : 0;
    const calculateWaive = (percent, addIntoWaive) => {
      let t = route?.params?.data?.netAmount + (addIntoWaive ? addChar : 0);

      const totalWaive = t * (percent / 100);

      setWaivefeee(totalWaive?.toLocaleString());
      setSelectedPercent(percent);
    };
    let total = flag
      ? Number(
          route?.params?.data?.netAmount +
            Number(
              editRequest?.form?.values?.additionalCharges?.replace(
                /[^0-9]/g,
                '',
              ),
            ) +
            Number(route?.params?.data?.waivedAmount),
        )
      : Number(
          route?.params?.data?.netAmount +
            Number(
              editRequest?.form?.values?.additionalCharges?.replace(
                /[^0-9]/g,
                '',
              ),
            ),
        );

    return (
      <Layout style={{flex: 1}}>
        <View style={styles.notiView}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'percent'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text style={[styles.heading]}>Waive Fee</Text>
          <View style={styless.optionsContainer}>
            {percentages.map(percent => (
              <TouchableOpacity
                key={percent}
                style={[
                  styless.optionBox,
                  selectedPercent === percent && styless.selectedBox,
                ]}
                onPress={() => {
                  calculateWaive(percent, addIntoWaive);
                  setDisableCheckbox(false);
                  setPercent(percent);
                }}>
                <Text style={[styless.optionText]}>{percent}%</Text>
              </TouchableOpacity>
            ))}
          </View>
          <FormInput
            leftText={'Rs. '}
            labelValue={waivefeee}
            onChangeText={text => {
              if (total >= Number(text?.replace(/[^0-9]/g, ''))) {
                let value = text.replace(/\D/g, '');
                // Add commas for thousands separator
                value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                setSelectedPercent('');

                setWaivefeee(value);

                setDisableCheckbox(true);
                setAddIntoWav(false);
              }
            }}
            max={9}
            error={editRequest.form.errors.waiveAmount}
            width={'100%'}
            placeholderText={'Enter Amount'}
            keyboardType={'numeric'}
          />
        </View>
        {disableCheckbox ? null : (
          <View
            style={[
              styless.optionsContainer,
              {
                paddingHorizontal: moderateScale(20),
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                marginVertical: moderateScale(15),
              },
            ]}>
            <CheckBox
              style={{
                marginTop:
                  Platform.OS === 'ios' ? moderateScale(2) : moderateScale(7),
              }}
              tintColor={
                Platform.OS === 'android'
                  ? {
                      true: AppStyles.color.bluePrimary,
                      false: AppStyles.color.white,
                    }
                  : AppStyles.color.textColor
              }
              disabled={disableCheckbox}
              onFillColor={AppStyles.color.bluePrimary}
              status="primary"
              checked={addIntoWaive}
              onChange={() => {
                calculateWaive(selectedPercent, !addIntoWaive);
                setAddIntoWav(!addIntoWaive);
              }}
            />
            <Text
              style={[
                styles.text1,
                {marginTop: moderateScale(3), marginLeft: moderateScale(15)},
              ]}>
              Add any additional fees into the calculation of total waived fee.
            </Text>
          </View>
        )}

        <View
          style={[
            styles.buttonView,
            {marginTop: disableCheckbox ? moderateScale(30) : 0},
          ]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            onPress={cancel}
            align={'center'}
            color={AppStyles.color.white}
            title={'Cancel'}
          />
          <CustomButton
            disabled={!waivefeee}
            onPress={waiveFeeFunc}
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Waive Fee'}
          />
        </View>
      </Layout>
    );
  };

  const PartialPay = (cancel, partialPayFunc) => {
    let total =
      (editRequest.form.values.waiveAmount
        ? route?.params?.data?.grossAmount
        : route?.params?.data?.netAmount) +
      Number(
        editRequest?.form?.values?.additionalCharges?.replace(/[^0-9]/g, ''),
      ) -
      Number(
        !editRequest.form.errors.waiveAmount
          ? editRequest?.form?.values?.waiveAmount?.replace(/[^0-9]/g, '')
          : 0,
      );

    return (
      <Layout style={{flex: 1}}>
        <View style={styles.notiView}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'wallet-outline'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text style={[styles.heading, {marginBottom: moderateScale(-10)}]}>
            Partial Pay
          </Text>

          <FormInput
            leftText={'Rs. '}
            labelValue={addpartial}
            onChangeText={text => {
              if (total >= Number(text?.replace(/[^0-9]/g, ''))) {
                let value = text.replace(/\D/g, '');

                value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

                setAddpartial(value);
              }
            }}
            max={9}
            error={editRequest.form.errors.collectedAmount}
            width={'100%'}
            placeholderText={'Enter Amount'}
            keyboardType={'numeric'}
          />
        </View>
        <View style={[styles.buttonView, {marginTop: moderateScale(20)}]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            onPress={cancel}
            align={'center'}
            color={AppStyles.color.white}
            title={'Cancel'}
          />
          <CustomButton
            onPress={partialPayFunc}
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Continue'}
            disabled={!addpartial}
          />
        </View>
      </Layout>
    );
  };
  const AdditionalCharges = (cancel, additionalChargeFunc) => {
    return (
      <View>
        <View style={styles.notiView}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'cash-multiple'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>

          <Text style={[styles.heading, {marginBottom: moderateScale(-10)}]}>
            Additional Charges
          </Text>

          <View
            style={{
              width: '100%',
              marginBottom: hp(3),
            }}>
            <FormInput
              max={9}
              leftText={'Rs. '}
              width={'100%'}
              placeholderText={'Amount'}
              keyboardType={'numeric'}
              // error={editRequest.form.errors.additionalCharges}
              // labelValue={editRequest?.form?.values?.additionalCharges}
              // onChangeText={text => {
              //   let value = text.replace(/\D/g, '');

              //   // Add commas for thousands separator
              //   value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              //   editRequest.form.setFieldValue('additionalCharges', value);

              // }}
              error={editRequest.form.errors.additionalCharges}
              labelValue={addcharge}
              onChangeText={text => {
                let value = text.replace(/\D/g, '');

                // Add commas for thousands separator
                value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                setAddcharge(value);
              }}
            />
            {/* <FormRemarks
              placeholderText={'Enter Notes (optional)'}
              height={hp(15)}
              width={'100%'}
              align={'flex-start'}
            /> */}
          </View>
        </View>
        <View style={[styles.buttonView, {marginTop: moderateScale(-10)}]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            textColor={AppStyles.color.bluePrimary}
            onPress={cancel}
            align={'center'}
            color={AppStyles.color.white}
            title={'Cancel'}
            fontSize={AppStyles.fontSize.normalSmall}
          />
          <CustomButton
            onPress={additionalChargeFunc}
            disabled={!addcharge}
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Add Fee'}
          />
        </View>
      </View>
    );
  };

  const FollowUp = (cancel, followUpFunc) => {
    return (
      <Layout style={{flex: 1}}>
        <View style={styles.notiView}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'calendar'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text style={[styles.heading, {marginBottom: moderateScale(-10)}]}>
            Follow Up Appointment
          </Text>

          <View style={[styless.input]}>
            <TouchableOpacity
              onPressIn={() => setShowDate(true)}
              style={styless.dateInput}>
              <Text
                style={[
                  {
                    fontFamily: 'NotoSans-Regular',
                    color: AppStyles.color.neutral,
                    fontSize: AppStyles.fontSize.normal,
                  },
                ]}>
                {dateVal ? dateVal : 'Select Date'}
              </Text>
              <MaterialCommunityIcons
                name={'calendar-range-outline'}
                size={moderateScale(20)}
                color={AppStyles.color.neutral}
              />
            </TouchableOpacity>

            <DatePicker
              modal
              minimumDate={minimumDate}
              mode={'datetime'}
              open={showDate}
              date={date}
              onConfirm={dateTime => {
                setShowDate(false);
                let formatedDate = moment(dateTime).format(
                  'hh:mm a ddd, DD/MMM/YYYY',
                );
                const final = dateTime.toISOString();
                setDateInput(final);
                setDateVal(formatedDate);
              }}
              onCancel={() => {
                setShowDate(false);
              }}
            />
          </View>

          <View style={styles.buttonView}>
            <CustomButton
              borderColor={AppStyles.color.greyoutline}
              Width={windowWidth * 0.42}
              onPress={cancel}
              align={'center'}
              color={AppStyles.color.white}
              title={'Cancel'}
            />
            <CustomButton
              onPress={followUpFunc}
              MarginL={AppStyles.globalPads.all}
              Width={windowWidth * 0.42}
              align={'center'}
              title={'Confirm'}
            />
          </View>
        </View>
      </Layout>
    );
  };

  const UpdateRBComp = (cancel, onPress) => {
    return (
      <View style={{flex: 1}}>
        <View style={styles.notiView}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'bell'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text
            style={[
              styles.heading,
              {marginBottom: moderateScale(-10), marginTop: moderateScale(-10)},
            ]}>
            {'Update'}
          </Text>
          <Text style={styles.notiText}>
            Are you sure you want to update this record? This action will be
            irreversible.
          </Text>
        </View>

        <View style={[styles.buttonView, {marginTop: moderateScale(-10)}]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            textColor={AppStyles.color.bluePrimary}
            color={AppStyles.color.white}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Cancel'}
            onPress={cancel}
            fontSize={AppStyles.fontSize.normalSmall}
          />
          <CustomButton
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Confirm'}
            onPress={onPress}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </View>
    );
  };

  const AddCards = ({
    title,
    iconName,
    mFlag,
    onPress,
    value,
    description,
    deleteFunc,
    hideRightBtn,
    disable,
  }) => {
    const Check = () => {
      return iconName === 'payments' ? (
        <MaterialCommunityIcons
          name={'cash-multiple'}
          size={25}
          color={AppStyles.color.placeholder}
        />
      ) : iconName === 'percent' ? (
        <Feather
          name={iconName}
          size={25}
          color={AppStyles.color.placeholder}
        />
      ) : iconName === 'calendar' ? (
        <MaterialCommunityIcons
          name={iconName}
          size={25}
          color={AppStyles.color.placeholder}
        />
      ) : iconName === 'pill' ? (
        <MaterialCommunityIcons
          name={iconName}
          size={25}
          color={AppStyles.color.placeholder}
        />
      ) : iconName === 'wallet-outline' ? (
        <MaterialCommunityIcons
          name={iconName}
          size={25}
          color={AppStyles.color.placeholder}
        />
      ) : iconName === 'history' ? (
        <MaterialCommunityIcons
          name={iconName}
          size={25}
          color={AppStyles.color.placeholder}
        />
      ) : iconName === 'DiagnoseSvg' ? (
        <DiagnoseSvg />
      ) : null;
    };

    return route?.params?.data?.isEditable ? (
      <TouchableOpacity
        disabled={disable}
        onPress={onPress}
        style={[styless.addCards, mFlag ? {marginBottom: 0} : null]}>
        <View style={[{width: '10%'}]}>
          <Check />
        </View>
        <View
          style={{
            width: '82%',
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <Text
            style={[
              styles.H1,
              {
                fontSize: AppStyles.fontSize.normal,
                paddingLeft: moderateScale(4),
              },
            ]}>
            {title === 'Additional Charges' && description
              ? 'Add. Charges'
              : title}
          </Text>

          <Text
            style={[
              styles.errorText,
              {
                alignSelf: 'center',
                color: AppStyles.color.placeholder,
                justifyContent: 'center',
                textAlign: 'center',
                paddingRight: moderateScale(15),
              },
            ]}>
            {description ? `${description}` : null} {value}
          </Text>
        </View>
        {!hideRightBtn && (
          <View
            style={{
              alignSelf: 'center',
              flexDirection: 'row',
              width: '8%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {value ? (
              <TouchableOpacity onPress={deleteFunc}>
                <MaterialCommunityIcons
                  name={'trash-can-outline'}
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={onPress}>
                <Octicons
                  name={'plus'}
                  size={moderateScale(24)}
                  color={AppStyles.color.bluePrimary}
                />
              </TouchableOpacity>
            )}
          </View>
        )}
      </TouchableOpacity>
    ) : null;
  };

  const FeeCharged = ({list}) => {
    return (
      <View
        style={[styless.addCards, {flexDirection: 'column', marginBottom: 0}]}>
        <View style={{flexDirection: 'row'}}>
          <View style={[{width: '10%'}]}>
            <Fontawesome5
              name={'stethoscope'}
              color={AppStyles.color.placeholder}
              size={moderateScale(20)}
            />
          </View>
          <View
            style={{
              width: '82%',
              flexWrap: 'wrap',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={[
                styles.H1,
                {
                  fontSize: AppStyles.fontSize.normal,
                  paddingLeft: moderateScale(4),
                },
              ]}>
              Service(s)
            </Text>
          </View>

          <View
            style={{
              alignSelf: 'center',
              flexDirection: 'row',
              width: '8%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <TouchableOpacity
              onPress={() => {
                const groupedServices = groupAndCountServices(
                  route?.params?.data?.patientOPDDetail,
                );

                navigation.navigate('AddFee', {
                  func: setFeeTypes,
                  feeTypes: feeTypes,
                  original: groupedServices,
                  from: 'EditPatient',
                });
              }}>
              <Octicons
                name={'plus'}
                size={moderateScale(24)}
                color={AppStyles.color.bluePrimary}
              />
            </TouchableOpacity>
          </View>
        </View>

        <AddFees billItemsList={list} />
      </View>
    );
  };

  return (
    <Layout style={{flex: 1}}>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{paddingBottom: moderateScale(30)}}>
        <View
          style={{
            paddingHorizontal: moderateScale(20),
            marginTop: moderateScale(20),
            marginBottom: -moderateScale(10),
          }}>
          <PatientCard data={route?.params?.data} showMore={true} />
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            marginLeft: moderateScale(20),
            marginTop: moderateScale(20),
          }}>
          {route?.params?.data?.invoiceUrl ? (
            <CustomButton
              borderColor={AppStyles.color.greyoutline}
              onPress={() => {
                let msg = `View your Invoice at ${route?.params?.data?.invoiceUrl}`;
                sendSMS(route?.params?.data?.cellNumber, msg, 'whatsapp');
              }}
              Width={
                route?.params?.data?.prescriptionUrl
                  ? windowWidth * 0.45
                  : windowWidth * 0.9
              }
              align={'center'}
              color={AppStyles.color.white}
              title={'Share Invoice'}
              style={{borderRadius: moderateScale(8)}}
              fontSize={AppStyles.fontSize.normal}
            />
          ) : null}

          {route?.params?.data?.prescriptionUrl ? (
            <CustomButton
              borderColor={AppStyles.color.greyoutline}
              onPress={() => {
                let msg = `View your Prescription at ${route?.params?.data?.prescriptionUrl}`;
                sendSMS(route?.params?.data?.cellNumber, msg, 'whatsapp');
              }}
              Width={
                route?.params?.data?.invoiceUrl
                  ? windowWidth * 0.45
                  : windowWidth * 0.9
              }
              align={'center'}
              color={AppStyles.color.white}
              style={{borderRadius: moderateScale(8)}}
              title={'Share Prescription'}
              fontSize={AppStyles.fontSize.normal}
            />
          ) : null}
        </View>

        <AddCards
          title={'Previous History'}
          mFlag={true}
          onPress={() => {
            navigation.navigate('PreviousHistory', {
              singlePatient: route?.params?.data,
              mobileNumber: route?.params?.data?.cellNumber,
              patientId: route?.params?.data?.patientId,
              patientsLength: 1,
              patientsData: route?.params?.data,
              patientName: route?.params?.data.patientName,
            });
          }}
          iconName={'history'}
        />
        <AddCards
          title={'Diagnosis'}
          mFlag={true}
          onPress={() =>
            navigation.navigate('diagnosis', {data: route?.params?.data})
          }
          iconName={'DiagnoseSvg'}
        />
        <AddCards
          onPress={() => {
            navigation.navigate('Prescription', {data: route?.params?.data});
          }}
          value={
            prevInfo?.patientOPDLabTest?.length > 0 ||
            prevInfo?.patientOPDMedicine?.length > 0 ||
            prevInfo?.patientOPDRadiologyTest?.length > 0
              ? true
              : false
          }
          iconName={'pill'}
          title={'Prescribe'}
          mFlag={true}
        />

        <FeeCharged list={feeTypes} />

        <AddCards
          onPress={() => {
            setAddcharge(
              editRequest?.form?.values?.additionalCharges?.toLocaleString(),
            );
            setType('AdditionalCharges');
            refRBSheet.current.open();
          }}
          description={
            !editRequest.form.errors.additionalCharges &&
            editRequest?.form?.values?.additionalCharges
              ? 'Rs.'
              : ''
          }
          value={
            !editRequest?.form?.errors?.additionalCharges &&
            editRequest?.form?.values?.additionalCharges
              ? Number(
                  editRequest?.form?.values?.additionalCharges.replace(
                    /[^0-9]/g,
                    '',
                  ),
                ).toLocaleString()
              : ''
          }
          iconName={'payments'}
          title={'Additional Charges'}
          mFlag={true}
          deleteFunc={() => {
            if (editRequest?.form?.values?.waiveAmount && addIntoWaive) {
              let percent =
                (Number(
                  editRequest?.form?.values?.additionalCharges.replace(
                    /[^0-9]/g,
                    '',
                  ),
                ) *
                  Number(selectedPercent)) /
                100;
              let waive =
                Number(
                  editRequest?.form?.values?.waiveAmount.replace(/[^0-9]/g, ''),
                ) - percent;

              editRequest.form.setFieldValue(
                'waiveAmount',
                waive?.toLocaleString(),
              );
            }

            editRequest.form.setFieldValue('additionalCharges', '');
          }}
        />

        {role == 'Doctor' ? (
          <AddCards
            onPress={() => {
              setWaivefeee(
                editRequest?.form?.values?.waiveAmount?.toLocaleString(),
              );
              setType('Waive');
              refRBSheet.current.open();
            }}
            value={
              !editRequest.form.errors.waiveAmount &&
              editRequest?.form?.values?.waiveAmount
                ? editRequest?.form?.values?.waiveAmount
                : ''
            }
            mFlag={true}
            description={
              !editRequest.form.errors.waiveAmount &&
              editRequest?.form?.values?.waiveAmount
                ? 'Rs.'
                : ''
            }
            iconName={'percent'}
            title={'Waive Fee'}
            deleteFunc={() => {
              editRequest.form.setFieldValue('waiveAmount', '');
              setSelectedPercent('');
              setAddIntoWav('');
            }}
          />
        ) : null}
        {role == 'Doctor' ? (
          <AddCards
            onPress={() => {
              setType('Partial');
              setAddpartial(
                editRequest?.form?.values?.collectedAmount?.toLocaleString(),
              );
              refRBSheet.current.open();
            }}
            value={editRequest?.form?.values?.collectedAmount?.toLocaleString()}
            mFlag={true}
            description={
              !editRequest.form.errors.collectedAmount &&
              editRequest.form.values.collectedAmount
                ? 'Rs.'
                : ''
            }
            iconName={'wallet-outline'}
            title={'Partial Pay'}
            deleteFunc={() => {
              editRequest.form.setFieldValue('collectedAmount', '');
            }}
          />
        ) : null}
        {clinicDetails[index]?.isFollowUp &&
        clinicDetails[index]?.isAppointment ? (
          <AddCards
            disable={route?.params?.data?.appointmentStartDateTime !== null}
            onPress={() => {
              dispatch(setAppointmentFlag(false));
              dispatch(setForConditions(true));
              FollowUpBTSheet.current.open();
            }}
            iconName={'calendar'}
            hideRightBtn={
              route?.params?.data?.appointmentStartDateTime !== null
            }
            title={'Follow Up Appointment'}
            mFlag={true}
            value={
              route?.params?.data?.appointmentStartDateTime
                ? moment(route?.params?.data?.appointmentStartDateTime).format(
                    'D MMM YYYY [and] hh:mm A',
                  )
                : followupObject?.appointmentStartDateTime
                ? moment(followupObject?.appointmentStartDateTime).format(
                    'D MMM YYYY [and] hh:mm A',
                  )
                : null
            }
            deleteFunc={() => {
              dispatch(setFollowUpObject(null));
            }}
          />
        ) : null}

        <Total />
        <View
          style={[
            {
              flexDirection: 'row',
              width: wp(85),
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'center',
              marginVertical: AppStyles.globalPads.all - moderateScale(10),
            },
          ]}>
          {route?.params?.data?.isEditable ? (
            <CustomButton
              disabled={disable}
              borderColor={AppStyles.color.greyoutline}
              onPress={() => {
                navigation.goBack();
                setDisable(true);
              }}
              Width={windowWidth * 0.42}
              align={'center'}
              color={AppStyles.color.white}
              title={'Back'}
              fontSize={AppStyles.fontSize.normal}
            />
          ) : null}
          {route?.params?.data?.isEditable ? (
            <CustomButton
              onPress={() => {
                let subtotal = flag
                  ? Number(
                      route?.params?.data?.netAmount +
                        Number(
                          editRequest?.form?.values?.additionalCharges?.replace(
                            /[^0-9]/g,
                            '',
                          ),
                        ) +
                        Number(route?.params?.data?.waivedAmount),
                    )
                  : Number(
                      route?.params?.data?.netAmount +
                        Number(
                          editRequest?.form?.values?.additionalCharges?.replace(
                            /[^0-9]/g,
                            '',
                          ),
                        ),
                    );
                let total =
                  (editRequest.form.values.waiveAmount
                    ? route?.params?.data?.grossAmount
                    : route?.params?.data?.netAmount) +
                  Number(
                    editRequest?.form?.values?.additionalCharges?.replace(
                      /[^0-9]/g,
                      '',
                    ),
                  ) -
                  Number(
                    !editRequest.form.errors.waiveAmount
                      ? editRequest?.form?.values?.waiveAmount?.replace(
                          /[^0-9]/g,
                          '',
                        )
                      : 0,
                  );
                let partialpay = editRequest?.form?.values?.collectedAmount
                  ? Number(
                      editRequest?.form?.values?.collectedAmount?.replace(
                        /[^0-9]/g,
                        '',
                      ),
                    )
                  : 0;
                let waived = !editRequest.form.errors.waiveAmount
                  ? Number(
                      editRequest.form.values.waiveAmount.replace(
                        /[^0-9]/g,
                        '',
                      ),
                    )
                  : 0;
                if (partialpay <= total && waived <= subtotal) {
                  if (!flag) {
                    if (!editRequest?.form?.values?.collectedAmount) {
                      let val =
                        (editRequest.form.values.waiveAmount
                          ? route?.params?.data?.grossAmount
                          : route?.params?.data?.netAmount) +
                        Number(
                          editRequest?.form?.values?.additionalCharges?.replace(
                            /[^0-9]/g,
                            '',
                          ),
                        ) -
                        Number(
                          !editRequest.form.errors.waiveAmount
                            ? editRequest?.form?.values?.waiveAmount?.replace(
                                /[^0-9]/g,
                                '',
                              )
                            : 0,
                        );
                      editRequest?.form?.setFieldValue(
                        'collectedAmount',
                        val?.toLocaleString(),
                      );
                    }
                    editRequest.form.handleSubmit();
                    addMoreServices();
                  } else {
                    const groupedServices = groupAndCountServices(
                      route?.params?.data?.patientOPDDetail,
                    );
                    let feechanged = hasChanges(groupedServices, feeTypes);
                    if (
                      !feechanged &&
                      !editRequest?.form?.values?.additionalCharges &&
                      !followupObject &&
                      !editRequest?.form?.values?.waiveAmount &&
                      !editRequest?.form?.values?.collectedAmount&&
                      prevInfo?.patientOPDLabTest?.length === 0 &&
                      prevInfo?.patientOPDMedicine?.length === 0 &&
                      prevInfo?.patientOPDRadiologyTest?.length === 0
                    ) {
                      Alert.alert('You have not edited anything');
                    } else {
                      setType('update');
                      refRBSheet.current.open();
                    }
                  }
                }
              }}
              MarginL={AppStyles.globalPads.all}
              Width={windowWidth * 0.42}
              align={'center'}
              title={flag ? 'Update' : 'Next Patient'}
              fontSize={AppStyles.fontSize.normal}
            />
          ) : null}
          {!route?.params?.data?.isEditable ? (
            <Text style={[styles.t1, {textAlign: 'center'}]}>
              This record has been updated once and is no longer editable.
            </Text>
          ) : null}
        </View>
      </ScrollView>

      <RBSheeet
        refRBSheet={refRBSheet}
        onClose={() => {
          // setSelectedPercent(0);
        }}
        height={
          type === 'update'
            ? moderateScale(260)
            : type === 'Waive'
            ? moderateScale(450)
            : moderateScale(300)
        }>
        <View>
          {type == 'Waive'
            ? WaiveFee(
                () => {
                  // editRequest.form.setFieldValue('waiveAmount', '');
                  setWaivefeee('');
                  refRBSheet.current.close();
                },
                () => {
                  calculateWaive();
                },
              )
            : type === 'Partial'
            ? PartialPay(
                () => {
                  // editRequest.form.setFieldValue('collectedAmount', '');
                  refRBSheet.current.close();
                  setAddpartial('');
                },
                () => {
                  if (!editRequest.form.errors.collectedAmount && addpartial)
                    editRequest.form.setFieldValue(
                      'collectedAmount',
                      addpartial,
                    );
                  refRBSheet.current?.close();
                },
              )
            : type === 'AdditionalCharges'
            ? AdditionalCharges(
                () => {
                  // editRequest.form.setFieldValue('additionalCharges', '');
                  refRBSheet.current.close();
                  setAddcharge('');
                },
                () => {
                  if (
                    !editRequest.form.errors.additionalCharges &&
                    addcharge
                    // editRequest?.form?.values?.additionalCharges
                  ) {
                    if (addcharge) {
                      if (addIntoWaive) {
                        let percent =
                          (Number(addcharge?.replace(/[^0-9]/g, '')) *
                            Number(selectedPercent)) /
                          100;
                        let newwaive =
                          Number(
                            editRequest?.form?.values?.waiveAmount.replace(
                              /[^0-9]/g,
                              '',
                            ),
                          ) + percent;
                        editRequest.form.setFieldValue(
                          'waiveAmount',
                          newwaive?.toLocaleString(),
                        );
                      }
                    }
                    editRequest.form.setFieldValue(
                      'additionalCharges',
                      addcharge,
                    );
                    refRBSheet.current.close();
                  }
                },
              )
            : type === 'update'
            ? UpdateRBComp(
                () => {
                  refRBSheet.current.close();
                },
                () => {
                  editCheckPatient();

                  addMoreServices();
                  refRBSheet.current.close();
                },
              )
            : FollowUp(
                () => {
                  refRBSheet.current.close();
                },
                () => {
                  if (dateVal) {
                    editRequest?.form?.setFieldValue(
                      'followUpAppointment',
                      dateInput,
                    );
                    refRBSheet.current.close();
                  }
                },
              )}
        </View>
      </RBSheeet>

      <RBSheeet refRBSheet={FollowUpBTSheet} height={moderateScale(550)}>
        <Followup
          bill={
            route?.params?.data?.BillItemsList
              ? JSON.parse(route?.params?.data?.BillItemsList)
              : null
          }
        />
      </RBSheeet>
      <RBSheeet
        height={
          prevInfo?.patientOPDVitals?.length
            ? moderateScale(550)
            : moderateScale(400)
        }
        refRBSheet={refPrev}>
        <PreviousHistory />
      </RBSheeet>
    </Layout>
  );
};

export default CurrentCard;

const styless = StyleSheet.create({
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
    padding: moderateScale(15),
  },
  input: {
    width: '90%',
    marginVertical: hp(2),
  },
  dateInput: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: moderateScale(5),
    paddingVertical: moderateScale(12),
    backgroundColor: AppStyles.color.inputbg,
    paddingHorizontal: AppStyles.globalPads.all,
  },
  container: {
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '92%',
  },
  optionBox: {
    flex: 1,
    paddingVertical: moderateScale(15),
    marginHorizontal: 4,
    backgroundColor: AppStyles.color.white,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
  },
  selectedBox: {
    backgroundColor: AppStyles.color.bluePrimary3, // Light blue shade for selection
    borderColor: AppStyles.color.bluePrimary, // Primary blue border for selection
  },
  optionText: {
    color: AppStyles.color.textColor, // Neutral gray color
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.normal,
  },
});
