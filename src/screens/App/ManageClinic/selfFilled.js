import {useIsFocused} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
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
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import Plus from '../../../assets/images/plus.svg';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import CurrentPatient from '../../../components/CurrentPatient';
import GenderComp from '../../../components/GenderRbSheet';
import {PopUp} from '../../../components/Popup';
import SearchablePicker from '../../../components/SearchablePicker';
import Token from '../../../components/Token';
import FormInput from '../../../components/form';
import FormPass from '../../../components/formPass';
import PhoneNumInput from '../../../components/phoneinput/index1';
import useGetPatientsSearch from '../../../hooks/searchInCreate';
import useCreatePatient from '../../../hooks/useCreatePatient';
import useDoctorClinic from '../../../hooks/useDoctorClinic';
import useGetClinicDashboard from '../../../hooks/useGetClinicDashboard';
import {setLoader} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import Swiping from './Swipe2';
import AgeInput from '../../../components/AgeInput';
import {convertDuration} from '../../../utils/functions';
import moment from 'moment';
import {ActivityIndicator} from 'react-native-paper';

const SelfFilled = ({navigation, route}) => {
  const dispatch = useDispatch();
  const api = useApi();
  const refRBSheet = useRef();
  const doctorClinic = useDoctorClinic('current');

  const refRBSheet1 = useRef();
  const {clinicDetails, dashboardData, session, index, role, pin} = useSelector(
    state => state.auth,
  );
  const genderRBref = useRef();
  const isFocus = useIsFocused();
  const clinicDashboard = useGetClinicDashboard(session);

  const [successToken, setSuccessToken] = useState(false);
  const [tokenData, setTokenData] = useState(null);
  const [errorMsg, setErrormsg] = useState('');

  const createPatient = useCreatePatient({
    onSuccess: data => {
      console.log('succss', data, createPatient?.form?.values);
      setTokenData({
        token: data?.body?.tokenNumber,
        age: `${ageInput} ${selected}`,
        ...createPatient?.form?.values,
      });

      setSuccessToken(true);
      resetErrors();
      resetForm();

      setDisable(false);
    },
    onFailure: msg => {
      console.log('failure', msg);
      setErrormsg(msg);
      refRBSheet.current.open();
      setDisable(false);
    },
  });

  const SearchPatients = useGetPatientsSearch({
    cellNumber: createPatient.form.values.cellNumber
      .substring(4, 16)
      .split(' ')
      .join(''),
  });

  const [mode, setMode] = useState('Patients');
  const [count, setCount] = useState();
  const [type, setType] = useState();
  const [open, setOpen] = useState();
  const [focus, setFocus] = useState();
  const [gender, setGender] = useState(null);
  const [flag, setFlag] = useState(false);
  const [ageInput, setAgeInput] = useState(null);
  const [selected, setSelected] = useState('Yrs');

  const [patientsList, setPatientsList] = useState([]);
  const [gameChanger, setGameChanger] = useState(false);
  const [patientId, setPatientId] = useState(null);
  const [disable, setDisable] = useState(false);
  const [pass, setPass] = useState();
  const [addFeeTypes, setAddFeeTypes] = useState([]);
  const [feeTypes, setFeeTypes] = useState([
    {
      serviceName: 'OPD',
      serviceFees:
        role == 'Doctor'
          ? clinicDetails[0]?.clinicFees
          : clinicDetails[index]?.clinicFees,
    },
  ]);
  //custom errors
  const [ageError, setAgeError] = useState('');
  const [phError, setphError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [genderError, setGenderError] = useState(false);
  const [feeError, setFeeError] = useState(false);
  const [notiData, setNotiData] = useState({});
  const [queueDetails, setQueueDetails] = useState([]);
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
    if (isFocus) {
      doctorClinic.session.fetch();
      var amount = feeTypes.reduce((a, b) => a + b?.serviceFees, 0);

      setCount(amount);
      setAppliedFee(feeTypes);
    }
  }, [isFocus]);

  useEffect(() => {
    getQueue();
  }, [type]);

  useEffect(() => {
    var amount = feeTypes.reduce((a, b) => a + b?.serviceFees, 0);
    setCount(amount);
  }, [createPatient?.val]);

  useEffect(() => {
    setGameChanger(false);
  }, [createPatient?.form?.values?.cellNumber]);

  useEffect(() => {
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

  const getQueue = () => {
    dispatch(setLoader(true));
    api
      .getPatientQueue(clinicDetails[0]?.clinicId)
      .then(res => {
        const data = res?.data?.body;
        setQueueDetails(data);
        console.log('quuees', data);
      })
      .catch(error => {
        console.log(error, 'here1');
        setQueueDetails([]);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });

    dispatch(setLoader(false));
  };

  const search = () => {
    const arr = SearchPatients?.patients?.filter(
      elem =>
        elem?.CellNumber ===
        createPatient.form.values.cellNumber
          .substring(0, 16)
          .split(' ')
          .join(''),
    );

    if (arr?.length && !phError) {
      setPatientsList(arr[0]?.PatientsData);
      setFlag(true);
    } else {
      setPatientsList([]);
      setFlag(false);
    }
  };

  const setAppliedFee = item => {
    if (item?.serviceName !== 'OPD') {
      createPatient.form.setFieldValue('appliedFees', [
        ...createPatient?.form?.values?.appliedFees,
        item?.serviceId,
      ]);
    }
  };

  const addPatient = () => {
    let opd = true;
    let check = feeTypes.findIndex(e => e?.serviceName === 'OPD');
    if (check === -1) {
      opd = false;
    }

    createPatient.form.setFieldValue('isOpd', opd);

    if (createPatient.form.isValid) {
      dispatch(setLoader(true));
    }
    console.log(createPatient.form?.values, 'hii');
    setTimeout(() => {
      createPatient.form.handleSubmit();
    }, 500);
  };

  const remAdditionalFees = (item, index) => {
    Keyboard.dismiss();
    let temp = [];
    let temp2;

    if (item?.serviceName === 'OPD') {
      temp2 = item;
      setAddFeeTypes([temp2, ...addFeeTypes]);
    }
    temp = [...feeTypes];
    if (item?.count > 1) {
      temp[index].count = item?.count - 1;
    } else {
      temp.splice(index, 1);
    }
    console.log(item, temp);
    setFeeTypes([...temp]);

    let amount = calculateTotal(temp);
    setCount(amount?.toLocaleString());

    let array = [...createPatient?.form?.values?.appliedFees];
    if (array?.length && item?.serviceName !== 'OPD') {
      let index = array?.findIndex(e => e?.serviceId === item?.serviceId);
      array?.splice(index, 1);
    }
    createPatient.form.setFieldValue('appliedFees', array);
  };

  const calculateTotal = services => {
    return services.reduce((total, service) => {
      // Use 1 as the default count if not provided
      const count = service.count || 1;
      const itemTotal = service.serviceFees * count;
      return total + itemTotal;
    }, 0);
  };

  const addAdditionalFees = item => {
    Keyboard.dismiss();
    let temp = [];
    if (item?.serviceName === 'OPD') {
      temp = addFeeTypes.filter(e => e?.serviceName !== 'OPD');
      setAddFeeTypes(temp);
      setFeeTypes([item, ...feeTypes]);
    } else {
      let index = feeTypes.findIndex(e => e?.serviceId === item?.serviceId);
      if (index != -1) {
        let temp = [...feeTypes];
        temp[index].count = temp[index].count + 1;
        setFeeTypes(temp);

        let amount = calculateTotal(temp);
        setCount(amount?.toLocaleString());
      } else {
        setFeeTypes([...feeTypes, {...item, count: 1}]);
        let amount = calculateTotal([...feeTypes, {...item, count: 1}]);
        setCount(amount?.toLocaleString());
      }
    }
    setAppliedFee(item);
  };

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        console.log(res, 'addfee');
        setAddFeeTypes(res?.data?.body);
      })
      .catch(err => {
        console.log(err, 'errr');
        api.sessionTimeOut(err);
      });
  };

  const validateForm = () => {
    // console.log('erer');
    Keyboard.dismiss();
    let opd = false;
    let temp = [];
    let submit = true;

    setDisable(true);
    // validations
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
    console.log(ageInput);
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
    if (createPatient.form.errors.email) {
      submit = false;
      return;
    }
    if (!feeTypes?.length) {
      submit = false;
      setFeeError('Required');
    }
    if (!submit) {
      setDisable(false);
      return;
    }

    feeTypes?.forEach(e => {
      if (e?.serviceFees === 'OPD') {
        opd = true;
      }
    });
    let filterd = feeTypes?.filter(e => e?.serviceName !== 'OPD');
    temp = filterd.flatMap(service =>
      service.serviceId !== null
        ? Array(service.count).fill(service.serviceId)
        : [],
    );
    gameChanger
      ? createPatient.addPatientQueue({
          patientID: patientId,
          temp: temp,
          opd: opd,
        })
      : addPatient();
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
    setAgeInput(age.toString());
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

    setGameChanger(true);
    setPatientId(Number(id));
    setGender(gender);

    if (flag === false) {
      setAgeInput(age.toString());
      createPatient.form.setFieldValue('patientName', '');
      createPatient.form.setErrors('patientName', null);
      createPatient.form.setFieldValue('gender', gender);
    }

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
    setSelected('Yrs');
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
    if (open === true) {
      refRBSheet.current.close();
    } else if (open === false) {
      refRBSheet.current.open();
    }
  };

  const AddFees = ({}) => {
    return (
      <View style={{marginLeft: AppStyles.globalPads.all}}>
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          showsHorizontalScrollIndicator={false}
          horizontal>
          {addFeeTypes?.map(e => {
            return (
              <View>
                <TouchableOpacity
                  onPress={() => {
                    addAdditionalFees(e);
                  }}
                  style={[{justifyContent: 'center', alignContent: 'center'}]}>
                  <View style={styles.fee}>
                    <Text
                      style={[
                        styles.textSmall,
                        {
                          fontFamily: AppStyles.fontTypes.bold,
                          color: AppStyles.color.placeholder,
                          verticalAlign: 'middle',
                          textAlign: 'center',
                        },
                      ]}>
                      {' '}
                      {e?.serviceName}
                    </Text>
                    <Text
                      style={[
                        styles.textSmall,
                        {
                          fontFamily: AppStyles.fontTypes.bold,
                          color: AppStyles.color.placeholder,
                        },
                      ]}>
                      {' '}
                      ({e?.serviceFees.toLocaleString()})
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  const cancelFunc = () => {
    setFlag(true);
    search();
    createPatient.form.setFieldValue('patientName', '');
  };

  const deleteFunc = () => {
    setNotiData({
      title: 'Delete Patient',
      text: `Are you sure you want to delete the patient ${createPatient.form.values.patientName} from records? This action cannot be undone.\n\nAny other patient data linked with the same number will remain in patient records.`,
      icon: 'trash-can-outline',
      buttonText: 'Confirm',
    });
    refRBSheet.current.open();
  };

  const LinkPatient = () => {
    return (
      <View>
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={{
            paddingBottom: patientsList.length > 10 ? windowHeight * 0.3 : null,
          }}>
          <View
            style={[
              styles.LinkCon,
              {width: '90%', borderWidth: 1, borderColor: 'rgba(0,0,0,0.1)'},
            ]}>
            <TouchableOpacity
              style={{
                borderBottomWidth: 1,
                alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'center',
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

            {patientsList?.map(element => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    Keyboard.dismiss();
                    Magic({
                      name: element.patientName,
                      age: element.age,
                      gender: element.gender,
                      id: element.patientId,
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
                      {element.patientName}
                    </Text>
                  </View>
                  <View style={{width: '35%', justifyContent: 'center'}}>
                    <Text
                      style={[
                        styles.t1,
                        {
                          fontFamily: 'NotoSans-Regular',
                          fontSize: AppStyles.fontSize.normal,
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
            })}
          </View>
        </ScrollView>
      </View>
    );
  };

  const Fees = ({}) => {
    return (
      <View style={{marginLeft: AppStyles.globalPads.all}}>
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          showsHorizontalScrollIndicator={false}
          horizontal>
          {feeTypes.map((e, i) => {
            return (
              <View
                style={[
                  {
                    justifyContent: 'center',
                    alignItems: 'center',
                  },
                ]}>
                <View
                  style={[{justifyContent: 'center', alignItems: 'center'}]}>
                  <View
                    style={{
                      borderRadius: moderateScale(25),
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: AppStyles.color.bluePrimary3,

                      paddingVertical: moderateScale(5),
                      paddingHorizontal: wp(3),
                      margin: moderateScale(5),
                    }}>
                    <Text
                      style={[
                        styles.textSmall,
                        {
                          fontFamily: AppStyles.fontTypes.bold,
                          color: AppStyles.color.bluePrimary,
                          verticalAlign: 'middle',
                          textAlignVertical: 'center',
                        },
                      ]}>
                      {' '}
                      {e?.serviceName} ({e?.serviceFees?.toLocaleString()})
                      {e?.count > 1 ? ` x${e?.count?.toLocaleString()}` : null}
                    </Text>
                    <View
                      style={{
                        alignSelf: 'center',
                        marginLeft: moderateScale(10),
                      }}>
                      <TouchableOpacity onPress={() => remAdditionalFees(e, i)}>
                        {e?.count > 1 ? (
                          <Entypo
                            name={'circle-with-minus'}
                            color={AppStyles.color.bluePrimary}
                            size={moderateScale(20)}
                            solid
                          />
                        ) : (
                          <Entypo
                            name={'circle-with-cross'}
                            color={AppStyles.color.bluePrimary}
                            size={moderateScale(20)}
                            solid
                          />
                        )}
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  const Verification = () => {
    console.log(pin, pass, 'pin');
    if (pin === pass) {
      if (type === 'back') {
        navigation.reset({
          index: 0,
          routes: [{name: 'Settings'}],
        });

        setPass('');
        refRBSheet1.current.close();
      }
      if (type === 'queue') {
        setMode('queue');
        getQueue();
        setPass('');
        refRBSheet1.current.close();
      }
      if (type === 'Patients') {
        setMode('Patients');
        setPass('');
        refRBSheet1.current.close();
      }
    } else {
      Alert.alert('Pin Not Verified');
    }
  };

  const Back = () => {
    return (
      <View>
        <FormPass
          max={4}
          align={'center'}
          label={'Enter Pin'}
          labelValue={pass}
          onChangeText={val => setPass(val)}
          placeholderText={'****'}
          keyboardType={'numeric'}
          // secureTextEntry={true}
        />
        <View
          style={[
            {
              flexDirection: 'row',
              width: wp(90),
              marginTop: hp(3),
              alignSelf: 'center',
              justifyContent: 'center',
              // marginTop: AppStyles.globalPads.all,
            },
          ]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            onPress={() => refRBSheet1.current.close()}
            align={'center'}
            color={AppStyles.color.white}
            title={'Cancel'}
          />
          <CustomButton
            onPress={() => Verification()}
            MarginL={AppStyles.globalPads.all}
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Confirm'}
          />
        </View>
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
            setDisable(false);
          }}
        />
      </View>
    );
  };
  const Display = () => {
    return (
      <View style={styles.container}>
        <View style={{paddingHorizontal: moderateScale(20)}}>
          <CurrentPatient
            tokenNo={`${
              doctorClinic?.queue?.currentPatient?.tokenNumber ?? 0
            } / ${dashboardData?.dashboard[0]?.totalPatients}`}
            title={'Current Patient'}
            type={'walkin'}
          />
        </View>

        {successToken ? (
          <Token data={tokenData} setSuccessToken={setSuccessToken} />
        ) : (
          <>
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
              <View
                style={{
                  width: '100%',
                  height: '30%',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <ActivityIndicator
                  size={'small'}
                  color={AppStyles.color.bluePrimary}
                />
              </View>
            ) : (
              Render()
            )}

            <View
              style={{
                flexDirection: 'row',
                marginTop: AppStyles.globalPads.all,
                justifyContent: 'space-between',
                marginRight: moderateScale(20),
              }}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.normal,
                    marginTop: 0,
                    marginBottom: 5,
                  },
                ]}>
                Service(s)
                <Text
                  style={[
                    styles.H2,
                    {
                      color: AppStyles.color.danger,
                      fontSize: AppStyles.fontSize.normal,
                      paddingLeft: 0,
                    },
                  ]}>
                  {' '}
                  *
                </Text>
              </Text>

              <Text style={[styles.t1, {fontSize: AppStyles.fontSize.normal}]}>
                Rs.
                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily: AppStyles.fontTypes.semiBold,
                      fontSize: AppStyles.fontSize.normal,
                      color: AppStyles.color.bluePrimary,
                    },
                  ]}>
                  {' '}
                  {count?.toLocaleString()}
                </Text>
              </Text>
            </View>

            <Fees />
            {feeError ? (
              <Text
                style={[styles.errorText, {marginLeft: windowWidth * 0.06}]}>
                Required
              </Text>
            ) : null}
            {addFeeTypes?.length ? (
              <>
                <Text
                  style={[
                    styles.H2,
                    {
                      fontSize: AppStyles.fontSize.normal,
                      marginTop: AppStyles.globalPads.all,
                      marginBottom: moderateScale(5),
                    },
                  ]}>
                  Additional Fee
                </Text>
                <AddFees />
              </>
            ) : null}

            <View
              style={{
                alignItems: 'center',
                marginVertical: hp(5),
              }}>
              <TouchableOpacity
                style={[styles.button]}
                onPress={validateForm}
                // disabled={disable}
              >
                <Text
                  style={[
                    styles.btnText,
                    {
                      fontSize: AppStyles.fontSize.normal,
                      overflow: 'visible',
                    },
                  ]}>
                  Add Patient
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    );
  };

  const Header = () => {
    return (
      <View
        style={[
          {
            backgroundColor: AppStyles.color.bluePrimary,
            minHeight: moderateScale(35),
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingRight: moderateScale(20),
          },
        ]}>
        <View style={{padding: moderateScale(10), width: '16%'}}></View>
        <View style={{justifyContent: 'center'}}>
          <Text
            style={{
              color: AppStyles.color.white,
              fontFamily: AppStyles.fontTypes.semiBold,
              fontSize: AppStyles.fontSize.normal,
              justifyContent: 'space-between',
            }}>
            {successToken ? 'Token Generation' : 'Walk In Patients'}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            refRBSheet1.current.open();
            setType('back');
          }}
          style={[
            styles.notiIcon,
            {
              width: moderateScale(40),
              height: moderateScale(40),
              borderRadius: moderateScale(20),
            },
          ]}>
          <Feather
            name={'users'}
            size={moderateScale(20)}
            color={AppStyles.color.bluePrimary}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Layout>
      <Header />
      <View
        style={{
          flexDirection: 'row',
          marginTop: moderateScale(5),
        }}>
        {/* <View style={[(PatientType===0)? styles.selected:styles.Notselected]}> */}

        <TouchableOpacity
          onPress={() => {
            setType('Patients');
            refRBSheet1.current.open();
          }}
          style={[mode === 'Patients' ? styles.selected : styles.Notselected]}>
          <Text
            style={[
              styles.t1,
              {
                textAlign: 'center',
                marginLeft: 0,
                color:
                  mode === 'Patients'
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder,
                fontFamily:
                  mode === 'Patients'
                    ? AppStyles.fontTypes.bold
                    : AppStyles.fontTypes.regular,
              },
            ]}>
            Patients
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setType('queue');
            setOpen(null);
            refRBSheet1.current.open();
          }}
          style={[mode === 'queue' ? styles.selected : styles.Notselected]}>
          <Text
            style={[
              styles.t1,
              {
                textAlign: 'center',
                marginLeft: 0,
                color:
                  mode === 'queue'
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder,
                fontFamily:
                  mode === 'queue'
                    ? AppStyles.fontTypes.bold
                    : AppStyles.fontTypes.regular,
              },
            ]}>
            Queue
          </Text>
        </TouchableOpacity>
        {/* </View> */}
      </View>
      {mode === 'queue' ? (
        <View
          style={{
            height: '100%',
            // paddingBottom: moderateScale(200),
          }}>
          {queueDetails?.length > 0 ? (
            <Swiping gameChanger={true} data={queueDetails} />
          ) : (
            <Text
              style={[
                styles.t1,
                {
                  justifyContent: 'center',
                  alignSelf: 'center',
                  color: AppStyles.color.placeholder,
                  marginVertical: moderateScale(60),
                  width: windowWidth * 0.6,
                  textAlign: 'center',
                },
              ]}>
              No patient is in the queue at the moment
            </Text>
          )}
        </View>
      ) : mode === 'Patients' ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={{paddingBottom: moderateScale(150)}}>
          {Display()}
        </ScrollView>
      ) : null}
      <RBSheeet
        refRBSheet={refRBSheet}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        height={moderateScale(260)}>
        {PopUp({
          refRBSheet: refRBSheet,
          title: 'Error',
          icon: 'exclamation-thick',
          btnText: 'Okay',
          description: errorMsg,
          function: () => {
            refRBSheet?.current?.close();
          },
        })}
      </RBSheeet>
      <RBSheeet refRBSheet={genderRBref} height={moderateScale(350)}>
        <GenderComp
          gender={gender}
          onPress={item => {
            Keyboard.dismiss();
            genderRBref.current.close();
            setGender(item?.label);
            setGenderError('');
            createPatient.form.setFieldValue('gender', item?.value);
          }}
        />
      </RBSheeet>

      <RBSheeet refRBSheet={refRBSheet1} height={moderateScale(240)}>
        {Back(() => {})}
      </RBSheeet>
    </Layout>
  );
};

export default SelfFilled;
