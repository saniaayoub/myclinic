import {useIsFocused} from '@react-navigation/native';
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
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import Fontawesome5 from 'react-native-vector-icons/FontAwesome5';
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
import useCreatePatient from '../../../hooks/useCreatePatient';
import {setLoader} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import AgeInput from '../../../components/AgeInput';
import moment from 'moment';
import {convertDuration} from '../../../utils/functions';
import {ActivityIndicator} from 'react-native-paper';

const CreatePatient = ({navigation, route}) => {
  const dispatch = useDispatch();
  const api = useApi();
  const refRBSheet = useRef();
  const genderRBref = useRef();
  const isFocus = useIsFocused();

  const createPatient = useCreatePatient({
    onSuccess: () => {
      setNotiData({
        title: 'Success',
        text: 'Patient is successfully added to the queue.',
        icon: 'check-bold',
        buttonText: 'Add More',
      });
      resetErrors();
      resetForm();
      refRBSheet.current.open();
      setDisable(false);
    },
    onFailure: msg => {
      setNotiData({
        title: 'Error',
        text: msg,
        icon: 'exclamation-thick',
        buttonText: 'Retry',
      });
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
  const [count, setCount] = useState();
  const [open, setOpen] = useState();
  const [focus, setFocus] = useState();
  const [gender, setGender] = useState(null);
  const [flag, setFlag] = useState(false);
  const [ageInput, setAgeInput] = useState(null);
  const [selected, setSelected] = useState('Yrs');

  const {clinicDetails, index, role} = useSelector(state => state.auth);
  const [patientsList, setPatientsList] = useState([]);
  const [gameChanger, setGameChanger] = useState(false);
  const [patientId, setPatientId] = useState(null);
  const [disable, setDisable] = useState(false);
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

  //custom errors
  const [ageError, setAgeError] = useState('');
  const [phError, setphError] = useState(false);
  const [nameError, setNameError] = useState(false);

  const [genderError, setGenderError] = useState(false);
  const [feeError, setFeeError] = useState(false);
  const [notiData, setNotiData] = useState({});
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
    }
  }, [isFocus]);

  useEffect(() => {
    if (isFocus) {
      let amount = calculateTotal(feeTypes);
      setCount(amount?.toLocaleString());
      const serviceIds = feeTypes.flatMap(service => {
        // Check if serviceId is not null and count is a valid number
        return service.servFiceId !== null && service.count > 0
          ? Array(service.count).fill(service.serviceId)
          : [];
      });

      createPatient?.form?.setFieldValue('appliedFees', serviceIds);
    }
  }, [isFocus]);

  const calculateTotal = services => {
    return services.reduce((total, service) => {
      // Use 1 as the default count if not provided
      const count = service.count || 1;
      const itemTotal = service.serviceFees * count;
      return total + itemTotal;
    }, 0);
  };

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
    if (SearchPatients?.patients?.length) {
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

  const addPatient = () => {
    //check is opd true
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

  const setAppliedFee = item => {
    if (item?.serviceName !== 'OPD') {
      createPatient.form.setFieldValue('appliedFees', [
        ...createPatient?.form?.values?.appliedFees,
        item?.serviceId,
      ]);
    }
  };

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        setAddFeeTypes(res?.data?.body);
      })
      .catch(err => {
        console.log(err, 'errr');
        api.sessionTimeOut(err);
      });
  };

  const validateForm = () => {
    Keyboard.dismiss();
    let opd = false;
    let temp = [];
    let submit = true;

    setDisable(true);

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
    if (!feeTypes?.length) {
      submit = false;
      setFeeError('Required');
    }
    console.log('here1', createPatient.form.errors);
    if (createPatient.form.errors.email) {
      submit = false;
      console.log(
        'here12',
        createPatient.form.errors.email,
        createPatient.form.values,
      );
      return;
    }

    if (!submit) {
      setDisable(false);
      return;
    }
    console.log('here');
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
    createPatient.form.setFieldValue('patientName', name);
    createPatient.form.setFieldValue('email', email ? email : '');
    createPatient.form.setFieldValue(
      'dateOfBirth',
      moment(dateOfBirth)?.format('YYYY-MM-DD'),
    );
    const inputString = age;
    const numbers = inputString?.match(/\d+/g); // Regular expression to match digits
    setAgeInput(numbers?.toString());

    let dateObj = convertDuration(age);
    setSelected(dateObj);

    createPatient.form.setFieldValue('gender', gender);
    createPatient.form.setErrors('patientName', '');
    createPatient.form.setErrors('email', '');

    setGameChanger(true);
    setPatientId(Number(id));
    setGender(gender);
    if (flag === false) {
      createPatient.form.setFieldValue('patientName', '');
      setAgeInput(age.toString());
      createPatient.form.setFieldValue('gender', gender);
      createPatient.form.setErrors('patientName', '');
    }
    setTimeout(() => {
      console.log(createPatient.form.values, 'val');
    }, 3000);
    setPatientsList(null);
  };

  const FlagWork = () => {
    if (flag === false) {
      createPatient.form.setFieldValue('patientName', '');
      setGender(null);
      setAgeInput('');
      console.log(gender);
      createPatient.form.setFieldValue('gender', '');
      createPatient.form.setErrors('patientName', '');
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
    if (open) {
      refRBSheet.current.close();
    } else {
      refRBSheet.current.open();
    }
    // refRBSheet.current.close();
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
                    <Text style={[styles.textSmall, styles.feeText]}>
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
    console.log('succss');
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
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps={true}
            data={patientsList}
            renderItem={(elem, i) => {
              let element = elem?.item;
              return (
                <TouchableOpacity
                  key={i}
                  onPress={() => {
                    console.log(element);
                    Keyboard.dismiss();
                    Magic({
                      name: element.name,
                      age: element.age,
                      gender: element.gender,
                      id: element.id,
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
                      {element.name}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: '35%',
                      justifyContent: 'center',
                    }}>
                    <Text
                      style={[
                        styles.t1,
                        {
                          fontFamily: 'NotoSans-Regular',
                          fontSize: AppStyles.fontSize.small,
                          paddingLeft: moderateScale(10),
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
            keyExtractor={(elem, i) => {
              i.toString();
            }}
          />
          {/* {patientsList?.map((element, i) => {
              return (
                <TouchableOpacity
                  key={i}
                  onPress={() => {
                    console.log(element);
                    Keyboard.dismiss();
                    Magic({
                      name: element.name,
                      age: element.age,
                      gender: element.gender,
                      id: element.id,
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
                      {element.name}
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
                      {element?.age}, {element?.gender === 'male' ? 'M' : 'F'}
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
          {feeTypes.map((e, index) => {
            return (
              <View
                style={[
                  {
                    justifyContent: 'center',
                    alignItems: 'center',
                  },
                ]}>
                <View
                  // onPress={() => Alert.alert(e.feeName)}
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
                      <TouchableOpacity
                        onPress={() => remAdditionalFees(e, index)}>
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
                    {/* <Text style={[styles.textSmall,{color:AppStyles.color.bluePrimary}]}>  ({e.feeAmount})</Text> */}
                  </View>
                </View>
              </View>
            );
          })}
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
          {/* <FormInput
            keyboardType={'numeric'}
            labelValue={ageInput}
            label={'Age'}
            required
            padL={0}
            max={3}
            disableFlag={gameChanger ? true : false}
            width={wp(45)}
            placeholderText="Enter Age"
            error={ageError === 'Required' ? '' : ageError}
            customError={ageError}
            onChangeText={text => validateAge(text)}
          /> */}
          {/* </View> */}
        </View>

        <FormInput
          labelValue={createPatient.form.values.email}
          label="Email"
          disableFlag={
            gameChanger && createPatient.form.values.email ? true : false
          }
          placeholderText={'Enter Email'}
          error={createPatient.form.errors.email}
          onChangeText={e => {
            createPatient.form.setFieldValue('email', e);
            createPatient.form.setErrors('email', '');
            setDisable(false);
          }}

          // width={windowWidth * 0.9}
        />
      </View>
    );
  };

  return (
    // <Layout>
    <View
      style={{flex: 1, height: '100%', backgroundColor: AppStyles.color.white}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}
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
          <View style={styles.greyBorder}>
            <View style={[styles.row]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: moderateScale(10),
                }}>
                <View
                  style={{
                    backgroundColor: AppStyles.color.bluePrimary3,
                    paddingVertical: verticalScale(10),
                    paddingHorizontal: scale(10),
                    borderRadius: moderateScale(100),
                    marginRight: moderateScale(10),
                  }}>
                  <Fontawesome5
                    name={'stethoscope'}
                    color={AppStyles.color.bluePrimary}
                    size={moderateScale(20)}
                  />
                </View>
                <Text
                  style={[
                    styles.H2,
                    {
                      fontSize: AppStyles.fontSize.normal,
                      marginTop: 0,
                      marginBottom: 5,
                      paddingLeft: 0,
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
              </View>

              <Text
                style={[
                  styles.t1,
                  {
                    marginBottom: moderateScale(10),
                    fontSize: AppStyles.fontSize.normal,
                  },
                ]}>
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
                <View
                  style={[
                    styles.row,
                    {
                      marginTop: AppStyles.globalPads.all,
                      marginBottom: moderateScale(10),
                    },
                  ]}>
                  <Text
                    style={[
                      styles.H2,
                      {
                        fontSize: AppStyles.fontSize.normal,
                        marginBottom: moderateScale(5),
                        paddingLeft: 0,
                      },
                    ]}>
                    Include More
                  </Text>

                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('AddFee', {
                        func: setFeeTypes,
                        feeTypes: feeTypes,
                      });
                    }}>
                    <View
                      style={[
                        {
                          flexDirection: 'row',
                          marginLeft: AppStyles.globalPads.onlyLeft,
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                      ]}>
                      <Entypo
                        name={'plus'}
                        size={moderateScale(24)}
                        color={AppStyles.color.bluePrimary}
                        style={{marginTop: moderateScale(3)}}
                      />
                      <Text
                        style={[
                          {
                            // marginBottom: moderateScale(4),
                            fontSize: AppStyles.fontSize.normalSmall,
                            color: AppStyles.color.bluePrimary,
                            fontFamily: AppStyles.fontTypes.bold,
                          },
                        ]}>
                        Create New
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>

                <AddFees />
              </>
            ) : null}

            <View
              style={{
                marginTop: AppStyles.globalPads.all,
              }}>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('AddFee', {
                    func: setFeeTypes,

                    feeTypes: feeTypes,
                  });
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={[
                      styles.textSmall,
                      {
                        fontSize: AppStyles.fontSize.normalSmall,
                        color: AppStyles.color.bluePrimary,
                        fontFamily: AppStyles.fontTypes.bold,
                      },
                    ]}>
                    View All{' '}
                  </Text>
                  <Entypo
                    name={'chevron-right'}
                    size={moderateScale(18)}
                    color={AppStyles.color.bluePrimary}
                    style={{marginTop: moderateScale(3)}}
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <RBSheeet
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          refRBSheet={refRBSheet}>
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
        </RBSheeet>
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
      </ScrollView>

      <View
        style={{
          alignSelf: 'center',
          position: 'absolute',
          bottom: moderateScale(20),
        }}>
        <TouchableOpacity
          style={[styles.button]}
          onPress={validateForm}
          disabled={disable}>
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
    </View>
    // </Layout>
  );
};

export default CreatePatient;
