import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import {useApi} from '../../../api';
import {AppStyles} from '../../../AppStyles';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import CustomText from '../../../components/CustomText/CustomText';
import FormInput from '../../../components/form';
import IconButton from '../../../components/IconButton/IconButton';
import usePaymentHistory from '../../../hooks/usePaymentHistory';
import Icon from '../../Hannan/Component/Icon';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {formatMobileNumber} from '../../../utils/numFormatter';

const PatientsHistory = ({route, navigation}) => {
  const {clinicDetails} = useSelector(state => state.auth);

  const api = useApi();
  const isFocused = useIsFocused();
  const {
    singlePatient,
    mobileNumber,
    patientId,
    patientsLength,
    patientsData,
    patientName,
  } = route.params;

  const patientsHistory = usePaymentHistory({
    cellNumber: mobileNumber,
    patientId: patientId,
  });

  useEffect(() => {
    if (isFocused) {
      patientsHistory?.fetch();
    }
  }, [isFocused, route?.params?.flag]);

  const pay = async () => {
    console.log(state);
    await api
      ?.addPayments({
        patientId: patientId,
        collectedAmount: state.replace(/,/g, ''),
      })
      .then(res => {
        refRBSheetPay.current.close();
        patientsHistory.fetch();
        setState('');
      })
      .catch(err => {
        console.log(err.response, 'err response');
      });
  };
  const refRBSheetPay = useRef();
  const [state, setState] = useState(null);
  const [active, setActive] = useState(1);
  const [showHistory, setshowHistory] = useState(true);
  const [showAppointment, setshowAppointment] = useState(true);

  const medicalInformation = [
    {
      id: 1,
      name: 'Drug Allergies',
      image: require('../../../assets/images/pill_off.png'),
      blueimage: require('../../../assets/images/bluepill_off.png'),
      details: [
        {
          id: 1,
          name: 'Pencilin and related antibiotics',
        },
        {
          id: 2,
          name: 'Sulfa Drugs',
        },
      ],
    },

    {
      id: 2,
      name: 'Long-Term Conditions',
      image: require('../../../assets/images/acute.png'),
      blueimage: require('../../../assets/images/blueacute.png'),

      details: [
        {
          id: 1,
          name: 'Sugar',
        },
        {
          id: 2,
          name: 'Diabetes',
        },
      ],
    },

    {
      id: 3,
      name: 'Previous Procedure',
      image: require('../../../assets/images/stethoscope.png'),
      blueimage: require('../../../assets/images/bluestethoscope.png'),

      details: [
        {
          id: 1,
          name: 'None',
        },
      ],
    },

    {
      id: 4,
      name: 'Disability',
      image: require('../../../assets/images/blind.png'),
      blueimage: require('../../../assets/images/blueblind.png'),

      details: [
        {
          id: 1,
          name: 'Deaf',
        },
        {
          id: 2,
          name: 'Blind',
        },
      ],
    },
    {
      id: 5,
      name: 'Previous Medication',
      image: require('../../../assets/images/prescriptions.png'),
      blueimage: require('../../../assets/images/blueprescriptions.png'),

      details: [
        {
          id: 1,
          name: 'Pencilin and related antibiotics',
        },
        {
          id: 2,
          name: 'Sulfa Drugs',
        },
      ],
    },

    {
      id: 6,
      name: 'Symptoms',
      image: require('../../../assets/images/conditions.png'),
      blueimage: require('../../../assets/images/blueconditions.png'),

      details: [
        {
          id: 1,
          name: 'Headache',
        },
        {
          id: 2,
          name: 'Vomitting',
        },
      ],
    },
  ];

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      patientsHistory?.fetch();
    });

    return unsubscribe;
  }, [navigation]);

  const handlePhoneCall = () => {
    // Replace with the phone number you want to dial

    const phoneNumber = `0${
      patientsHistory?.payments
        ? patientsHistory?.payments[0]?.cellNumber
        : null
    }`;

    Linking.openURL(`tel:${phoneNumber}`);
  };

  const toggle = id => {
    setActive(id);
  };

  const historyToggle = () => {
    setshowHistory(!showHistory);
  };

  const appointmentToggle = () => {
    setshowAppointment(!showAppointment);
  };
  let emr = patientsHistory?.payments?.length
    ? patientsHistory?.payments[0]?.emrNo?.split('/')
    : '';
  console.log(patientsHistory?.payments, 'patientsHistory?.payments');
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        padding: AppStyles.globalPads.all,
      }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.mainView}>
          {patientsHistory?.payments ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
              }}>
              <Text style={[styles.name, {width: '48%'}]}>{patientName}</Text>

              <View style={{width: '48%'}}>
                {patientsHistory?.payments[0]?.emrNo ? (
                  <Text style={styles.gmr}>
                     {emr[0]}/{emr[2]}
                  </Text>
                ) : null}

                <Text style={[styles.gmr, {marginBottom: moderateScale(10)}]}>
                  {patientsHistory?.payments[0]?.age}{patientsHistory?.payments[0]?.age?',':''}{' '}
                  {patientsHistory?.payments[0]?.gender}
                </Text>
              </View>
            </View>
          ) : null}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            {patientsHistory?.payments ? (
              <Text style={[styles.number]}>
                {formatMobileNumber(patientsHistory?.payments[0].cellNumber)}
                {/* 0
                {patientsHistory?.payments[0].cellNumber?.substring(0, 3) +
                  ' ' +
                  patientsHistory?.payments[0].cellNumber?.substring(3, 7) +
                  ' ' +
                  patientsHistory?.payments[0].cellNumber?.substring(7)} */}
              </Text>
            ) : null}

            <IconButton
              title={'Call'}
              iconStyle={{paddingTop: 3}}
              iconName={'phone-outline'}
              IconType={'MaterialCommunityIcons'}
              onPress={handlePhoneCall}
            />
          </View>

          <View
            style={{
              borderWidth: 0.5,
              borderColor: AppStyles.color.greyoutline,
              marginVertical: verticalScale(10),
            }}></View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text style={styles.paid}>Lifetime Total</Text>
            <Text style={styles.paid}>Total Paid</Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginVertical: moderateScale(5),
            }}>
            {patientsHistory?.payments ? (
              <Text
                style={[
                  styles.amountText,
                  {
                    fontFamily: AppStyles.fontTypes.semiBold,
                  },
                ]}>
                Rs.{' '}
                {patientsHistory?.payments[0]?.totalNetAmount.toLocaleString()}
              </Text>
            ) : null}
            {patientsHistory?.payments ? (
              <Text
                style={[
                  styles.amountText,
                  {fontFamily: AppStyles.fontTypes.semiBold},
                ]}>
                Rs.{' '}
                {patientsHistory?.payments[0].totalCollectedAmount.toLocaleString()}
              </Text>
            ) : null}
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <View>
              <Text style={styles.paid}>Balance Amount</Text>

              {patientsHistory.payments ? (
                <Text
                  style={[
                    styles.amountText,
                    {
                      fontFamily: AppStyles.fontTypes.semiBold,
                      marginVertical: moderateScale(2),
                    },
                  ]}>
                  Rs.{' '}
                  {patientsHistory?.payments[0]?.balanceAmount?.toLocaleString()}
                </Text>
              ) : null}
            </View>

            {patientsHistory?.payments &&
            patientsHistory?.payments[0]?.balanceAmount === 0 ? null : (
              <View>
                <IconButton
                  iconStyle={{paddingTop: 3}}
                  title={'Pay'}
                  iconName={'wallet-outline'}
                  IconType={'MaterialCommunityIcons'}
                  onPress={() => refRBSheetPay.current.open()}
                  // onPress={handlePhoneCall}
                />
              </View>
            )}
          </View>
        </View>

        {/* <View style={styles.upperView}>
          <View style={styles.uppersubView}>
            <Text style={styles.medicalText}>Medical Information</Text>

            <TouchableOpacity onPress={medInfo}>
              {show ? (
                <Feather
                  name={'chevron-right'}
                  size={moderateScale(20)}
                  color={'#6B6F80'}
                />
              ) : (
                <Feather
                  name={'chevron-down'}
                  size={moderateScale(20)}
                  color={'#6B6F80'}
                />
              )}
            </TouchableOpacity>
          </View>

          {show ? (
            <View>
              {medicalInformation?.map(item => (
                <View
                  key={item.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: verticalScale(10),
                    }}>
                    <Image
                      source={item?.image}
                      style={{
                        height: verticalScale(19),
                        width: scale(19),
                        resizeMode: 'contain',
                      }}
                    />
                    <Text style={styles.testName}>{item?.name}</Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => {
                      setSelectedMedicalInfo(item);
                      refRBSheetMedicalInfo.current.open();
                      console.log(item.name);
                    }}>
                    <Text style={styles.viewText}>View</Text>
                  </TouchableOpacity>

                  <RBSheet
                    ref={refRBSheetMedicalInfo}
                    closeOnDragDown={true}
                    closeOnPressMask={true}
                    customStyles={{
                      wrapper: {},
                      container: {
                        height: '35%',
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
                    <View style={{ paddingHorizontal: AppStyles.globalPads.all }}>
                      <View style={{ alignSelf: 'center' }}>
                        <View
                          style={{
                            backgroundColor: AppStyles.color.bluePrimary3,
                            alignSelf: 'flex-start',
                            padding: moderateScale(10),
                            borderRadius: moderateScale(100),
                          }}>
                          <Image
                            source={selectedMedicalInfo?.blueimage}
                            style={{
                              height: verticalScale(19),
                              width: scale(19),
                              resizeMode: 'contain',
                            }}
                          />
                        </View>
                      </View>
                      <Text style={styles.bText}>
                        {selectedMedicalInfo?.name}
                      </Text>

                      <View style={{ marginVertical: verticalScale(15) }}>
                        {selectedMedicalInfo?.details?.map(e => (
                          <View
                            key={e.id}
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                            }}>
                            <Entypo
                              name={'dot-single'}
                              size={moderateScale(14)}
                            />
                            <Text
                              style={{
                                color: AppStyles.color.placeholder,
                                fontFamily: AppStyles.fontTypes.regular,
                                fontSize: AppStyles.fontSize.normalSmall,
                                paddingLeft: scale(3),
                              }}>
                              {e?.name}
                            </Text>
                          </View>
                        ))}
                      </View>

                      <CustomButton
                        align={'center'}
                        title={'Okay'}
                        onPress={() => refRBSheetMedicalInfo.current.close()}
                      />
                    </View>
                  </RBSheet>
                </View>
              ))}
            </View>
          ) : null}
        </View> */}

        {patientsHistory?.payments &&
          patientsHistory?.payments[0]?.upcomingAppointment.length > 0 && (
            <View
              style={{
                borderWidth: 1,
                borderColor: AppStyles.color.greyoutline,
                borderRadius: moderateScale(8),
                padding: moderateScale(10),
                marginBottom: verticalScale(10),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.medicalText}>Upcoming Appointment</Text>

                <TouchableOpacity onPress={appointmentToggle}>
                  <Feather
                    name={showAppointment ? 'chevron-right' : 'chevron-down'}
                    size={moderateScale(20)}
                    color={'#6B6F80'}
                  />
                </TouchableOpacity>
              </View>

              {showAppointment &&
                patientsHistory?.payments &&
                patientsHistory?.payments[0]?.upcomingAppointment?.map(
                  (item, i, arr) => (
                    <TouchableOpacity
                      key={i}
                      style={{
                        paddingVertical: verticalScale(10),

                        borderBottomWidth: i === arr.length - 1 ? 0 : 1,

                        borderColor: AppStyles.color.greyoutline,
                      }}
                      onPress={() =>
                        navigation.navigate('UpcomingAppointment', {
                          upcomingAppointmentData: item,
                          mobileNumber: mobileNumber,
                          patientId: patientId,
                          patientHistory: patientsHistory.payments,
                          patientsLength: patientsLength,
                          patientsData: patientsData,
                        })
                      }>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                        <CustomText title={`Visit ${item?.visitNumber}`} />
                        <Feather
                          name={'arrow-right'}
                          size={moderateScale(20)}
                          color={AppStyles.color.bluePrimary}
                        />
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                        <CustomText
                          title={moment(item.appointmentStartDateTime).format(
                            'MMM DD YYYY',
                          )}
                          regularStyle={'true'}
                        />
                        <CustomText
                          title={moment(item.appointmentStartDateTime).format(
                            'hh:mm a',
                          )}
                          regularStyle={'true'}
                        />
                      </View>
                    </TouchableOpacity>
                  ),
                )}
            </View>
          )}

        {patientsHistory?.payments &&
        patientsHistory?.payments[0].individualNetAmount.length > 0 ? (
          <View
            style={{
              borderWidth: 1,
              borderColor: AppStyles.color.greyoutline,
              borderRadius: moderateScale(8),
            }}>
            <TouchableOpacity
              onPress={historyToggle}
              style={{
                padding: moderateScale(10),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.visit}>History</Text>
              <TouchableOpacity onPress={historyToggle}>
                <Feather
                  name={showHistory ? 'chevron-right' : 'chevron-down'}
                  size={moderateScale(20)}
                />
              </TouchableOpacity>
            </TouchableOpacity>

            {showHistory ? (
              <View>
                <View
                  style={[
                    styles.apView,
                    {
                      borderBottomWidth: 1,
                      borderColor: AppStyles.color.greyoutline,
                      paddingBottom: verticalScale(5),
                    },
                  ]}>
                  <TouchableOpacity onPress={() => toggle(1)}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            active === 1
                              ? AppStyles.color.bluePrimary
                              : AppStyles.color.placeholder,
                        },
                      ]}>
                      Visits
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => toggle(2)}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            active === 2
                              ? AppStyles.color.bluePrimary
                              : AppStyles.color.placeholder,
                        },
                      ]}>
                      Payment
                    </Text>
                  </TouchableOpacity>
                </View>

                {active === 1 ? (
                  <View style={{paddingHorizontal: scale(10)}}>
                    {patientsHistory?.payments?.map((item, i) => (
                      <View key={i}>
                        {item.individualNetAmount
                          .slice()
                          .reverse()
                          .map((visit, v) => (
                            <TouchableOpacity
                              onPress={() =>
                                navigation.navigate('PatientVisitHistory', {
                                  visit: visit,
                                  patientHistory: patientsHistory.payments,
                                  patientId: patientId,
                                })
                              }
                              key={v}
                              style={{
                                borderBottomWidth:
                                  i !== patientsHistory.payments.length - 1 ||
                                  v !== item.individualNetAmount.length - 1
                                    ? 1
                                    : 0,
                                borderColor: AppStyles.color.greyoutline,
                                paddingBottom: verticalScale(10),
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                }}>
                                <Text
                                  style={[
                                    styles.visit,
                                    {
                                      marginBottom:
                                        Platform.OS === 'ios'
                                          ? moderateScale(10)
                                          : 0,
                                    },
                                  ]}>
                                  Visit # {visit.visitNumber}
                                </Text>
                                <Feather
                                  name={'arrow-right'}
                                  size={moderateScale(20)}
                                  color={AppStyles.color.bluePrimary}
                                />
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                }}>
                                {visit.daysAgo > 1 &&
                                Math.floor(visit.daysAgo / 7) === 0 ? (
                                  <Text style={styles.week}>
                                    {Math.floor(visit.daysAgo)}{' '}
                                    {visit.daysAgo === 1
                                      ? 'Day ago'
                                      : 'Days ago'}
                                  </Text>
                                ) : (
                                  <Text style={styles.week}>
                                    {Math.floor(visit.daysAgo / 7)}{' '}
                                    {Math.floor(visit.daysAgo / 7) === 1
                                      ? 'Week ago'
                                      : 'Weeks ago'}
                                  </Text>
                                )}
                                {/* {visit.daysAgo > 1 ? (
                                  <Text style={styles.week}>
                                    {Math.floor(visit.daysAgo / 7)} Weeks ago
                                  </Text>
                                ) : (
                                  <Text style={styles.week}>
                                    {Math.floor(visit.daysAgo / 7)} Week ago
                                  </Text>
                                )} */}
                              </View>
                            </TouchableOpacity>
                          ))}
                      </View>
                    ))}
                  </View>
                ) : (
                  <View
                    style={{
                      paddingHorizontal: moderateScale(10),
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingBottom: verticalScale(5),
                      }}>
                      <Text style={styles.grandText}>Balance Amount</Text>

                      {patientsHistory.payments ? (
                        <Text style={[styles.grandText]}>
                          Rs.{' '}
                          {patientsHistory.payments[0]?.balanceAmount?.toLocaleString()}
                        </Text>
                      ) : null}
                    </View>

                    <View>
                      {patientsHistory?.payments?.map((item, i) => (
                        <View
                          style={{
                            paddingBottom: verticalScale(10),
                          }}
                          key={i}>
                          {item.paymentHistory
                            .slice()
                            .reverse()
                            .map((visit, v) => (
                              <TouchableOpacity
                                onPress={() => {
                                  if (visit.visitNumber > 0) {
                                    navigation.navigate('PatientVisitHistory', {
                                      visit: visit,
                                      patientHistory: patientsHistory.payments,
                                      patientId: patientId,
                                    });
                                  }
                                }}
                                key={v}
                                style={{
                                  paddingVertical: verticalScale(10),
                                  borderBottomWidth:
                                    i !== patientsHistory.payments.length - 1 ||
                                    v !== item.paymentHistory.length - 1
                                      ? 1
                                      : 0,
                                  borderColor: AppStyles.color.greyoutline,
                                }}>
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                  }}>
                                  {visit.paymentType === 'Against Bill' ? (
                                    <Text
                                      style={[
                                        styles.visit,
                                        {
                                          fontSize: AppStyles.fontSize.normal,
                                          paddingVertical: verticalScale(3),
                                        },
                                      ]}>
                                      Visit # {visit.visitNumber}
                                    </Text>
                                  ) : (
                                    <Text
                                      style={[
                                        styles.visit,
                                        {
                                          fontSize: AppStyles.fontSize.normal,
                                          paddingVertical: verticalScale(3),
                                        },
                                      ]}>
                                      Payment Recieved
                                    </Text>
                                  )}

                                  {visit.balanceAmount === 0 &&
                                  visit.paymentType === 'Against Bill' ? (
                                    <View
                                      style={[
                                        styles.paidStyle,
                                        {
                                          backgroundColor: '#E6FFF3',
                                          borderColor:
                                            AppStyles.color.greenPaidBorder,
                                        },
                                      ]}>
                                      <Text
                                        style={[
                                          styles.partial,
                                          {color: AppStyles.color.greenPaid},
                                        ]}>
                                        Full Paid
                                      </Text>
                                    </View>
                                  ) : visit.paymentType === 'Against Bill' ? (
                                    <View style={styles.paidStyle}>
                                      <Text style={styles.partial}>
                                        Partial Paid
                                      </Text>
                                    </View>
                                  ) : // <View style={styles.invoice}>
                                  //   <MaterialIcons
                                  //     name={'picture-as-pdf'}
                                  //     color={AppStyles.color.bluePrimary}
                                  //     size={moderateScale(14)}
                                  //     style={{
                                  //       paddingTop: verticalScale(2),
                                  //       paddingRight: scale(5),
                                  //     }}
                                  //   />
                                  //   <Text
                                  //     style={[
                                  //       styles.partial,
                                  //       {paddingBottom: verticalScale(1)},
                                  //     ]}>
                                  //     Invoice
                                  //   </Text>
                                  // </View>
                                  null}
                                </View>

                                <View
                                  style={[
                                    styles.amount,
                                    {
                                      marginTop: moderateScale(5),
                                    },
                                  ]}>
                                  <Text style={[styles.amountText]}>
                                    {moment(visit.paymentDate).format(
                                      'MMM DD YYYY',
                                    )}
                                  </Text>

                                  {/* {visit.daysAgo > 1 ? */}

                                  {visit.daysAgo === 0 ? (
                                    <Text style={[styles.amountText]}>
                                      Today
                                    </Text>
                                  ) : (
                                    <Text style={[styles.amountText]}>
                                      {visit.daysAgo}{' '}
                                      {visit.daysAgo > 1
                                        ? 'Days ago'
                                        : 'Day ago'}
                                    </Text>
                                  )}
                                </View>

                                <View
                                  style={[
                                    styles.amount,
                                    {
                                      marginVertical: moderateScale(5),
                                    },
                                  ]}>
                                  <Text
                                    style={[
                                      styles.amountText,
                                      {
                                        color: AppStyles.color.textColor,
                                        fontFamily:
                                          AppStyles.fontTypes.semiBold,
                                      },
                                    ]}>
                                    Sub Total
                                  </Text>
                                  <Text
                                    style={[
                                      styles.amountText,
                                      {
                                        fontFamily:
                                          AppStyles.fontTypes.semiBold,
                                      },
                                    ]}>
                                    Rs. {visit.netAmount.toLocaleString()}
                                  </Text>
                                </View>

                                <View
                                  style={[
                                    styles.amount,
                                    {
                                      marginBottom: moderateScale(5),
                                    },
                                  ]}>
                                  <Text
                                    style={[
                                      styles.amountText,
                                      {
                                        color: AppStyles.color.textColor,
                                        fontFamily:
                                          AppStyles.fontTypes.semiBold,
                                      },
                                    ]}>
                                    Payment Collected
                                  </Text>
                                  <Text
                                    style={[
                                      styles.amountText,
                                      {
                                        fontFamily:
                                          AppStyles.fontTypes.semiBold,
                                      },
                                    ]}>
                                    Rs. {visit.collectedAmount.toLocaleString()}
                                  </Text>
                                </View>

                                {visit.balanceAmount === 0 ? null : (
                                  <View style={styles.amount}>
                                    <Text
                                      style={[
                                        styles.amountText,
                                        {
                                          color: AppStyles.color.textColor,
                                          fontFamily:
                                            AppStyles.fontTypes.semiBold,
                                        },
                                      ]}>
                                      Balance Amount
                                    </Text>

                                    <Text
                                      style={[
                                        styles.amountText,
                                        {
                                          fontFamily:
                                            AppStyles.fontTypes.semiBold,
                                        },
                                      ]}>
                                      Rs. {visit.balanceAmount.toLocaleString()}
                                    </Text>
                                  </View>
                                )}
                              </TouchableOpacity>
                            ))}
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            ) : null}
          </View>
        ) : null}
        {patientsHistory?.payments?.length &&
        patientsHistory?.payments[0]?.individualNetAmount?.length === 0 &&
        clinicDetails[0]?.isAppointment ? (
          <IconButton
            iconName={'calendar-outline'}
            IconType={'MaterialCommunityIcons'}
            title={'Schedule an Appointment'}
            color={'white'}
            textStyle={{color: 'white', paddingLeft: scale(10)}}
            style={styles.scheduleBtn}
            onPress={() => {
              console.log(patientsHistory?.payments[0], 's');
              navigation.navigate('addAppointments', {
                data: {
                  patientId: patientId,
                  age: patientsHistory?.payments[0]?.age,
                  dateOfBirth: patientsHistory?.payments[0]?.dateOfBirth,
                  genderr: patientsHistory?.payments[0]?.gender,
                  contact: patientsHistory?.payments[0]?.cellNumber,
                  name: patientsHistory?.payments[0]?.patientName,
                },
                from: 'patientHistory',
              });
            }}
          />
        ) : null}
        <RBSheeet
          onClose={() => {
            setState('');
          }}
          refRBSheet={refRBSheetPay}
          height={moderateScale(400)}>
          <View style={{flex: 1}}>
            <Icon
              iconViewStyle={{alignSelf: 'center'}}
              iconName={'wallet-outline'}
              IconType={'MaterialCommunityIcons'}
            />
            <CustomText
              title={'Collect Payment'}
              style={{
                textAlign: 'center',
                fontFamily: AppStyles.fontTypes.bold,
                fontSize: AppStyles.fontSize.HSmall,
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: scale(20),
              }}>
              <CustomText
                title={`The Pending amount to be collected is:`}
                bap={`Rs. ${
                  patientsHistory?.payments &&
                  patientsHistory?.payments[0]?.balanceAmount?.toLocaleString()
                }`}
                nl={true}
                regularStyle={'true'}
              />
            </View>

            <FormInput
              keyboardType={'numeric'}
              label={'Payment Collected'}
              leftText={'Rs.'}
              onChangeText={text => {
                if (patientsHistory?.payments[0]?.balanceAmount >= Number(text?.replace(/[^0-9]/g, ''))) {
                  let value = text.replace(/\D/g, '');
  
                  value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  
                  setState(value);
                }
              }}
              labelValue={state}
            />

            {patientsHistory.payments ? (
              <Text style={styles.liveFee}>
                Remaining Balance Amount:{' '}
                <Text style={{fontFamily: AppStyles.fontTypes.semiBold}}>
                  Rs.{' '}
                </Text>
                {(
                  patientsHistory?.payments[0]?.balanceAmount -
                  Number(state?.replace(/[^0-9]/g, ''))
                )?.toLocaleString()}
              </Text>
            ) : null}

            <View style={{marginVertical: verticalScale(20)}}>
              <CustomButton align={'center'} title={'Confirm'} onPress={pay} />
            </View>
          </View>
        </RBSheeet>
      </ScrollView>
    </View>
  );
};

export default PatientsHistory;

const styles = StyleSheet.create({
  mainView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    marginVertical: verticalScale(7),
    borderRadius: moderateScale(5),
  },

  name: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
    width: '50%',
  },
  scheduleBtn: {
    justifyContent: 'center',
    marginTop: verticalScale(10),
    width: '100%',
    paddingHorizontal: scale(0),
    backgroundColor: AppStyles.color.bluePrimary,
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(8),
    marginBottom: verticalScale(10),
  },
  gmr: {
    color: AppStyles.color.disableText,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    textAlign: 'right',
  },
  upcoming: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    width: '50%',
  },

  firstView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // paddingVertical: verticalScale(5)
  },

  secondView: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  pese: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    paddingLeft: scale(5),
  },
  number: {
    fontFamily: AppStyles.fontTypes.semiBold,
    color: AppStyles.color.disableText,
    fontSize: AppStyles.fontSize.normal,
  },
  date: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  upperView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    marginVertical: verticalScale(10),
    // backgroundColor:'red'
  },
  uppersubView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  medicalText: {
    fontFamily: AppStyles.fontTypes.semiBold,
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    marginBottom: verticalScale(2),
  },

  viewText: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.bluePrimary,
    textDecorationLine: 'underline',
  },
  bText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    textAlign: 'center',
  },
  testName: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    marginLeft: scale(12),
  },
  apView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: verticalScale(10),
  },
  text: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  visit: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  amount: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountText: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  rupees: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.bluePrimary,
  },

  grandText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  paid: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  week: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  paidStyle: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingHorizontal: moderateScale(10),
    paddingBottom: verticalScale(2),
    borderRadius: moderateScale(20),
  },

  partial: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.small,
  },

  liveFee: {
    paddingHorizontal: scale(20),
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.placeholder,
  },
  rs: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    // paddingRight:scale(20)
  },
  invoice: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    paddingHorizontal: moderateScale(15),
    paddingBottom: verticalScale(2),
    borderRadius: moderateScale(5),
  },
});
