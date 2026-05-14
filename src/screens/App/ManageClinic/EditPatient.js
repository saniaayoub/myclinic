import {useIsFocused} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {Keyboard, Text, TouchableOpacity, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import GenderComp from '../../../components/GenderRbSheet';
import SearchablePicker from '../../../components/SearchablePicker';
import FormInput from '../../../components/form';
import PhoneNumInput from '../../../components/phoneinput/index1';
import useEditPatient from '../../../hooks/useEditPatient';
import {setLoader} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import arraysEqual from '../../../utils/arrayMatch';
import getDoctorClinicId from '../../../utils/getDoctorClinicId';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {convertDuration} from '../../../utils/functions';
import AgeInput from '../../../components/AgeInput';
import moment from 'moment';

const EditPatient = ({navigation, route}) => {
  const {
    totalVisits,
    patientOPDDetail,
    patientId,
    patientName,
    dateOfBirth,
    age,
    gender,
    opdId,
    cellNumber,
    email,
  } = route?.params?.data;

  const {clinicDetails, role, index, rbsheetRef} = useSelector(
    state => state.auth,
  );
  const refRBSheet = useRef();
  const genderRBSheet = useRef();
  const isFocus = useIsFocused();
  const dispatch = useDispatch();
  console.log(addFeeTypes, feeTypes, 'abbccc');
  const editPatient = useEditPatient({
    onSuccess: () => {
      console.log('succss');
      setNotiData({
        title: 'Success',
        text: 'Patient info is successfully updated',
        icon: 'check-outline',
        buttonText: 'Re-edit',
      });
      refRBSheet.current.open();
    },
    onFailure: msg => {
      console.log('failure');
      setNotiData({
        title: 'Error',
        text: msg,
        icon: 'exclamation-thick',
        buttonText: 'Retry',
      });
      refRBSheet.current.open();
    },
  });

  const api = useApi();
  const doctorClinicID = getDoctorClinicId(clinicDetails, index, role);

  const [notiData, setNotiData] = useState({});
  const [genderr, setGender] = useState(gender);
  const [count, setCount] = useState();
  const [save, setSave] = useState(false);
  const [saveFee, setSaveFee] = useState(false);
  const [ageInput, setAgeInput] = useState(null);
  const [selected, setSelected] = useState('Yrs');
  const [feeTypes, setFeeTypes] = useState([]);
  const [addFeeTypes, setAddFeeTypes] = useState([]);
  const [numofVisits, setNumOfVisits] = useState(totalVisits);
  const [items, setItems] = useState([
    {label: 'Male', value: 'male'},
    {label: 'Female', value: 'female'},
  ]);

  //custom errors
  const [nameError, setNameError] = useState(false);
  const [feeError, setFeeError] = useState(false);
  const [ageError, setAgeError] = useState('');
  const [genderError, setGenderError] = useState(false);

  useEffect(() => {
    getAddFees();
  }, []);

  useEffect(() => {
    editPatient.form.setFieldValue('patientID', patientId);
    editPatient.form.setFieldValue('patientName', patientName);
    // editPatient.form.setFieldValue('age', age);
    editPatient.form.setFieldValue(
      'dateOfBirth',
      moment(dateOfBirth)?.format('YYYY-MM-DD'),
    );
    const inputString = age;
    const numbers = inputString?.match(/\d+/g); // Regular expression to match digits
    setAgeInput(numbers?.toString());

    let dateObj = convertDuration(age);
    setSelected(dateObj);

    editPatient.form.setFieldValue('gender', gender);
    editPatient.form.setFieldValue('email', email ? email : '');
  }, []);

  useEffect(() => {
    if (isFocus) {
      let amount = calculateTotal(feeTypes);
      setCount(amount?.toLocaleString());
    }
  }, [isFocus, feeTypes]);

  // check if fee empty
  useEffect(() => {
    if (feeTypes.length > 0) {
      setFeeError('');
    } else {
      setFeeError('Required');
    }
  }, [feeTypes]);

  //detect change for save and cancel
  useEffect(() => {
    feeChangeDetect();
  }, [feeTypes]);

  useEffect(() => {
    changeDetect();
  }, [editPatient.form.values]);

  const changeDetect = () => {
    console.log(typeof age, typeof editPatient.form.values.age);
    if (
      editPatient.form.values.patientName === patientName &&
      editPatient.form.values.gender === gender &&
      editPatient.form.values.age === age
    ) {
      // Alert.alert('hi');
      setSave(false);
      feeChangeDetect();
    } else {
      setSave(true);
    }
  };

  const feeChangeDetect = () => {
    let temp = [...patientOPDDetail];
    if (arraysEqual(temp, feeTypes)) {
      setSave(false);
      setSaveFee(false);
    } else {
      console.log(arraysEqual(temp, feeTypes), 'd');
      setSave(true);
      setSaveFee(true);
    }
  };

  //age validation
  const validateAge = text => {
    editPatient.form.setFieldValue('age', text);
    var validNumber = new RegExp(/^-?\d+$/); // for comma
    if (Number(text) < 0 || Number(text) === 0) {
      setAgeError('Age must be greater than 0');
    } else if (validNumber.test(text)) {
      if (Number(text) > 110 || Number(text) === 110) {
        setAgeError('Age is surpassed');
      } else {
        setAgeError('');
      }
    } else {
      if (!text) {
        setAgeError('Required');
      } else {
        setAgeError('Incorrect Age');
      }
    }
  };

  const updateDetails = () => {
    Keyboard.dismiss();
    let opd = false;
    let temp = [];
    let submit = true;
    if (!save) {
      navigation.goBack();
      return;
    }
    if (feeError) {
      submit = false;
    }
    if (!editPatient.form.values.patientName) {
      setNameError('Required');
      submit = false;
    }
    if (!editPatient.form.values.dateOfBirth) {
      setAgeError('Required');
      submit = false;
    }
    if (ageError) {
      submit = false;
    }
    console.log(
      editPatient.form.errors,
      editPatient.form.errors?.email,
      saveFee,
      numofVisits,
      'abc',
    );
    if (editPatient.form.errors?.email) {
      submit = false;
    }
    if (!submit) {
      return;
    }
    console.log(feeTypes, 'here');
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
      opdId: opdId,
      isOpd: opd,
      appliedFees: temp,
    };

    // console.log(body);
    dispatch(setLoader(true));
    if (saveFee) {
      api
        .editPatientQueuFees(body)
        .then(res => {
          if (numofVisits > 0) {
            setNotiData({
              title: 'Success',
              text: 'Patient fee is successfully updated',
              icon: 'check-outline',
              buttonText: 'Re-edit',
            });
            refRBSheet.current.open();
          }
          if (numofVisits === 0) {
            editPatient.form.handleSubmit();
          }
          dispatch(setLoader(false));
        })
        .catch(err => {
          refRBSheet.current.open();
          setNotiData({
            title: 'Error',
            text: err?.response?.data?.header?.msg,
            icon: 'exclamation-thick',
            buttonText: 'Retry',
          });
          api.sessionTimeOut(err);
          dispatch(setLoader(false));
        });
    } else {
      if (numofVisits === 0) {
        editPatient.form.handleSubmit();
      }
    }
  };

  const deleteFunc = () => {
    refRBSheet.current.open();

    setNotiData({
      title: 'Delete Patient',
      text: `Are you sure you want to delete the patient ${editPatient.form.values.patientName} from records? This action cannot be undone.\n\nAny other patient data linked with the same number will remain in patient records.`,
      icon: 'trash-can-outline',
      buttonText: 'Confirm',
    });
  };

  const groupAndCountServices = services => {
    const serviceMap = new Map();

    services.forEach(service => {
      const key = service.serviceId + '-' + service.serviceName; // Unique key for grouping
      if (serviceMap.has(key)) {
        // Increment count if the service already exists
        const existingService = serviceMap.get(key);
        existingService.count += 1;
      } else {
        // Add new service with count = 1
        serviceMap.set(key, {...service, count: 1});
      }
    });

    // Convert map values to an array and modify the result based on conditions
    return Array.from(serviceMap.values()).map(service => {
      if (service.serviceName === 'OPD') {
        delete service.count; // Remove count for OPD
      }
      return service;
    });
  };

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        if (patientOPDDetail) {
          let temp = [...patientOPDDetail];

          const groupedServices = groupAndCountServices(temp);
          console.log(groupedServices, 'find');
          setFeeTypes(groupedServices);

          // let filteredArray = res?.data?.body?.filter(
          //   obj1 =>
          //     !temp?.some(
          //       obj2 => obj2?.serviceId == obj1?.serviceId,
          //       // ||
          //       // obj2?.AdditionalFeeID == obj1?.additionalFeeID,
          //     ),
          // );
          // console.log('add', filteredArray);
          // setFeeTypes(temp);

          let check = false;
          temp.map(e => {
            if (e?.serviceName == 'OPD') {
              check = true;
            }
          });

          if (!check) {
            setAddFeeTypes([
              {
                serviceName: 'OPD',
                serviceFees:
                  role == 'Doctor'
                    ? clinicDetails[0]?.clinicFees
                    : clinicDetails[index]?.clinicFees,
              },
              ...res?.data?.body,
            ]);
          } else {
            setAddFeeTypes(res?.data?.body);
          }
        }
      })
      .catch(err => {
        console.log(err, 'errr');
      });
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
    // setAppliedFee(item);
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

    let amount = calculateTotal([...temp]);
    setCount(amount?.toLocaleString());
    // let array = [...createPatient?.form?.values?.appliedFees];
    // if (array?.length && item?.serviceName !== 'OPD') {
    //   let index = array?.findIndex(e => e?.serviceId === item?.serviceId);
    //   array?.splice(index, 1);
    // }
    // createPatient.form.setFieldValue('appliedFees', array);
  };

  const calculateTotal = services => {
    return services?.reduce((total, service) => {
      // Use 1 as the default count if not provided
      const count = service.count || 1;
      const itemTotal = service.serviceFees * count;
      return total + itemTotal;
    }, 0);
  };

  const Fees = ({}) => {
    return (
      <View style={{marginLeft: AppStyles.globalPads.all}}>
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          showsHorizontalScrollIndicator={false}
          horizontal>
          {filterServices(addFeeTypes, feeTypes)?.map((e, index) => {
            return (
              <View
                key={e?.serviceId}
                style={[{justifyContent: 'center', alignItems: 'center'}]}>
                <View
                  style={[{justifyContent: 'center', alignItems: 'center'}]}>
                  <View
                    style={{
                      borderRadius: 25,
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: AppStyles.color.bluePrimary3,
                      height: hp(4.5),
                      paddingVertical: 5,
                      paddingHorizontal: wp(3),
                      margin: 5,
                    }}>
                    {/* <Octicons
                      name={'check'}
                      size={25}
                      color={AppStyles.color.bluePrimary}
                    /> */}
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

  const filterServices = (existingServices, newServices) => {
    const existingIds = new Set(
      existingServices?.map(service => service?.serviceId),
    );

    return newServices?.filter(
      service =>
        service?.serviceId === null ||
        (service?.serviceId && existingIds?.has(service.serviceId)),
    );
  };
  const AddFees = ({}) => {
    return (
      <View style={{marginLeft: AppStyles.globalPads.all}}>
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          showsHorizontalScrollIndicator={false}
          horizontal>
          {addFeeTypes?.length &&
            addFeeTypes?.map((e, i) => {
              return (
                <View key={i}>
                  <TouchableOpacity
                    onPress={() => {
                      addAdditionalFees(e);
                    }}
                    style={[
                      {justifyContent: 'center', alignContent: 'center'},
                    ]}>
                    <View
                      style={{
                        borderRadius: 25,
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: AppStyles.color.white,
                        paddingVertical: 4,
                        borderWidth: 0.5,
                        borderColor: AppStyles.color.placeholder,
                        // height: hp(4.5),
                        justifyContent: 'center',
                        paddingHorizontal: wp(3),
                        margin: 5,
                      }}>
                      {/* <Octicons
                      name={'plus'}
                      size={25}
                      color={AppStyles.color.placeholder}
                    /> */}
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
                        ({e?.serviceFees?.toLocaleString()})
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

  const Render = () => {
    return (
      <View>
        <FormInput
          disableFlag={numofVisits > 0 ? true : false}
          labelValue={
            editPatient.form.values.patientName
            // ? editPatient.form.values.patientName
            // : route?.params?.data?.PatientName
          }
          label="Name"
          required
          value={patientName}
          // value={editPatient.form.values.patientName}
          placeholderText={'Enter Name'}
          error={editPatient.form.errors.patientName}
          onChangeText={editPatient.form.handleChange('patientName')}
          rightIcon={true}
          deleteFunc={deleteFunc}
          cancelFunc={() => {
            numofVisits > 0
              ? null
              : editPatient.form.setFieldValue('patientName', '');
          }}
          customError={nameError}
        />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}>
          <SearchablePicker
            disableFlag={numofVisits > 0 ? true : false}
            width={wp(45)}
            required
            padL={AppStyles.globalPads.all}
            padR={0}
            searchable={false}
            data={items}
            labelP={genderr ? genderr : 'Select'}
            labelValue={genderr ? genderr : editPatient?.form?.values?.gender}
            label={'Gender'}
            onPress={() => {
              genderRBSheet.current.open();
            }}
            setOpen={() => {
              genderRBSheet.current.open();
            }}
            onChangeText={text => {
              genderRBSheet.current.close();
            }}
            error={genderError}
          />
          {/* <FormInput
            disableFlag={numofVisits > 0 ? true : false}
            labelValue={editPatient.form.values.age?.toString()}
            value={editPatient.form.values.age?.toString()}
            label={'Age'}
            required
            keyboardType={'numeric'}
            padL={0}
            max={3}
            error={ageError === 'Required' ? '' : ageError}
            customError={ageError}
            onChangeText={text => validateAge(text)}
            width={wp(45)}
            placeholderText={'Enter Age'}
            // error={editPatient.form.errors.age}
          /> */}

          <AgeInput
            selected={selected}
            setSelected={setSelected}
            ageInput={ageInput}
            createPatient={editPatient}
            ageError={ageError}
            disableFlag={numofVisits > 0 ? true : false}
            validateAge={validateAge}
            setAgeInput={setAgeInput}
            setAgeError={setAgeError}
          />
          {/* <FormHalfPicker
              required
              label={'Gender'}
              labelValue={createPatient.form.values.gender}
              placeholderText={'Select'}
              onChangeText={val =>
               { console.log(val,'genendnnder')
               createPatient.form.setFieldValue('gender', val)}
              }
              // width={win}
              width={wp(45)}
            /> */}
        </View>
        {/* <Text style={styles.H2}>Age </Text> */}
        <FormInput
          disableFlag={numofVisits > 0 ? true : false}
          labelValue={editPatient.form.values.email}
          label="Email"
          placeholderText={'Enter Email'}
          error={editPatient.form.errors.email}
          onChangeText={e => {
            editPatient.form.setFieldValue('email', e);
            editPatient.form.setErrors('email', '');
          }}

          // width={windowWidth * 0.9}
        />
        {/* </View> */}
      </View>
    );
  };

  return (
    <Layout>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{paddingBottom: moderateScale(50)}}>
        <View style={styles.container}>
          <PhoneNumInput
            placeholderText="xxx xxx xxxx"
            // max={signin.form.values.cellNumber.length === 10 ? 12 : 10}
            required
            keyboardType={'numeric'}
            labelValue={cellNumber}
            error={editPatient.form.errors.cellNumber}
            onChangeText={editPatient.form.handleChange('cellNumber')}
            label="Cell Number"
            initialValue={cellNumber}
            // error="hahah"
            disableFlag={true}
          />

          {Render()}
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
                  <FontAwesome5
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
                      marginBottom: moderateScale(5),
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

            {feeTypes?.length > 0 ? <Fees /> : null}
            {feeError ? (
              <Text
                style={[styles.errorText, {marginLeft: windowWidth * 0.06}]}>
                Required
              </Text>
            ) : null}
            {addFeeTypes?.length ? (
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
            ) : null}
            {addFeeTypes?.length > 0 ? <AddFees /> : null}
            {role === 'Doctor' ? (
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
                      style={{
                        fontSize: AppStyles.fontSize.normalSmall,
                        color: AppStyles.color.bluePrimary,
                        fontFamily: AppStyles.fontTypes.bold,
                      }}>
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
            ) : null}
          </View>

          <View style={{alignItems: 'center', marginTop: 25}}>
            <CustomButton
              onPress={updateDetails}
              title={save ? 'Save' : 'Cancel'}
            />
          </View>
        </View>
      </ScrollView>
      <RBSheeet
        refRBSheet={refRBSheet}
        height={
          notiData?.title === 'Delete Patient'
            ? moderateScale(330)
            : moderateScale(250)
        }>
        <View>
          <View>
            <View
              style={[
                {
                  backgroundColor: AppStyles.color.white,
                  alignItems: 'center',
                  width: '100%',
                  alignSelf: 'baseline',
                },
              ]}>
              <View
                style={{
                  alignItems: 'center',
                  borderRadius: moderateScale(48) / 2,
                  backgroundColor: AppStyles.color.bluePrimary3,
                  minWidth: moderateScale(48),
                  minHeight: moderateScale(48),
                  justifyContent: 'center',
                  marginVertical: moderateScale(8),
                }}>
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
              <Text
                style={[
                  styles.textSmall,
                  {
                    fontSize: AppStyles.fontSize.normalSmall,
                    paddingHorizontal: AppStyles.globalPads.all,
                    paddingTop: moderateScale(10),
                    paddingBottom: moderateScale(15),
                    color: AppStyles.color.placeholder,
                    alignItems: 'flex-start',
                    lineHeight: moderateScale(20),
                  },
                ]}>
                {notiData?.text}
              </Text>
            </View>

            <View
              style={[
                {
                  flexDirection: 'row',
                  width: '90%',
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: moderateScale(5),
                },
              ]}>
              <CustomButton
                borderColor={AppStyles.color.greyoutline}
                Width={windowWidth * 0.42}
                textColor={AppStyles.color.bluePrimary}
                align={'center'}
                color={AppStyles.color.white}
                onPress={() => {
                  refRBSheet?.current?.close();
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
                onPress={() => {
                  refRBSheet.current.close();
                }}
                fontSize={AppStyles.fontSize.normalSmall}
              />
            </View>
          </View>
        </View>
      </RBSheeet>

      <RBSheeet refRBSheet={genderRBSheet} height={moderateScale(350)}>
        <GenderComp
          gender={gender}
          onPress={item => {
            Keyboard.dismiss();
            setGender(item?.label);
            setGenderError('');
            editPatient.form.setFieldValue('gender', item?.value);
            genderRBSheet.current.close();
          }}
        />
      </RBSheeet>
    </Layout>
  );
};

export default EditPatient;
