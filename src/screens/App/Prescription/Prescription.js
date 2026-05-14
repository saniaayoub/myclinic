import {useIsFocused} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  setLabTestObj,
  setLoader,
  setPrescriptionObject,
  setRadiologyTestObj,
} from '../../../redux/actions';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import {validation} from '../../../api/customtest';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import EditBSheet from '../../../components/UComponent/EditBSheet';
import PatientCard from '../../../components/UComponent/PatientCard';
import UBsheet from '../../../components/UComponent/UBsheet';
import PrescriptionSvg from '../../../assets/images/Prescription.svg';
import RBSheet from 'react-native-raw-bottom-sheet';
import FormRemarks from '../../../components/formRemarks';

const Prescription = ({navigation, route}) => {
  const dispatch = useDispatch();
  const api = useApi();
  const isFocus = useIsFocused();
  const [lab, setlab] = useState([]);
  const [drRemarks, setDrRemarks] = useState('');
  const [selectedTest, setSelectedTest] = useState(null);
  const [addMedicineValueDosage, setaddMedicineValueDosage] = useState();
  const [addMedicineValueDuration, setaddMedicineValueDuration] = useState();
  const [selectedTestColor, setSelectedTestColor] = useState(null);
  const [selectedFrequencies, setSelectedFrequencies] = useState([]);
  const [durationTime, setDurationTime] = useState('Day');
  const [medication, setMedication] = useState([]);
  const [radiology, setRadiology] = useState([]);
  const [selectedMedication, setSelectedMedication] = useState(null);
  const [selectedMedicationColor, setSelectedMedicationColor] = useState(null);
  const [medicationDuplicate, setMedicationDuplicate] = useState(medication);
  const [show, setShow] = useState(false);
  const [selectedRadiology, setSelectedRadiology] = useState(null);
  const [durationNumber, durationUnit] = selectedMedication
    ? selectedMedication.duration.split(' ')
    : [null, null];
  const [selectedRadiologyTestColor, setSelectedRadiologyTestColor] =
    useState(null);
  const {labObject, radiologyObject} = useSelector(state => state.auth);

  // MEDICATION
  const refRBSheetMed = useRef();
  const refRBSheetEditMed = useRef();
  const refRBSheetRemoveMed = useRef();
  const refRBSheetDurationTime = useRef();

  // LABTEST REF
  const refRBSheetTest = useRef();
  const refRBSheetEditTest = useRef();

  // RADIOLOGY REF
  const refRBSheetRadiology = useRef();
  const refRBSheetEditRadiology = useRef();

  // Bottom Sheets Ref
  const refRBSheetAddMed = useRef();
  const refRBSheetAddLabTest = useRef();
  const refRBSheetAddRadiologyTest = useRef();

  useEffect(() => {
    if (isFocus) {
      getOPDetails();
    }
  }, [isFocus]);

  useEffect(() => {
    let Radios = [...radiology];
    if (radiologyObject) {
      Radios?.push(radiologyObject);
      dispatch(setRadiologyTestObj(null));
      setRadiology(Radios);
    }
  }, [radiologyObject]);

  useEffect(() => {
    let labTest = [...lab];
    if (labObject) {
      labTest?.push(labObject);
      dispatch(setLabTestObj(null));
      setlab(labTest);
    }
  }, [labObject]);

  useEffect(() => {
    if (selectedMedication) {
      setSelectedFrequencies(selectedMedication.frequency);
    } else {
      setSelectedFrequencies(['SOS']); // Default value if no frequency is found
    }
  }, [selectedMedication]);

  // useEffect(() => {
  //   console.log(
  //     [...medicationDuplicate, ...medication],
  //     'med dup',
  //     medication,
  //     medicationDuplicate,
  //   );
  //   setMedicationDuplicate([...medicationDuplicate, ...medication]);
  // }, [medication]);

  // useEffect(() => {
  //   if (formattedObj) {
  //     setMedication([...medication, formattedObj]);

  //     dispatch(formatObject(null));
  //     console.log(formattedObj, medication, 'med check');
  //   }
  // }, [formattedObj]);

  const getOPDetails = () => {
    dispatch(setLoader(true));

    api
      .getOPDetails({
        opdId: route?.params?.data?.opdId,
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            console.log(res?.data, 'get');
            let temp;
            temp = res?.data?.body?.patientOPDMedicine?.map(e => {
              return {
                ...e,
                durationCount: e?.durationCount.toString(),
                frequency: e?.frequency.split(','),
              };
            });
            setMedicationDuplicate(temp);

            setlab(res?.data?.body?.patientOPDLabTest);
            setRadiology(res?.data?.body?.patientOPDRadiologyTest);
            setDrRemarks(res?.data?.body?.doctorNotes);
          },
          onResCode404: () => {
            dispatch(setLoader(false));
            console.log(res, 'error');
          },
          onResCode401: () => {
            api.sessionTimeOut();
          },
        });
        // console.log(res.data);
        dispatch(setLoader(false));
      })
      .catch(err => {
        dispatch(setLoader(false));
      });
  };

  const removeMedication = name => {
    setMedicationDuplicate(
      medicationDuplicate.filter(item => item?.medicineName !== name),
    );
  };

  const removeLabs = name => {
    setlab(lab?.filter(item => item?.testName !== name));
  };

  const removeRadiologyLab = name => {
    // refRBSheetTest?.current.close();
    setRadiology(radiology?.filter(item => item?.testName !== name));
  };

  const medicineToggle = item => {
    setSelectedMedication(item);
    console.log(item, 'settinf');
    setSelectedMedicationColor(item.id);
    setTimeout(() => {
      refRBSheetMed.current?.open();
    }, 200);
  };

  const updateState = searchQueryType => {
    // setCheck(searchQueryType);
  };
  const navigate = () => {
    navigation.navigate('finalprescription', {
      patient: route.params.data,
      medication: medicationDuplicate,
      test: lab,
      radiology: radiology,
      note: drRemarks,
    });
  };
  const submission = () => {
    dispatch(setLoader(true));
    Keyboard.dismiss();
console.log(medicationDuplicate, 'medicationDuplicate')
    {
      medicationDuplicate?.length > 0
        ? api
            .addPrescription({
              patientId: route?.params?.data?.patientId,
              patientMedicine: medicationDuplicate,
            })
            .then(res => {
              validation({
                response: res?.data,
                onResCode200: () => {
                  dispatch(setPrescriptionObject(null));

                  if (!lab?.length && !radiology?.length && !drRemarks) {
                    navigate();
                  }
                },
                onResCode404: () => {
                  dispatch(setLoader(false));
                  console.log('first')
                  Alert.alert(res?.data?.headers?.msg);
                },
                onResCode401: () => {
                  api.sessionTimeOut();
                },
                onResCode500: () => {},
              });
              dispatch(setLoader(false));
            })
            .catch(err => {
              dispatch(setLoader(false));
            })
        : null;
    }
    {
      drRemarks
        ? api
            .addDoctorNote({
              patientId: route?.params?.data?.patientId,
              note: drRemarks,
            })
            .then(res => {
              console.log(route?.params?.data?.patientId, res, 'dr remarks');

              validation({
                response: res?.data,
                onResCode200: () => {
                  if (!lab?.length && !radiology?.length) {
                    navigate();
                  }
                },
                onResCode404: () => {
                  dispatch(setLoader(false));
                  Alert.alert(res?.data?.headers?.msg);
                },
                onResCode401: () => {
                  api.sessionTimeOut();
                },
                onResCode500: () => {},
              });
              dispatch(setLoader(false));
            })
            .catch(err => {
              dispatch(setLoader(false));

              console.log(err, 'error 1');
            })
        : null;
    }
    dispatch(setLoader(true));

    {
      lab?.length > 0 || radiology.length > 0
        ? api
            .addLabTest({
              patientId: route?.params?.data?.patientId,
              patientLabTest: lab?.length > 0 ? lab : [],
              patientRadiologyTest: radiology.length > 0 ? radiology : [],
            })
            .then(res => {
              validation({
                response: res?.data,
                onResCode200: () => {
                  setlab([]);
                  setRadiology([]);

                  navigate();
                },
                onResCode404: () => {
                  dispatch(setLoader(false));
                  Alert.alert(res?.data?.headers?.msg);
                },
              });

              dispatch(setLoader(false));
            })
            .catch(err => {
              console.log(err, 'error');
              dispatch(setLoader(false));
            })
        : null;
    }
  };

  const selectedDuration = name => {
    setDurationTime(name);
    setShow(false);
  };

  const testToggle = item => {
    setSelectedTest(item);
    setSelectedTestColor(item.testId);
    refRBSheetTest?.current?.open();
  };

  const radiologyToggle = item => {
    setSelectedRadiology(item);
    setSelectedRadiologyTestColor(item.id);
    refRBSheetRadiology.current.open();
  };
  const durations = [
    {id: 'Day', label: 'Day'},
    {id: 'Week', label: 'Week'},
    {id: 'Month', label: 'Month'},
  ];
  return (
    <View style={[styles.container, style.mainView]}>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}>
        <PatientCard data={route?.params?.data} />

        <View>
          <Text
            style={[
              style.medicalText,
              {
                fontSize: AppStyles.fontSize.HSmall,
                marginTop: verticalScale(5),
                marginBottom: verticalScale(8),
              },
            ]}>
            Medication
          </Text>

          {medicationDuplicate?.map((item, i) => (
            <View
              key={i}
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <TouchableOpacity
                onPress={() => medicineToggle(item)}
                style={[style.mapView, {width: '80%'}]}>
                <Text style={style.firstitem}>
                  {item?.medicineName}
                  {/* <Text style={style.formula}> ({item?.formula})</Text> */}
                </Text>

                <Text style={style.formula}>{item?.dosageUnitName}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  removeMedication(item?.medicineName);
                }}
                style={[
                  style.mapView,
                  {width: '17%', justifyContent: 'center'},
                ]}>
                <AntDesign
                  size={moderateScale(20)}
                  name={'delete'}
                  color={AppStyles.color.danger}
                />
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity
            onPress={() => {
              setDurationTime('');
              setaddMedicineValueDuration('');
              setSelectedMedication(null);
              refRBSheetAddMed.current.open();
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: verticalScale(10),
              marginBottom: verticalScale(20),
            }}>
            <Feather
              name={'plus'}
              size={moderateScale(25)}
              color={AppStyles.color.bluePrimary}
            />
            <Text style={style.add}>Add Medicine</Text>
          </TouchableOpacity>
        </View>

        <RBSheet
          ref={refRBSheetAddMed}
          customStyles={{
            container: {
              borderTopLeftRadius: moderateScale(20),
              borderTopRightRadius: moderateScale(20),
              height: show ? moderateScale(250) : moderateScale(720),
              paddingTop: moderateScale(10),
            },
          }}
          onClose={() => {
            if (show === true) {
              setShow(false);
              refRBSheetAddMed.current.open();
            }
          }}>
          <EditBSheet
            setShow={setShow}
            durationTime={durationTime}
            show={show}
            disable={selectedMedication !== null}
            selectedDuration={selectedDuration}
            medicationDuplicate={medicationDuplicate}
            setMedicationDuplicate={setMedicationDuplicate}
            medIconName={'pill'}
            medIconType={'Feather'}
            editTitle={'Add Medicine'}
            placeholderDosage={'Enter dosage'}
            filled={{
              medicineName: selectedMedication?.medicineName,
              medicineType: selectedMedication?.medicineType,
              dosageUnitName: selectedMedication?.dosageUnitName,
              remarks: selectedMedication?.remarks,
              medicineDetailId: selectedMedication?.medicineDetailId,
              medicineId: selectedMedication?.medicineId,
              // frequency: selectedMedication?.frequency,
              // durationCount: selectedMedication?.durationCount,
            }}
            onStateChange={updateState}
            addMedicineValueDosage={addMedicineValueDosage}
            onChangeTextAddMedicineDosage={text =>
              setaddMedicineValueDosage(text)
            }
            addMedicineValueDuration={addMedicineValueDuration}
            onChangeTextAddMedicineDuration={text => {
              if (text === '0') {
                Alert.alert("Duration can't be 0");
              } else {
                setaddMedicineValueDuration(text);
              }
            }}
            placeholderdurationNumber={'1'}
            placeholderDropdDown={'Search Medicine'}
            placeholderDropdDownMedType={'Tablet'}
            placeholderRemarks={'Enter Here'}
            wholeDuration={durationTime}
            onPressDuration={item => {
              setShow(true);
            }}
            selectedFrequencies={
              selectedMedication ? selectedMedication?.frequency : ['Morning']
            }
            onPressAddMedicineSave={() => {
              refRBSheetAddMed.current.close();
            }}
          />
        </RBSheet>

        <RBSheeet
          refRBSheet={refRBSheetMed}
          onClose={() => setSelectedMedicationColor(null)}
          height={moderateScale(530)}>
          <UBsheet
            medicine={'true'}
            titleTestMed={selectedMedication?.medicineName}
            dosage={selectedMedication?.dosageUnitName}
            duration={
              selectedMedication?.durationCount +
              ' ' +
              selectedMedication?.duration
            }
            frequency={selectedMedication?.frequency?.join(', ')}
            remarks={selectedMedication?.remarks}
            removeButton={() => {
              console.log('remove');
              removeMedication(selectedMedication.medicineName);
              refRBSheetMed?.current?.close();
            }}
            editButton={() => {
              refRBSheetMed?.current?.close();
              setTimeout(() => {
                refRBSheetAddMed?.current?.open();
                setDurationTime(selectedMedication?.duration);
                setaddMedicineValueDuration(selectedMedication?.durationCount);
              }, 200);
            }}
          />
        </RBSheeet>

        <RBSheeet
          refRBSheet={refRBSheetDurationTime}
          height={moderateScale(300)}>
          {durations.map(duration => (
            <TouchableOpacity
              key={duration.id}
              style={[
                style.durationBox,
                durationTime === duration.id && {
                  backgroundColor: AppStyles.color.bluePrimary3,
                  borderColor: AppStyles.color.bluePrimary,
                },
              ]}
              onPress={() => selectedDuration(duration.id)}>
              <Text style={style.durationText}>{duration.label}</Text>
            </TouchableOpacity>
          ))}
        </RBSheeet>

        {/*  LAB TEST */}

        <View>
          <Text
            style={[
              style.medicalText,
              {
                fontSize: AppStyles.fontSize.HSmall,
                marginBottom: verticalScale(8),
              },
            ]}>
            Lab Test
          </Text>

          {lab?.length > 0 &&
            lab?.map((item, i) => (
              <View
                key={i}
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <TouchableOpacity
                  onPress={() => testToggle(item)}
                  key={item?.testId}
                  style={[
                    style.mapView,
                    {width: '80%'},
                    // selectedTestColor === item?.testId && {
                    //   backgroundColor: AppStyles.color.bluePrimary3,
                    //   borderColor: AppStyles.color.bluePrimary,
                    // },
                  ]}>
                  <Text style={style.firstitem}>{item?.testName}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    removeLabs(item?.testName);
                  }}
                  style={[
                    style.mapView,
                    {width: '17%', justifyContent: 'center'},
                  ]}>
                  <AntDesign
                    size={moderateScale(20)}
                    name={'delete'}
                    color={AppStyles.color.danger}
                  />
                </TouchableOpacity>
              </View>
            ))}

          <TouchableOpacity
            onPress={() => refRBSheetAddLabTest.current.open()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: verticalScale(10),
              marginBottom: verticalScale(20),
            }}>
            <Feather
              name={'plus'}
              size={moderateScale(25)}
              color={AppStyles.color.bluePrimary}
            />
            <Text style={style.add}>Add Lab Test</Text>
          </TouchableOpacity>
        </View>

        <RBSheet
          ref={refRBSheetAddLabTest}
          customStyles={{
            container: {
              borderTopLeftRadius: moderateScale(20),
              borderTopRightRadius: moderateScale(20),
              paddingTop: moderateScale(10),
              height: '70%',
            },
            draggableIcon: {
              backgroundColor: '#9EA2B3',
              width: '12%',
              height: '6%',
            },
          }}>
          <EditBSheet
            editLabs={'true'}
            onPressTest={() => {
              refRBSheetAddLabTest.current.close();
            }}
            // labsIconName={'plus'}
            // labsIconType={'Feather'}
            testTitle={'Add Lab Test'}
            placeholderDropdDown={'Search Lab Test'}
            placeholderRemarks={'Enter here'}
            TestLabel={'Lab Test'}
            medIconName={'injection-syringe'}
          />
        </RBSheet>

        {/*  RADIOLOGY TEST  */}

        <View>
          <Text
            style={[
              style.medicalText,
              {
                fontSize: AppStyles.fontSize.HSmall,
                marginBottom: verticalScale(8),
              },
            ]}>
            Radiology Test
          </Text>

          {radiology?.length > 0 &&
            radiology?.map((item, i) => (
              <View
                key={i}
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <TouchableOpacity
                  onPress={() => radiologyToggle(item)}
                  key={item.testId}
                  style={[
                    style.mapView,
                    {width: '80%'},
                    // selectedRadiologyTestColor === item.testId && {
                    //   backgroundColor: AppStyles.color.bluePrimary3,
                    //   borderColor: AppStyles.color.bluePrimary,
                    // },
                  ]}>
                  <Text style={style.firstitem}>{item?.testName}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    removeRadiologyLab(item?.testName);
                  }}
                  style={[
                    style.mapView,
                    {width: '17%', justifyContent: 'center'},
                  ]}>
                  <AntDesign
                    size={moderateScale(20)}
                    name={'delete'}
                    color={AppStyles.color.danger}
                  />
                </TouchableOpacity>
              </View>
            ))}

          <TouchableOpacity
            onPress={() => refRBSheetAddRadiologyTest.current.open()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: verticalScale(10),
              marginBottom: verticalScale(20),
            }}>
            <Feather
              name={'plus'}
              size={moderateScale(25)}
              color={AppStyles.color.bluePrimary}
            />
            <Text style={style.add}>Add Radiology Test</Text>
          </TouchableOpacity>
        </View>
        {/*  DOCTOR  NOTE  */}

        <View>
          <Text
            style={[
              style.medicalText,
              {
                fontSize: AppStyles.fontSize.HSmall,
              },
            ]}>
            Doctor Note
          </Text>

          <FormRemarks
            labelValue={drRemarks}
            onChangeText={val => setDrRemarks(val)}
            // label={'Enter note'}
            marginTop={-moderateScale(20)}
            height={moderateScale(100)}
            placeholderText={'Enter note'}
          />
        </View>
      </ScrollView>

      <View style={styles.buttonView}>
        <CustomButton
          title={'Back'}
          Width={wp(45)}
          onPress={() => {
            navigation.goBack();
          }}
          color={'white'}
          borderColor={AppStyles.color.greyoutline}
        />
        <CustomButton
          disabled={
            medicationDuplicate?.length == 0 &&
            lab?.length == 0 &&
            radiology?.length == 0
          }
          MarginL={scale(5)}
          onPress={() => {
            submission();
          }}
          title={'Confirm'}
          Width={wp(45)}
        />

        <RBSheet
          ref={refRBSheetEditMed}
          onClose={() => {
            setDurationTime(null);
            setSelectedFrequencies(null);
          }}
          height={'70%'}>
          <EditBSheet
            editTitle={'Edit Medicine'}
            medIconName={'pencil-outline'}
            medIconType={'MaterialCommunityIcons'}
            placeholderDropdDown={selectedMedication?.medicineName}
            placeholderDosage={selectedMedication?.dosageUnitName}
            placeholderRemarks={selectedMedication?.remarks}
            placeholderdurationNumber={durationNumber ? durationNumber : ''}
            placeholderdurationDays={durationUnit ? durationUnit : ''}
            wholeDuration={durationTime ? durationTime : durationUnit}
            onPressDuration={() => refRBSheetDurationTime.current.open()}
            selectedFrequencies={selectedFrequencies}
            placeholderDropdDownMedType={selectedMedication?.medicineType}
            onPressSave={() => {
              refRBSheetEditMed.current.close();
            }}
          />
        </RBSheet>

        <RBSheet
          ref={refRBSheetAddRadiologyTest}
          customStyles={{
            container: {
              borderTopLeftRadius: moderateScale(20),
              borderTopRightRadius: moderateScale(20),
              paddingTop: moderateScale(10),
              height: '70%',
            },
            draggableIcon: {
              backgroundColor: '#9EA2B3',
              width: '12%',
              height: '6%',
            },
          }}>
          <EditBSheet
            onPressTest={() => {
              refRBSheetAddRadiologyTest.current.close();
            }}
            editLabs={'true'}
            labsIconName={'plus'}
            radiologyAccess={'true'}
            labsIconType={'Feather'}
            testTitle={'Add Radiology Test'}
            placeholderDropdDown={'Search Radiology Test'}
            placeholderRemarks={'Enter here'}
            TestLabel={'Radiology Test'}
            medIconName={'radiology-box-outline'}
          />
        </RBSheet>

        <RBSheeet
          refRBSheet={refRBSheetEditRadiology}
          onClose={() => setSelectedRadiologyTestColor(null)}
          height={'70%'}>
          <EditBSheet
            editLabs={'true'}
            radiologyAccess={'true'}
            placeholderDropdDown={selectedRadiology?.testName}
            placeholderRemarks={selectedRadiology?.remarks}
            labsIconName={'pencil-outline'}
            labsIconType={'MaterialCommunityIcons'}
            TestLabel={selectedRadiology?.testName}
            testTitle={'Edit Radiology'}
            onPressTest={() => {
              refRBSheetEditRadiology.current.close();
            }}
            filled={{
              testName: selectedRadiology?.testName,
              remarks: selectedRadiology?.remarks,
              testId: selectedRadiology?.testId,
            }}
            radios={radiology}
            setRadios={setRadiology}
            disable={selectedRadiology !== null}
            medIconName={'radiology-box-outline'}
          />
        </RBSheeet>

        <RBSheeet
          refRBSheet={refRBSheetEditTest}
          onClose={() => setSelectedTestColor(null)}
          height={'70%'}>
          <EditBSheet
            editLabs={'true'}
            disable={selectedTest !== null}
            placeholderDropdDown={selectedTest?.testName}
            placeholderRemarks={selectedTest?.remarks}
            labsIconName={'pencil-outline'}
            labsIconType={'MaterialCommunityIcons'}
            testTitle={selectedTest?.testName}
            TestLabel={'Lab Test'}
            onPressTest={() => {
              console.log('lab');
              refRBSheetEditTest.current.close();
            }}
            filled={{
              testName: selectedTest?.testName,
              remarks: selectedTest?.remarks,
              testId: selectedTest?.testId,
            }}
            setlab={setlab}
            labs={lab}
            medIconName={'injection-syringe'}
          />
        </RBSheeet>

        <RBSheeet refRBSheet={refRBSheetRemoveMed} height={moderateScale(350)}>
          <UBsheet
            prompt={'true'}
            iconName={'delete'}
            IconType={'AntDesign'}
            iconBackgroundColor={{alignSelf: 'center'}}
            iconColor={'#B30000'}
            title={'Delete Medicine'}
            subtitle={'Are you sure want to delete medicine'}
            onPressCancel={() => refRBSheetRemoveMed.current.close()}
            onPressConfirm={() => {
              removeMedication(selectedMedication.medicineId);

              refRBSheetRemoveMed.current.close();
            }}
          />
        </RBSheeet>

        <RBSheeet
          refRBSheet={refRBSheetTest}
          onClose={() => setSelectedTestColor(null)}
          height={'45%'}>
          <UBsheet
            titleTestMed={selectedTest?.testName}
            remarks={selectedTest?.remarks}
            removeButton={() => {
              removeLabs(selectedTest?.testName);
              refRBSheetTest?.current.close();
            }}
            editButton={() => {
              refRBSheetTest.current.close();
              setTimeout(() => {
                refRBSheetEditTest.current.open();
              }, 200);
            }}
          />
        </RBSheeet>

        <RBSheeet refRBSheet={refRBSheetRadiology} height={moderateScale(370)}>
          <UBsheet
            titleTestMed={selectedRadiology?.testName}
            remarks={selectedRadiology?.remarks}
            removeButton={() => {
              removeRadiologyLab(selectedRadiology?.testName);
              refRBSheetRadiology.current.close();
            }}
            editButton={() => {
              refRBSheetRadiology.current.close();
              setTimeout(() => {
                refRBSheetEditRadiology.current?.open();
              }, 200);
            }}
          />
        </RBSheeet>
      </View>
    </View>
  );
};

export default Prescription;

const style = StyleSheet.create({
  mainView: {
    padding: AppStyles.globalPads.all,
    flex: 1,
    justifyContent: 'space-between',
  },

  upperView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
  },
  firstView: {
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
  mapView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginBottom: verticalScale(10),
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  firstitem: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
    marginBottom: verticalScale(2),
  },
  formula: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    marginBottom: verticalScale(2),
    color: AppStyles.color.placeholder,
  },
  add: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    marginLeft: scale(5),
  },
  testName: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    marginLeft: scale(12),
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

  durationText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  durationBox: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginBottom: verticalScale(10),
    marginHorizontal: AppStyles.globalPads.all,
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
  },
});
