import {Layout} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import Plus from '../../../assets/images/plus.svg';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import GenderComp from '../../../components/GenderRbSheet';
import SearchablePicker from '../../../components/SearchablePicker';
import FormInput from '../../../components/form';
import PhoneNumInput from '../../../components/phoneinput/index1';
import useGetPatientsSearch from '../../../hooks/searchInCreate';
import useRegisterAddAppointment from '../../../hooks/useRegisterAddAppointment';
import {
  setAppointData,
  setAppointmentFlag,
  setAppointmentFlagExist,
  setFlagNoti,
  setForConditions,
} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import BottomSheet from './AppointmentBT';
import {useIsFocused} from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet';
import moment from 'moment';
import {convertDuration} from '../../../utils/functions';
import AgeInput from '../../../components/AgeInput';
import {date} from 'yup';
import {ActivityIndicator} from 'react-native-paper';

const AddAppointments = ({navigation, route}) => {
  const {clinicDetails, appointData, index, role, appointFlag, flagNoti} =
    useSelector(state => state.auth);
  const dispatch = useDispatch();
  const api = useApi();
  const isfocus = useIsFocused();
  const refRBSheet = useRef();
  const genderRBref = useRef();
  const refRBSheet3 = useRef();

  const createPatient = useRegisterAddAppointment({
    onSuccess: () => {
      console.log('succss');
      setNotiData({
        title: 'Success',
        text: 'Patient is successfully added to the queue.',
        icon: 'check-bold',
        buttonText: 'Add More',
      });
      resetErrors();
      resetForm();
      setTimeout(() => {
        refRBSheet.current.open();
      }, 100);
    },
    onFailure: () => {
      console.log('failure');
      setNotiData({
        title: 'Error',
        text: 'Patient is already present in the queue',
        icon: 'exclamation-thick',
        buttonText: 'Retry',
      });
      setTimeout(() => {
        refRBSheet.current.open();
      }, 100);
    },
  });
  const SearchPatients = useGetPatientsSearch({
    cellNumber: createPatient.form.values.cellNumber
      .substring(4, 16)
      .split(' ')
      .join(''),
  });

  const [info, setInfo] = useState();
  const [count, setCount] = useState();
  const [open, setOpen] = useState();
  const [auto, setAuto] = useState(0);
  const [focus, setFocus] = useState();
  const [gender, setGender] = useState(null);
  const [flag, setFlag] = useState(false);
  const [ageInput, setAgeInput] = useState(null);
  const [selected, setSelected] = useState('Yrs');

  const [patientsList, setPatientsList] = useState([]);
  const [gameChanger, setGameChanger] = useState(false);
  const [patientId, setPatientId] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');

  //custom errors
  const [ageError, setAgeError] = useState('');
  const [phError, setphError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [genderError, setGenderError] = useState(false);
  const [feeError, setFeeError] = useState(false);
  const [notiData, setNotiData] = useState({});
  const [feeTypes, setFeeTypes] = useState([
    {
      serviceName: 'OPD',
      serviceFees:
        role == 'Doctor'
          ? clinicDetails[0]?.clinicFees
          : clinicDetails[index]?.clinicFees,
    },
  ]);
  const [addFeeTypes, setAddFeeTypes] = useState([]);
  const [newFeeTypess, setNewFeeeTypes] = useState();
  const [items, setItems] = useState([
    {
      label: 'Male',
      value: 'male',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Female',
      value: 'female',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
  ]);

  useEffect(() => {
    setNotiData(null);
  }, []);

  useEffect(() => {
    setGameChanger(false);
  }, [createPatient?.form?.values?.cellNumber]);

  useEffect(() => {
    if (auto != 0) {
      let data = {
        name: createPatient?.form?.values?.patientName,
        age: ageInput,
        genderr: createPatient?.form?.values?.gender,
        contact: createPatient?.form?.values?.cellNumber.toString(),
        flagg: info?.flagg,
        dateOfBirth: createPatient?.from?.values?.dateOfBirth,
        patientID: patientId ? patientId : null,
      };
      setInfo(data);
      dispatch(setAppointmentFlag(false));
      dispatch(setAppointData(data));
      console.log(data, 'plz check');
      dispatch(setForConditions(true));
      setTimeout(() => {
        refRBSheet3.current.open();
        // setFlag(false);
      }, 200);
    }
  }, [auto]);

  useEffect(() => {
    createPatient?.form?.setFieldValue('gender', '');
    createPatient?.form?.setFieldValue('age', null);
  }, [appointFlag]);

  useEffect(() => {
    if (flagNoti === 'Success1') {
      refRBSheet3.current.close();
      setNotiData({
        title: 'Success',
        text: 'Appointment is successfully added.',
        icon: 'check-bold',
        buttonText: 'Okay',
      });
      // createPatient?.form?.resetErrors();
      createPatient?.form?.resetForm();
      resetForm();
      setTimeout(() => {
        refRBSheet.current.open();
      }, 500);

      dispatch(setFlagNoti(null));
    }

    if (flagNoti === 'Error1') {
      refRBSheet3.current.close();
      setNotiData({
        title: 'Error',
        text: 'Error occured  while creating appointment. Please try again.',
        icon: 'exclamation-thick',
        buttonText: 'Okay',
      });
      // createPatient?.form?.resetErrors();
      // createPatient?.form?.resetForm();
      setTimeout(() => {
        refRBSheet.current.open();
      }, 500);
      setFlag(false);
      dispatch(setFlagNoti(null));
    }

    if (flagNoti === 'Delete Success') {
      refRBSheet3.current.close();
      setNotiData({
        title: 'Success',
        text: 'Appointment is successfully Deleted.',
        icon: 'check-bold',
        buttonText: 'Okay',
      });

      createPatient?.form?.resetForm();
      setFlag(false);
      setTimeout(() => {
        refRBSheet.current.open();
      }, 500);

      dispatch(setFlagNoti(null));
    }
  }, [flagNoti]);

  useEffect(() => {
    var ali = feeTypes.reduce((a, b) => a + b?.amount, 0);
    setCount(ali);
  }, [createPatient?.val]);

  useEffect(() => {
    console.log('call2ed', SearchPatients?.patients);
    if (SearchPatients?.patients?.length) {
      console.log(SearchPatients?.patients?.length, 'called2');
      search();
    }
  }, [SearchPatients?.patients]);

  useEffect(() => {
    if (phError === '' && createPatient.form.values.cellNumber) {
      SearchPatients.fetch(true);
    } else {
      setPatientsList([]);
      setFlag(false);
    }
  }, [phError, createPatient.form.values.cellNumber]);

  useEffect(() => {
    dispatch(setForConditions(true));
    getAddFees();
  }, []);

  useEffect(() => {
    if (feeTypes.length > 0) {
      setFeeError('');
    } else {
      setFeeError('Required');
    }
  }, [feeTypes]);

  useEffect(() => {
    FlagWork();
  }, [flag]);

  useEffect(() => {
    if (route?.params?.from === 'patientHistory') {
      fillForm(route?.params?.data);
      dispatch(setAppointData({...route?.params?.data}));
    }
  }, []);

  useEffect(() => {
    if (isfocus) {
      if (appointData) {
        fillForm(appointData);
      }
    }
  }, [isfocus]);

  const fillForm = data => {
    setTimeout(() => {
      refRBSheet3.current.open();
    }, 200);
    setInfo({
      name: data?.name,
      age: data?.age?.toString(),
      genderr: data?.genderr,
      contact: data?.contact?.toString(),
      flagg: info?.flagg,
      dateOfBirth: moment(data?.dateOfBirth)?.format('YYYY-MM-DD'),
      patientId: data?.patientId ? data?.patientId : null,
    });

    dispatch(setAppointmentFlag(false));
    dispatch(setForConditions(true));
  };

  const search = () => {
    const arr = SearchPatients?.patients?.filter(
      elem =>
        elem?.cellNumber ===
        createPatient.form.values.cellNumber
          .substring(0, 16)
          .split(' ')
          .join(''),
    );

    if (arr?.length && !phError) {
      setPatientsList(arr[0]?.patientsData);
      setFlag(true);
    } else {
      setPatientsList([]);
      setFlag(false);
    }
  };

  const updateState = (newCount, newFeeTypes) => {
    setCount(newCount);
    setNewFeeeTypes(newFeeTypes);
  };

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        setAddFeeTypes(res?.data?.body);
      })
      .catch(err => {
        console.log(err, 'errr2');
      });
  };

  const validateForm = () => {
    Keyboard.dismiss();

    let submit = true;
    if (!createPatient.form.values.cellNumber) {
      setphError('Required');
      submit = false;
    }
    if (phError) {
      submit = false;
    }
    if (!createPatient.form.values.patientName) {
      submit = false;
      setNameError('Required');
    }
    if (createPatient.form.errors.patientName) {
      submit = false;
    }

    if (!ageInput) {
      submit = false;
      setAgeError('Required');
    }
    if (ageError) {
      submit = false;
    }
    if (!gender) {
      submit = false;
      setGenderError('Required');
    }

    if (!submit) {
      return;
    }
    let data = {
      name: createPatient?.form?.values?.patientName,
      age: `${ageInput} ${selected}`,
      genderr: createPatient?.form?.values?.gender,
      contact: createPatient?.form?.values?.cellNumber,
      flagg: info?.flagg,
      dateOfBirth: createPatient?.form?.values?.dateOfBirth,
      patientID: patientId ? patientId : null,
    };
    setInfo(data);
    dispatch(setAppointData({...data}));

    dispatch(setAppointmentFlag(false));
    dispatch(setForConditions(true));
    refRBSheet3.current.open();
  };

  const resetErrors = () => {
    setphError('');
    setNameError('');
    setAgeError('');
    setGenderError('');
    setFeeError('');
  };

  const Magic = ({name, gender, age, id, email, dateOfBirth}) => {
    resetErrors();
    createPatient.form.setFieldValue('patientName', name);

    createPatient.form.setFieldValue('gender', gender);
    createPatient.form.setErrors('patientName', null);
    createPatient.form.setFieldValue('email', email);
    createPatient.form.setErrors('email', null);
    createPatient.form.setFieldValue(
      'dateOfBirth',
      moment(dateOfBirth)?.format('YYYY-MM-DD'),
    );
    const inputString = age;
    const numbers = inputString?.match(/\d+/g); // Regular expression to match digits
    setAgeInput(numbers?.toString());

    let dateObj = convertDuration(age);
    setSelected(dateObj);

    var a = {label: gender, value: gender};

    setGameChanger(true);
    setPatientId(Number(id));
    setGender(gender);

    if (flag === false) {
      createPatient.form.setFieldValue('patientName', '');
      setAgeInput(age?.toString());

      createPatient.form.setFieldValue('gender', gender);
      createPatient.form.setErrors('patientName', null);
    }

    dispatch(setAppointmentFlagExist(true));
    setAuto(auto + 1);
    setPatientsList(null);
  };

  const FlagWork = () => {
    if (flag === false) {
      createPatient.form.setFieldValue('patientName', '');

      setGender(null);
      setAgeInput('');

      createPatient.form.setFieldValue('gender', '');
      createPatient.form.setErrors('patientName', null);
    }
  };

  const resetForm = () => {
    createPatient.form.resetForm();
    setGender(null);
    setAgeInput('');
    setFeeTypes([
      {
        serviceName: 'OPD',
        serviceFees:
          role == 'Doctor'
            ? clinicDetails[0]?.clinicFees
            : clinicDetails[index]?.clinicFees,
      },
    ]);
    getAddFees();
    setCount(
      role == 'Doctor'
        ? clinicDetails[0]?.clinicFees
        : clinicDetails[index]?.clinicFees,
    );
    resetErrors();
    dispatch(setFlagNoti(null));
    refRBSheet.current.close();
  };

  const cancelFunc = () => {
    if (flag === false) {
      createPatient.form.setFieldValue('patientName', '');
    } else {
      setFlag(true);
      search();
    }
  };

  const deleteFunc = () => {
    console.log('succss');
    setNotiData({
      title: 'Delete Patient',
      text: `Are you sure you want to delete the patient ${createPatient.form.values.patientName} from records? This action cannot be undone.\n\nAny other patient data linked with the same number will remain in patient records.`,
      icon: 'trash-can-outline',
      buttonText: 'Confirm',
    });
    refRBSheet.current.open();
  };

  const Followup = () => {
    const handleDayPress = day => {
      setSelectedDate(day.dateString);
    };

    return (
      <View style={{flex: 1}}>
        <BottomSheet
          refRBSheet={refRBSheet3}
          onPressCancel={() => {
            if (route?.params?.from === 'patientHistory') {
              navigation.goBack();
            }
            dispatch(setAppointData(null));
            refRBSheet3.current.close();
          }}
          onsuccess={val => console.log(val, 'suc')}
          sTime={appointData?.dateObj?.startTime}
          eTime={appointData?.dateObj?.endTime}
          sDate={appointData?.dateObj?.startTime}
          markedDates={{
            [selectedDate]: {
              selected: true,
              disableTouchEvent: true,
              selectedDotColor: 'orange',
            },
          }}
          controll={false}
          info={info}
          onStateChange={updateState}
          onCalendarPress={handleDayPress}
          fee={feeTypes ? feeTypes : 'no'}
          addFee={addFeeTypes ? addFeeTypes : 'no'}
        />
      </View>
    );
  };

  const LinkPatient = () => {
    return (
      <View>
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={{
            paddingBottom: patientsList.length > 10 ? windowHeight * 0.4 : null,
          }}>
          <View
            style={[
              styles.LinkCon,
              {width: '90%', borderWidth: 1, borderColor: 'rgba(0,0,0,0.1)'},
            ]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                borderBottomWidth: 1,
                borderBottomColor: 'rgba(0,0,0,0.1)',
                marginHorizontal: moderateScale(15),
              }}
              onPress={() => {
                setFlag(false);
                setGameChanger(false);
              }}>
              <Plus width={moderateScale(18)} height={moderateScale(18)} />
              <Text
                style={[
                  styles.H2Blue,

                  {
                    marginLeft: moderateScale(13),
                    marginVertical: moderateScale(15),
                  },
                ]}>
                Link New Patient
              </Text>
            </TouchableOpacity>

            <FlatList
              data={patientsList}
              renderItem={({item, i}) => {
                let element = item;
                return (
                  <TouchableOpacity
                    key={i}
                    onPress={() => {
                      Keyboard.dismiss();
                      Magic({
                        name: element?.name,
                        age: element?.age,
                        gender: element?.gender,
                        id: element?.id,
                        email: element?.email,
                        dateOfBirth: element?.dateOfBirth,
                      });
                    }}
                    style={{
                      marginHorizontal: moderateScale(15),
                      paddingVertical: moderateScale(15),
                      borderBottomWidth: 0.5,
                      borderColor: 'rgba(0,0,0,0.1)',
                      flexDirection: 'row',
                    }}>
                    <View style={{width: '40%'}}>
                      <Text
                        style={[
                          styles.t1,
                          {
                            fontFamily: 'NotoSans-Regular',
                            fontSize: AppStyles.fontSize.normal,
                            paddingLeft: 0,
                          },
                        ]}>
                        {element?.name}
                      </Text>
                    </View>
                    <View style={{width: '35%', justifyContent: 'center'}}>
                      <Text
                        style={[
                          styles.t1,
                          {
                            fontFamily: 'NotoSans-Regular',
                            fontSize: AppStyles.fontSize.small,
                          },
                        ]}>
                        {element?.age}, {element?.gender === 'Male' ? 'M' : 'F'}
                      </Text>
                    </View>
                    <View style={{width: '25%'}}>
                      <Text
                        style={[
                          styles.t1,
                          {
                            color: AppStyles.color.bluePrimary,
                            fontSize: AppStyles.fontSize.normal,
                            alignSelf: 'flex-end',
                          },
                        ]}>
                        Select
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              }}
              keyExtractor={(elem, i) => i.toString()}
            />
            {/* {patientsList?.map((element, i) => {
              return (
                <TouchableOpacity
                  key={i}
                  onPress={() => {
                    Keyboard.dismiss();
                    Magic({
                      name: element.Name,
                      age: element.Age,
                      gender: element.Gender,
                      id: element.ID,
                    });
                  }}
                  style={{
                    // width: '90%',
                    marginHorizontal: moderateScale(15),
                    paddingVertical: moderateScale(15),
                    borderBottomWidth: 0.5,
                    borderColor: 'rgba(0,0,0,0.1)',
                    // margin: hp(1),
                    flexDirection: 'row',
                    // justifyContent: 'space-between',
                    // paddingBottom: 5,
                  }}>
                  <View style={{width: '40%'}}>
                    <Text
                      style={[
                        styles.t1,
                        {
                          fontFamily: 'NotoSans-Regular',
                          fontSize: AppStyles.fontSize.normal,
                          paddingLeft: 0,
                        },
                      ]}>
                      {element.Name}
                    </Text>
                  </View>
                  <View style={{width: '30%'}}>
                    <Text
                      style={[
                        styles.t1,
                        {
                          fontFamily: 'NotoSans-Regular',
                          fontSize: AppStyles.fontSize.normal,
                        },
                      ]}>
                      {element?.Age} Y, {element?.Gender === 'male' ? 'M' : 'F'}
                    </Text>
                  </View>
                  <View style={{width: '30%'}}>
                    <Text
                      style={[
                        styles.t1,
                        {
                          color: AppStyles.color.bluePrimary,
                          fontSize: AppStyles.fontSize.normal,
                          alignSelf: 'flex-end',
                        },
                      ]}>
                      Select
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })} */}
          </View>
        </ScrollView>
      </View>
    );
  };

  const Render = () => {
    return (
      <View>
        <FormInput
          labelValue={createPatient.form.values.patientName}
          label="Name"
          disableFlag={gameChanger ? true : false}
          screen={'addpatient'}
          required
          placeholderText={'Enter Name'}
          error={createPatient.form.errors.patientName}
          onChangeText={createPatient.form.handleChange('patientName')}
          rightIcon={true}
          deleteFunc={gameChanger ? deleteFunc : null}
          cancelFunc={cancelFunc}
          customError={nameError}
          // width={windowWidth * 0.9}
        />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}>
          <SearchablePicker
            width={wp(45)}
            required
            padL={AppStyles.globalPads.all}
            padR={0}
            searchable={false}
            data={items}
            labelP={gender ? gender : 'Select'}
            labelValue={gender}
            disableFlag={gameChanger ? true : false}
            label={'Gender'}
            onPress={() => {
              genderRBref.current.open();
            }}
            setOpen={() => {
              genderRBref.current.open();
            }}
            onChangeText={text => {
              genderRBref.current.close();
            }}
            error={genderError}
          />

          <AgeInput
            selected={selected}
            setSelected={setSelected}
            ageInput={ageInput}
            createPatient={createPatient}
            ageError={ageError}
            disableFlag={gameChanger}
            setAgeInput={setAgeInput}
            setAgeError={setAgeError}
          />

          {/* </View> */}
        </View>

        <FormInput
          labelValue={createPatient.form.values.email}
          label="Email"
          disableFlag={
            gameChanger && createPatient.form.values.email ? true : false
          }
          placeholderText={'Enter Name'}
          error={createPatient.form.errors.email}
          onChangeText={e => {
            createPatient.form.setFieldValue('email', e);
            createPatient.form.setErrors('email', '');
          }}

          // width={windowWidth * 0.9}
        />
      </View>
    );
  };

  return (
    <Layout>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom:
            patientsList?.length && flag && patientsList?.length > 12
              ? moderateScale(500)
              : moderateScale(80),
        }}>
        <View style={styles.container}>
          <PhoneNumInput
            required
            keyboardType={'numeric'}
            labelValue={createPatient.form.values.cellNumber}
            error={createPatient.form.errors.cellNumber}
            onChangeText={createPatient.form.handleChange('cellNumber')}
            label="Cell Number"
            setPhError={setphError}
            phError={phError}
            initialValue={
              !createPatient.form.values.cellNumber
                ? '+92'
                : createPatient.form.values.cellNumber
            }
            deleteFunc={() => {
              createPatient.form.setFieldValue('cellNumber', '');
              setphError('');
            }}
            focus={focus}
            setFocus={setFocus}
          />

          {patientsList?.length && flag ? (
            <LinkPatient />
          ) : SearchPatients?.loading ? (
            <View style={styles.loader}>
              <ActivityIndicator
                size={'small'}
                color={AppStyles.color.bluePrimary}
              />
            </View>
          ) : (
            Render()
          )}

          <View style={{alignItems: 'center', marginVertical: hp(5)}}>
            <TouchableOpacity style={[styles.button]} onPress={validateForm}>
              <Text
                style={[
                  styles.btnText,
                  {
                    fontSize: AppStyles.fontSize.normal,
                    overflow: 'visible',
                  },
                ]}>
                Next
              </Text>
            </TouchableOpacity>
          </View>
          {/* </ScrollView> */}
          <RBSheeet refRBSheet={genderRBref} height={moderateScale(350)}>
            <GenderComp
              gender={gender}
              onPress={item => {
                Keyboard.dismiss();
                setGender(item?.label);
                setGenderError('');
                createPatient.form.setFieldValue('gender', item?.value);
                genderRBref.current.close();
              }}
            />
          </RBSheeet>

          <RBSheet
            closeOnPressBack={false}
            closeOnPressMask={false}
            closeOnDragDown={false}
            ref={refRBSheet3}
            customStyles={{
              container: {
                borderTopRightRadius: moderateScale(20),
                borderTopLeftRadius: moderateScale(20),
                paddingTop: moderateScale(20),
                height: moderateScale(600),
              },
            }}>
            {/* {AliScreen()} */}
            <Followup />
          </RBSheet>
          <RBSheeet
            refRBSheet={refRBSheet}
            height={
              notiData?.title === 'Delete Patient'
                ? moderateScale(330)
                : moderateScale(270)
            }>
            <View>
              <View style={styles.notiView}>
                <View style={styles.notiIcon}>
                  <MaterialCommunityIcons
                    name={notiData?.icon}
                    size={moderateScale(20)}
                    color={AppStyles.color.bluePrimary}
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
                  {notiData?.title}
                </Text>
                <Text style={[styles.textSmall, styles.notiText]}>
                  {notiData?.text}
                </Text>
              </View>

              <View style={styles.buttonView}>
                <CustomButton
                  borderColor={AppStyles.color.greyoutline}
                  Width={windowWidth * 0.42}
                  textColor={AppStyles.color.bluePrimary}
                  align={'center'}
                  color={AppStyles.color.white}
                  onPress={() => {
                    dispatch(setFlagNoti(null));
                    refRBSheet.current.close();
                    notiData?.title !== 'Delete Patient'
                      ? navigation.goBack()
                      : null;
                  }}
                  title={'Back'}
                  fontSize={AppStyles.fontSize.normalSmall}
                />

                <CustomButton
                  MarginL={AppStyles.globalPads.all}
                  Width={windowWidth * 0.42}
                  align={'center'}
                  title={notiData?.buttonText}
                  onPress={resetForm}
                  fontSize={AppStyles.fontSize.normalSmall}
                />
              </View>
            </View>
          </RBSheeet>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default AddAppointments;
