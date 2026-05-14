import moment from 'moment';
import React, {useState} from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RNPrint from 'react-native-print';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import {useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import CustomButton from '../../../components/Button';
import PatientCard from '../../../components/UComponent/PatientCard';
import styles from '../../../GlobalStyles';
import {windowWidth} from '../../../utils/Dimensions';
import {
  checkFilePermissions,
  generatePrescriptionPDF,
  sendSMS,
} from '../../../utils/functions';

const FinalPrescription = ({navigation, route}) => {
  const {medication, test, radiology, note, medicalInformation} = route.params;

  const {userName, clinicDetails} = useSelector(state => state.auth);

  const [show, setShow] = useState(true);

  const medToggle = () => {
    setShow(!show);
  };

  const [showlab, setShowLab] = useState(true);
  const [showRadio, setShowRadio] = useState(true);
  const [showNote, setShowNote] = useState(true);

  const labToggle = () => {
    setShowLab(!showlab);
  };

  const radiologyToggle = () => {
    setShowRadio(!showRadio);
  };

  const noteToggle = () => {
    setShowNote(!showNote);
  };

  const DisplayComp = ({test, show, note, toggle, title}) => {
    return (
      <View style={[style.mainBox, {marginVertical: moderateScale(10)}]}>
        <TouchableOpacity onPress={toggle} style={style.box}>
          <Text style={style.medStyle}>{title}</Text>
          <TouchableOpacity onPress={toggle}>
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
        </TouchableOpacity>
        {show && note ? (
          <Text style={style.remarks}>
            {note ? note : 'No doctor note set'}
          </Text>
        ) : show ? (
          <View>
            {test?.map(item => (
              <View key={item?.id} style={{marginVertical: verticalScale(15)}}>
                <View style={style.medFormula}>
                  <Text
                    style={[
                      style.formula,
                      {
                        color: AppStyles.color.textColor,
                        fontSize: AppStyles.fontSize.normalSmall,
                        fontFamily: AppStyles.fontTypes.bold,
                      },
                    ]}>
                    {item?.testName}
                  </Text>
                </View>

                {/* <Text
                  style={[
                    style.formula,
                    {
                      fontSize: AppStyles.fontSize.normalSmall,
                      marginVertical:
                        Platform.OS === 'ios' ? moderateScale(10) : null,
                    },
                  ]}>
                  Remarks
                </Text> */}
                <Text style={style.remarks}>
                  {item?.remarks ? item?.remarks : 'No remarks'}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    );
  };
  let emr = route?.params?.patient?.emrNo?.split('/');
  const onPressPrint = async () => {
    let filePath = null;
    try {
      const permissionCheck = await checkFilePermissions();

      if (permissionCheck) {
        const pdfData = {
          mrNo: emr?.length ? `${emr[0]}/${emr[2]}` : '',
          drName: userName,
          patientName: route?.params?.patient?.patientName,
          cellNumber: route?.params?.patient?.cellNumber,
          date: moment().format('DD-MMM-YYYY / hh:mm'), //10-July-2023 / 04:00
          clinic: clinicDetails[0]?.clinicName,
          medList: medication?.map((e, i) => {
            return {
              srNo: i + 1,
              frequency: e?.frequency?.join('-'),
              medName: e?.medicineName,
              remarks: e?.remarks ?? '-',
              duration: `${e?.durationCount} ${e?.duration}`,
            };
          }),
          labTestList: test?.map((e, i) => {
            return {
              srNo: i + 1,
              testName: e?.testName,
              remarks: e?.remarks ?? '-',
            };
          }),
          radioTestList: radiology?.map((e, i) => {
            return {
              srNo: i + 1,
              testName: e?.testName,
              remarks: e?.remarks ?? '-',
            };
          }),
          followUps: '-',
          drNote: note,
        };

        filePath = await generatePrescriptionPDF({data: pdfData});
        await RNPrint.print({filePath: filePath});
      }
    } catch (error) {
      Alert.alert('Error generating PDF');
    }
  };
  const Header = () => {
    return (
      <View
        style={[
          {
            backgroundColor: AppStyles.color.bluePrimary,
            minHeight: moderateScale(55),
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingRight: moderateScale(20),
            alignItems: 'center',
          },
        ]}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
          style={{paddingLeft: moderateScale(20), width: '16%'}}>
          <Octicons
            name="arrow-left"
            color={AppStyles.color.white}
            size={moderateScale(20)}
          />
        </TouchableOpacity>
        <View style={{justifyContent: 'center'}}>
          <Text
            style={{
              color: AppStyles.color.white,
              fontFamily: AppStyles.fontTypes.semiBold,
              fontSize: AppStyles.fontSize.normal,
              justifyContent: 'space-between',
            }}>
            Prescription
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            onPressPrint();
          }}>
          <Feather
            name={'printer'}
            size={moderateScale(20)}
            color={AppStyles.color.white}
          />
        </TouchableOpacity>
      </View>
    );
  };

  // console.log(radiology, medication, test, 'check');
  return (
    <>
      <Header />
      <View
        style={[
          styles.container,
          {
            padding: AppStyles.globalPads.all,
            flex: 1,
            justifyContent: 'space-between',
          },
        ]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <PatientCard
            data={route?.params?.patient}
            netAmount={route?.params?.netAmount}
            isfollowUp={route?.params?.isfollowUp}
            isWalkInPatient={route?.params?.isWalkInPatient}
          />

          {route?.params?.prescriptionUrl ? (
            <CustomButton
              borderColor={AppStyles.color.greyoutline}
              onPress={() => {
                let msg = `View your Prescription at ${route?.params?.prescriptionUrl}`;

                sendSMS(route?.params?.patient?.cellNumber, msg, 'whatsapp');
              }}
              Width={
                route?.params?.data?.invoiceUrl
                  ? windowWidth * 0.45
                  : windowWidth * 0.88
              }
              align={'center'}
              color={AppStyles.color.white}
              style={{borderRadius: moderateScale(8)}}
              title={'Share Prescription'}
              fontSize={AppStyles.fontSize.normal}
            />
          ) : null}

          {medication?.length ? (
            <View style={style.mainBox}>
              <TouchableOpacity onPress={medToggle} style={style.box}>
                <Text style={style.medStyle}>Medication</Text>
                <TouchableOpacity onPress={medToggle}>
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
              </TouchableOpacity>

              {show ? (
                <View>
                  {medication?.map(item => (
                    <View
                      key={item.id}
                      style={{marginVertical: verticalScale(15)}}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                        <View style={style.medFormula}>
                          <Text
                            style={[
                              style.medStyle,
                              {fontSize: AppStyles.fontSize.normalSmall},
                            ]}>
                            {item.medicineName}
                          </Text>
                          <Text
                            style={[
                              style.formula,
                              {fontSize: AppStyles.fontSize.normalSmall},
                            ]}>
                            {' '}
                            {/* ({item.genericName})  */}({item.medicineType})
                          </Text>
                        </View>

                        <View>
                          <Text style={style.mg}>{item?.dosageUnitName}</Text>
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
                              style.formula,
                              {fontSize: AppStyles.fontSize.normalSmall},
                            ]}>
                            Duration
                          </Text>
                        </View>

                        <View>
                          <Text style={style.mg}>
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
                                style.formula,
                                {fontSize: AppStyles.fontSize.normalSmall},
                              ]}>
                              Frequency
                            </Text>
                          </View>

                          <View>
                            <Text style={style.mg}>
                              {item?.frequency?.join(', ')}
                            </Text>
                          </View>
                          {/* {item?.frequency?.map(e => {
                      return <Text style={style.mg}>{e}, </Text>;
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
                                style.formula,
                                {fontSize: AppStyles.fontSize.normalSmall},
                              ]}>
                              Frequency
                            </Text>
                          </View>

                          <View>
                            <Text style={style.mg}>{item?.frequency}</Text>
                          </View>
                          {/* {item?.frequency?.map(e => {
                      return <Text style={style.mg}>{e}, </Text>;
                    })} */}
                        </View>
                      ) : null}
                      {item?.remarks ? (
                        <View>
                          <Text
                            style={[
                              style.formula,
                              {fontSize: AppStyles.fontSize.normalSmall},
                            ]}>
                            Remarks
                          </Text>
                          <Text style={style.remarks}>{item.remarks}</Text>
                        </View>
                      ) : null}
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          ) : null}

          {/* TEST */}
          {test?.length ? (
            <DisplayComp
              title={'Lab Test'}
              test={test}
              show={showlab}
              toggle={labToggle}
            />
          ) : null}

          {/* TEST */}

          {radiology?.length ? (
            <DisplayComp
              title={'Radiology Test'}
              test={radiology}
              show={showRadio}
              toggle={radiologyToggle}
            />
          ) : null}

          {note ? (
            <DisplayComp
              title={'Doctor Note'}
              note={note}
              show={showNote}
              toggle={noteToggle}
            />
          ) : null}
        </ScrollView>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: verticalScale(10),
            width: wp(100),
            alignSelf: 'center',
          }}>
          <CustomButton
            onPress={() => {
              navigation.goBack();
              navigation.goBack();
            }}
            color={'white'}
            borderColor={AppStyles.color.greyoutline}
            title={'Okay'}
            Width={windowWidth * 0.9}
          />
        </View>
      </View>
    </>
  );
};

export default FinalPrescription;

const style = StyleSheet.create({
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
});
