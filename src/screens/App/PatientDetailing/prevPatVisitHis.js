import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import {AppStyles} from '../../../AppStyles';
import RBSheeet from '../../../components/BottomSheet';
import CustomText from '../../../components/CustomText/CustomText';
import IconButton from '../../../components/IconButton/IconButton';
import {useApi} from '../../../api';
import Vitals from '../../../components/Vitals';
import {groupAndCountServices} from '../../../utils/functions';

const PrevPatVisitHis = ({route, navigation}) => {
  const {visit, patientHistory, patientId} = route.params;
  const api = useApi();
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [prevInfo, setPrevInfo] = useState(null);
  const [presShow, setPresShow] = useState(false);

  const refRBSheet = useRef();

  const serviceToggle = () => {
    setShow(!show);
  };

  const toggle = () => {
    setShow1(!show1);
  };

  useEffect(() => {
    getMedicalInfo();
  }, []);

  const getMedicalInfo = () => {
    api
      .getOPDetails({opdId: visit?.opdId})
      .then(res => {
        console.log(res?.data, 'med info');
        setPrevInfo(res?.data?.body);
      })
      .catch(err => {
        console.log(err?.response, 'aaa');
      });
  };

  const DisplayComp = ({test, show, toggle, title}) => {
    return (
      <View>
        {test?.map(item => (
          <View key={item?.id} style={{marginVertical: verticalScale(15)}}>
            <View style={styles.medFormula}>
              <Text
                style={[
                  styles.formula,
                  {
                    color: AppStyles.color.textColor,
                    fontSize: AppStyles.fontSize.normalSmall,
                    fontFamily: AppStyles.fontTypes.bold,
                  },
                ]}>
                {item?.testName}
              </Text>
            </View>

            <Text
              style={[
                styles.formula,
                {
                  fontSize: AppStyles.fontSize.normalSmall,
                  marginVertical:
                    Platform.OS === 'ios' ? moderateScale(10) : null,
                },
              ]}>
              Note
            </Text>
            <Text style={styles.remarks}>
              {item?.remarks ? item?.remarks : 'No remarks'}
            </Text>
          </View>
        ))}
      </View>
    );
  };

  const groupedServices = groupAndCountServices(visit?.patientOPDDetail);
  console.log(groupedServices, 'find');

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        padding: AppStyles.globalPads.all,
      }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View
            style={{flexDirection: 'row', alignItems: 'center'}}
            onPress={() => refRBSheet.current.open()}>
            <Text style={styles.visit}>
              {visit?.visitDate
                ? moment(visit?.visitDate).format('DD MMM YYYY')
                : moment(visit?.paymentDate).format('DD MMM YYYY')}
            </Text>

            {/* <Text style={styles.visit}>{moment().subtract(visit.daysAgo).format('DD MMM YYYY')}</Text> */}
          </View>

          {/* <TouchableOpacity style={styles.invoice}>
            <MaterialIcons
              name={'picture-as-pdf'}
              color={AppStyles.color.bluePrimary}
              size={moderateScale(14)}
              style={{paddingTop: verticalScale(2), paddingRight: scale(5)}}
            />
            <Text style={[styles.partial, {paddingBottom: verticalScale(1)}]}>
              Invoice
            </Text>
          </TouchableOpacity> */}
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginVertical: verticalScale(10),
          }}>
          {visit.visitNumber > 9 ? (
            <Text style={styles.visitnumber}>Visit # {visit?.visitNumber}</Text>
          ) : (
            <Text style={styles.visitnumber}>
              Visit # 0{visit?.visitNumber}
            </Text>
          )}

          <Text style={styles.week}>
            {Math.floor(visit?.daysAgo / 7)} Week ago
          </Text>
        </View>

        <View style={styles.services}>
          <View style={styles.mainService}>
            <CustomText title={'Services'} />
            <TouchableOpacity onPress={serviceToggle}>
              <Feather
                name={show ? 'chevron-right' : 'chevron-down'}
                size={moderateScale(20)}
                color={AppStyles.color.placeholder}
              />
            </TouchableOpacity>
          </View>

          {show ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {groupedServices?.map(item => (
                <View key={item.id} style={styles.servicebox}>
                  <Text style={styles.serviceText}>
                    {item?.serviceName} ({item?.serviceFees?.toLocaleString()}){' '}
                    {item?.count > 1
                      ? ` x${item?.count?.toLocaleString()}`
                      : null}
                  </Text>
                </View>
              ))}
            </ScrollView>
          ) : null}
        </View>

        {/* Prescription */}

        <View
          style={[
            styles.prescriptionView,
            {flexDirection: 'column', alignItems: 'flex-start'},
          ]}>
          <TouchableOpacity
            onPress={() => {
              // navigation.navigate('finalprescription', {
              //   patient: patientHistory[0],
              //   netAmount: visit?.netAmount,
              //   isfollowUp: visit?.isFollowupPatient,
              //   isWalkInPatient: visit?.isWalkInPatient,
              //   medication: visit?.patientOPDMedicine,
              //   test: visit?.patientOPDLabTest,
              //   radiology: visit?.patientOPDRadiologyTest,
              // });
              setPresShow(!presShow);
            }}
            style={{
              width: '100%',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text style={styles.prescription}>Prescription</Text>

            <Feather
              name={presShow ? 'chevron-right' : 'chevron-down'}
              size={moderateScale(20)}
              color={AppStyles.color.placeholder}
            />
          </TouchableOpacity>

          {presShow ? (
            <View
              style={{
                width: '100%',
              }}>
              {visit?.patientOPDMedicine?.map(item => (
                <View
                  key={item.id}
                  style={{
                    marginVertical: verticalScale(15),
                    width: '100%',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <View style={styles.medFormula}>
                      <Text
                        style={[
                          styles.medStyle,
                          {fontSize: AppStyles.fontSize.normalSmall},
                        ]}>
                        {item.medicineName}
                      </Text>
                      <Text
                        style={[
                          styles.formula,
                          {fontSize: AppStyles.fontSize.normalSmall},
                        ]}>
                        {' '}
                        {/* ({item.genericName})  */}({item.medicineType})
                      </Text>
                    </View>

                    <View>
                      <Text style={styles.mg}>{item?.dosageUnitName}</Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <View>
                      <Text
                        style={[
                          styles.formula,
                          {fontSize: AppStyles.fontSize.normalSmall},
                        ]}>
                        Duration
                      </Text>
                    </View>

                    <View>
                      <Text style={styles.mg}>
                        {item.durationCount} {item.duration}
                      </Text>
                    </View>
                  </View>
                  {typeof item?.frequency !== 'string' &&
                  item?.frequency?.length > 0 ? (
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}>
                      <View>
                        <Text
                          style={[
                            styles.formula,
                            {fontSize: AppStyles.fontSize.normalSmall},
                          ]}>
                          Frequency
                        </Text>
                      </View>

                      <View>
                        <Text style={styles.mg}>
                          {item?.frequency?.join(',')}
                        </Text>
                      </View>
                      {/* {item?.frequency?.map(e => {
      return <Text style={styles.mg}>{e}, </Text>;
    })} */}
                    </View>
                  ) : null}

                  {typeof item?.frequency === 'string' ? (
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}>
                      <View>
                        <Text
                          style={[
                            styles.formula,
                            {fontSize: AppStyles.fontSize.normalSmall},
                          ]}>
                          Frequency{' '}
                        </Text>
                      </View>

                      <View>
                        <Text style={styles.mg}>{item?.frequency}</Text>
                      </View>
                      {/* {item?.frequency?.map(e => {
      return <Text style={styles.mg}>{e}, </Text>;
    })} */}
                    </View>
                  ) : null}
                  {item?.remarks ? (
                    <View>
                      <Text
                        style={[
                          styles.formula,
                          {fontSize: AppStyles.fontSize.normalSmall},
                        ]}>
                        Remarks
                      </Text>
                      <Text style={styles.remarks}>{item.remarks}</Text>
                    </View>
                  ) : null}
                </View>
              ))}

              {visit?.patientOPDLabTest?.length ? (
                <DisplayComp
                  title={'Lab Test'}
                  test={visit?.patientOPDLabTest}
                />
              ) : null}
              {visit?.patientOPDRadiologyTest?.length ? (
                <DisplayComp
                  title={'Radiology Test'}
                  test={visit?.patientOPDRadiologyTest}
                />
              ) : null}

              {!visit?.patientOPDMedicine?.length &&
              !visit?.patientOPDLabTest?.length &&
              !visit?.patientOPDRadiologyTest?.length ? (
                <Text>No prescription set</Text>
              ) : null}
            </View>
          ) : null}
        </View>
        {/* Previous Vitals */}
        <Vitals
          margin={0}
          prevInfo={visit?.patientOPDVitals ? visit?.patientOPDVitals[0] : []}
        />

        {/* Diagnosis */}
        <View style={styles.diagnosis}>
          <CustomText title={'Diagnosis'} />
          <CustomText
            regularStyle={'true'}
            title={
              visit?.patientOPDDiagnosis
                ? visit?.patientOPDDiagnosis[0]?.dataValue
                : 'No Diagnosis set'
            }
          />
        </View>

        <RBSheeet refRBSheet={refRBSheet} height={250}>
          <CustomText
            title={'Patients Visit History'}
            textStyle={{
              textAlign: 'center',
              fontFamily: AppStyles.fontTypes.bold,
              fontSize: AppStyles.fontSize.HSmall,
              marginBottom: verticalScale(5),
            }}
          />
          {patientHistory &&
            patientHistory[0]?.individualNetAmount?.map(item => (
              <View
                style={{
                  borderRadius: moderateScale(10),
                  paddingVertical: verticalScale(10),
                  marginVertical: verticalScale(5),
                  marginHorizontal: scale(10),
                  paddingHorizontal: scale(10),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderWidth: 1,
                  borderColor: AppStyles.color.greyoutline,
                }}
                key={item.appointmentId}>
                <Text
                  style={{
                    color: AppStyles.color.textColor,
                    fontFamily: AppStyles.fontTypes.bold,
                    fontSize: AppStyles.fontSize.HSmall,
                  }}>
                  {moment(item.visitDate).format('DD MMM YYYY')}
                </Text>

                {item?.visitNumber > 9 ? (
                  <Text
                    style={{
                      color: AppStyles.color.textColor,
                      fontFamily: AppStyles.fontTypes.bold,
                      fontSize: AppStyles.fontSize.normal,
                    }}>
                    Visit #{item.visitNumber}
                  </Text>
                ) : (
                  <Text
                    style={{
                      color: AppStyles.color.textColor,
                      fontFamily: AppStyles.fontTypes.bold,
                      fontSize: AppStyles.fontSize.normal,
                    }}>
                    Visit #0{item.visitNumber}
                  </Text>
                )}
              </View>
            ))}
        </RBSheeet>
      </ScrollView>
    </View>
  );
};

export default PrevPatVisitHis;

const styles = StyleSheet.create({
  visit: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.content,
  },

  visitnumber: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  week: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  services: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: moderateScale(8),
    padding: moderateScale(10),
  },
  mainService: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginBottom: verticalScale(10)
  },
  servicebox: {
    backgroundColor: AppStyles.color.bluePrimary3,
    alignSelf: 'flex-start',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(15),
    paddingVertical: verticalScale(3),
    paddingBottom: verticalScale(4),
    marginVertical: verticalScale(5),
    marginRight: 10,
  },
  serviceText: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.small,
  },
  prescriptionView: {
    flexDirection: 'row',
    marginVertical: verticalScale(10),
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),

    alignItems: 'center',
    justifyContent: 'space-between',
  },
  prescription: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    paddingBottom: verticalScale(3),
  },

  text: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  schedule: {
    justifyContent: 'center',
    marginTop: verticalScale(10),
    width: '100%',
    paddingHorizontal: scale(0),
    backgroundColor: AppStyles.color.bluePrimary,
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(8),
    marginBottom: verticalScale(10),
  },
  firstView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
  },
  secondView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  time: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  view: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vitalText: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
    marginLeft: scale(10),
  },

  diagnosis: {
    borderWidth: 1,
    marginVertical: verticalScale(10),
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    borderColor: AppStyles.color.greyoutline,
  },

  total: {
    borderWidth: 1,
    padding: moderateScale(10),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: moderateScale(8),
    marginVertical: verticalScale(10),
  },
  subtext: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },

  maintext: {
    fontFamily: AppStyles.fontTypes.bold,
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  amountText: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  mainBox: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
  },

  box: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  medStyle: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  medFormula: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  formula: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
  },
  mg: {
    color: '#3E414C',
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
  },
  remarks: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  pdf: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    // alignSelf:'flex-start',
    width: '25%',
    alignItems: 'center',
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(25),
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

  partial: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.small,
  },
});
