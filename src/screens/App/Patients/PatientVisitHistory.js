import moment from 'moment';
import React, {useRef, useState} from 'react';
import {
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
import {groupAndCountServices, sendSMS} from '../../../utils/functions';
import {useSelector} from 'react-redux';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
const PatientVisitHistory = ({route, navigation}) => {
  const {visit, patientHistory, patientId} = route.params;
  const {clinicDetails} = useSelector(state => state.auth);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);

  const refRBSheet = useRef();

  const objSend = {
    patientId: patientId,
    name: patientHistory[0]?.patientName,
    genderr: patientHistory[0]?.gender,
    age: patientHistory[0]?.age,
    dateOfBirth: patientHistory[0]?.dateOfBirth,
    contact: patientHistory[0]?.cellNumber,
  };

  const serviceToggle = () => {
    setShow(!show);
  };

  const toggle = () => {
    setShow1(!show1);
  };

  const groupedServices = groupAndCountServices(visit?.patientOPDDetail);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        padding: AppStyles.globalPads.all,
      }}>
      <ScrollView>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
            style={{flexDirection: 'row', alignItems: 'center'}}
            onPress={() => refRBSheet.current.open()}>
            <Text style={styles.visit}>
              {visit?.visitDate
                ? moment(visit?.visitDate).format('DD MMM YYYY')
                : moment(visit?.paymentDate).format('DD MMM YYYY')}
            </Text>

            {/* <Text style={styles.visit}>{moment().subtract(visit.daysAgo).format('DD MMM YYYY')}</Text> */}

            <Feather
              name={'chevron-down'}
              size={moderateScale(25)}
              style={{paddingLeft: scale(5)}}
              color={AppStyles.color.placeholder}
            />
          </TouchableOpacity>
          {visit?.invoiceUrl ? (
            <TouchableOpacity
              onPress={() => {
                let msg = `View your Invoice at ${visit?.invoiceUrl}`;
                sendSMS(patientHistory[0]?.cellNumber, msg, 'whatsapp');
              }}
              style={styles.invoice}>
              <MaterialIcons
                name={'picture-as-pdf'}
                color={AppStyles.color.bluePrimary}
                size={moderateScale(14)}
                style={{paddingTop: verticalScale(2), paddingRight: scale(5)}}
              />
              <Text style={[styles.partial, {paddingBottom: verticalScale(1)}]}>
                Share Invoice
              </Text>
            </TouchableOpacity>
          ) : null}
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
        <View
          style={{
            borderBottomWidth: 1,
            borderColor: AppStyles.color.greyoutline,
          }}></View>

        {clinicDetails[0]?.isAppointment && (
          <IconButton
            iconName={'calendar-outline'}
            IconType={'MaterialCommunityIcons'}
            title={'Schedule an Appointment'}
            color={'white'}
            textStyle={{color: 'white', paddingLeft: scale(10)}}
            style={styles.schedule}
            onPress={() => {
              navigation.navigate('addAppointments', {
                data: objSend,
                from: 'patientHistory',
              });
              // setReschedule(true);
              // dispatch(setAppointmentFlagExist(true));
              // dispatch(setForConditions(true));
              // refRBSheet2?.current?.open()
            }}
          />
        )}
        <View style={styles.services}>
          <View style={styles.mainService}>
            <CustomText title={'Services'} />
            <TouchableOpacity onPress={serviceToggle}>
              <Feather
                name={show ? 'chevron-right' : 'chevron-down'}
                size={moderateScale(20)}
              />
            </TouchableOpacity>
          </View>

          {show ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {groupedServices?.map(item => (
                <View key={item.id} style={styles.servicebox}>
                  <Text style={styles.serviceText}>
                    {item?.serviceName} ({item?.serviceFees?.toLocaleString()})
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

        <TouchableOpacity
          onPress={() => {
            navigation.navigate('finalprescription', {
              patient: patientHistory[0],
              netAmount: visit?.netAmount,
              isfollowUp: visit?.isFollowupPatient,
              isWalkInPatient: visit?.isWalkInPatient,
              medication: visit?.patientOPDMedicine,
              test: visit?.patientOPDLabTest,
              radiology: visit?.patientOPDRadiologyTest,
              prescriptionUrl: visit?.prescriptionUrl,
            });
          }}
          style={styles.prescriptionView}>
          <Text style={styles.prescription}>Prescription</Text>
          <Feather
            name={'arrow-right'}
            size={moderateScale(20)}
            color={AppStyles.color.bluePrimary}
          />
        </TouchableOpacity>

        {/* Previous Vitals */}

        {/* 

        <View style={styles.firstView}>
          <View style={styles.secondView}>

            <Text style={styles.text}>Vitals</Text>

            <TouchableOpacity
              onPress={toggle}
            >

              <Feather name={show1 ? 'chevron-right' : 'chevron-down'} size={20} />

            </TouchableOpacity>
          </View>


          {show1 ?
            <View>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: verticalScale(10)
              }}>
                <Text style={styles.time}>Time</Text>
                <Text style={styles.time}>01:15 Pm</Text>
              </View>


              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: verticalScale(20)
              }}>
                <View style={styles.view}>
                  <Image
                    source={require('../../../assets/images/blood_pressure.png')}
                    resizeMode='contain'
                    style={{ height: verticalScale(20), width: scale(20) }}
                  />
                  <Text style={styles.vitalText}>Blood Pressure</Text>
                </View>
                <Text style={styles.time}>{displaybloodPressure}</Text>
              </View>

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: verticalScale(20)
              }}>
                <View style={styles.view}>
                  <Image
                    source={require('../../../assets/images/cardiology.png')}
                    resizeMode='contain'
                    style={{ height: verticalScale(20), width: scale(20) }}
                  />
                  <Text style={styles.vitalText}>Heart Rate</Text>
                </View>
                <Text style={styles.time}>{displayheartRate} bpm</Text>
              </View>



              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: verticalScale(20)
              }}>
                <View style={styles.view}>
                  <Image
                    source={require('../../../assets/images/thermometer.png')}
                    resizeMode='contain'
                    style={{ height: verticalScale(20), width: scale(20) }}
                  />
                  <Text style={styles.vitalText}>Temperature</Text>
                </View>
                <Text style={styles.time}>{displaytemperature}°F</Text>
              </View>


              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: verticalScale(20)
              }}>
                <View style={styles.view}>
                  <Image
                    source={require('../../../assets/images/spo2.png')}
                    resizeMode='contain'
                    style={{ height: verticalScale(20), width: scale(20) }}
                  />
                  <Text style={styles.vitalText}>SPO2</Text>
                </View>
                <Text style={styles.time}>{displayspo2}%</Text>
              </View>


              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginVertical: verticalScale(20)
              }}>
                <View style={styles.view}>
                  <Image
                    source={require('../../../assets/images/glucose.png')}
                    resizeMode='contain'
                    style={{ height: verticalScale(20), width: scale(20) }}
                  />
                  <Text style={styles.vitalText}>Sugar Level</Text>
                </View>
                <Text style={styles.time}>{displaysugarLevel} mg/dl</Text>
              </View>




            </View>

            : null}

        </View> */}

        {/* Diagnosis */}

        {/* 
       <View style={styles.diagnosis}>
       <CustomText title={'Diagnosis'}/>
       <CustomText 
       regularStyle={'true'} 
       title={'Patient having severe headache and fever so acetaminophen or nonsteroidal anti-inflammatories (NSAIDs) given to the patient and ask him to visit again in 3 days. '}/>
       </View> */}

        <View style={styles.total}>
          <View style={AppStyles.flexDirection}>
            <Text style={styles.subtext}>Sub Total</Text>
            <Text style={styles.amountText}>
              Rs. {visit.netAmount.toLocaleString()}
            </Text>
          </View>
          {visit?.balanceFee ? (
            <View
              style={[
                AppStyles.flexDirection,
                {marginVertical: Platform.OS === 'ios' ? moderateScale(7) : 0},
              ]}>
              <Text style={styles.subtext}>Balance Amount</Text>
              <Text style={styles.amountText}>
                {visit?.balanceFee?.toLocaleString()}
              </Text>
            </View>
          ) : null}

          <View style={AppStyles.flexDirection}>
            <Text style={styles.maintext}>Grand Total</Text>
            <Text
              style={[
                styles.amountText,
                {fontFamily: AppStyles.fontTypes.bold},
              ]}>
              Rs. {visit.netAmount.toLocaleString()}
            </Text>
          </View>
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

export default PatientVisitHistory;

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
    marginVertical: verticalScale(10),
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    flexDirection: 'row',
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
