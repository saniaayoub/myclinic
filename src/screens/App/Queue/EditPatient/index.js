import {Layout} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {moderateScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import {useDispatch, useSelector} from 'react-redux';
import styles from '../../../../GlobalStyles';
import {useApi} from '../../../../api';
import CustomButton from '../../../../components/Button';
import SearchablePicker from '../../../../components/SearchablePicker';
import FormInput from '../../../../components/form';
import PhoneNumInput from '../../../../components/phoneinput/index1';
import useEditPatient from '../../../../hooks/useEditPatient';
import getDoctorClinicId from '../../../../utils/getDoctorClinicId';
import RBSheet from 'react-native-raw-bottom-sheet';
import {windowHeight, windowWidth} from '../../../../utils/Dimensions';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import arraysEqual from '../../../../utils/arrayMatch';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {useIsFocused} from '@react-navigation/native';
import {setLoader} from '../../../../redux/actions';
import {GenderRBSheet} from '../../ManageClinic/createPatient';
import {List} from 'react-native-paper';
import Services from './Services';
import {AppStyles} from '../../../../AppStyles';
import ConfirmationSheet from '../ConfirmationSheet';

const EditPatient1 = ({navigation, route}) => {
  const data = route?.params?.data;
  const {
    totalVisits,
    patientOPDDetail,
    patientId,
    patientName,
    age,
    gender,
    queueId,
    cellNumber,
    gmrNo,
  } = data;

  const {clinicDetails, role, index, rbsheetRef} = useSelector(
    state => state.auth,
  );
  const refRBSheet = useRef();
  const genderRBSheet = useRef();
  const isFocus = useIsFocused();
  const dispatch = useDispatch();

  const editPatient = useEditPatient({
    onSuccess: () => {
      console.log('succss');
      setNotiData({
        title: 'Success',
        text: 'Patient info is successfully updated',
        icon: 'check-bold',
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
  const [rbText, setRbText] = useState('');
  const [rbTitle, setRbTitle] = useState('');
  const [rbPatient, setRbPatient] = useState('');

  const [feeTypes, setFeeTypes] = useState([]);
  const [numofVisits, setNumOfVisits] = useState(totalVisits);

  const [selectedFee, setSelectedFee] = useState(patientOPDDetail);
  const [unSelectedFee, setUnSelectedFee] = useState(null);

  const [items, setItems] = useState([
    {label: 'Male', value: 'male'},
    {label: 'Female', value: 'female'},
  ]);

  //custom errors
  const [nameError, setNameError] = useState(false);
  const [feeError, setFeeError] = useState(false);
  const [ageError, setAgeError] = useState('');
  const [genderError, setGenderError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  useEffect(() => {
    getAddFees();
  }, []);

  useEffect(() => {
    editPatient.form.setFieldValue('patientID', patientId);
    editPatient.form.setFieldValue('patientName', patientName);
    editPatient.form.setFieldValue('age', age);
    editPatient.form.setFieldValue('gender', gender);
  }, []);

  useEffect(() => {
    var a = JSON.parse(BillItemsList);
    var amount = a.reduce((a, b) => a + b?.Amount, 0);
    console.log(amount);
    setCount(amount);
  }, []);

  useEffect(() => {
    if (isFocus && feeTypes?.length) {
      setAppliedFee(feeTypes);
      // feeChangeDetect();
    }
  }, [isFocus]);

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
    console.log(typeof Age, typeof editPatient.form.values.age);
    if (
      editPatient.form.values.patientName === PatientName &&
      editPatient.form.values.gender === Gender &&
      editPatient.form.values.age === Age
    ) {
      // Alert.alert('hi');
      setSave(false);
      feeChangeDetect();
    } else {
      setSave(true);
    }
  };

  const setAppliedFee = feeTypes => {
    let temp = [];
    let total = 0;
    console.log(feeTypes, count);
    feeTypes?.forEach(e => {
      if (e?.Description !== 'OPD') {
        temp.push(e?.additionalFeeID);
      }
      e?.Amount
        ? (total = total + Number(e?.Amount))
        : (total = total + Number(e?.amount));
    });

    setCount(total);
    editPatient.form.setFieldValue('appliedFees', temp);
  };

  const feeChangeDetect = () => {
    let temp = JSON.parse(BillItemsList);
    if (arraysEqual(temp, feeTypes)) {
      setSave(false);
      setSaveFee(false);
    } else {
      console.log(save);
      setSave(true);
      setSaveFee(true);
    }
  };

  //age validation
  const validateAge = text => {
    // setAgeInput(text);
    editPatient.form.setFieldValue('age', text);
    var validNumber = new RegExp(/^-?\d+$/); // for comma
    if (Number(text) < 0 || Number(text) === 0) {
      setAgeError('Age must be greater than 0');
    } else if (validNumber.test(text)) {
      // } else if (text) {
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

  const selectFeeHandler = item => {
    const updatedFee = unSelectedFee.filter(elem => elem !== item);
    setUnSelectedFee(updatedFee);
    setSelectedFee(prev => [...prev, item]);
  };

  const unselectFeeHandler = item => {
    const updatedFee = selectedFee.filter(elem => elem !== item);
    setSelectedFee(updatedFee);
    setUnSelectedFee(prev => [...prev, item]);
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
    if (!editPatient.form.values.age) {
      setAgeError('Required');
      submit = false;
    }
    if (ageError) {
      submit = false;
    }
    if (!submit) {
      return;
    }

    feeTypes?.forEach(e => {
      if (e?.Description === 'OPD') {
        opd = true;
      } else {
        temp.push(e?.additionalFeeID);
      }
    });

    let body = {
      clinicID: doctorClinicID,
      queueID: QueueID,
      isOpd: opd,
      appliedFees: temp,
    };

    console.log(body);
    dispatch(setLoader(true));
    if (saveFee) {
      api
        .editPatientQueuFees(body)
        .then(res => {
          if (numofVisits !== 1) {
            setNotiData({
              title: 'Success',
              text: 'Patient fee is successfully updated',
              icon: 'exclamation-thick',
              buttonText: 'Re-edit',
            });
            refRBSheet.current.open();
          }
          if (numofVisits === 1) {
            console.log('form edit');
            editPatient.form.handleSubmit();
          }
          dispatch(setLoader(false));
        })
        .catch(err => {
          console.log('patient', err);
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
      if (numofVisits === 1) {
        console.log('form edit');
        editPatient.form.handleSubmit();
      }
    }
    // console.log('form edit', editPatient.form.values);

    // if (numofVisits === 1) {
    //   console.log('form edit');
    //   editPatient.form.handleSubmit();
    // }
  };

  const deleteRBSheetFunc = () => {
    refRBSheet.current.open();
    setRbTitle('Delete Patient');
    setRbText(
      `Are you sure you want to delete the patient ${editPatient.form.values.patientName} from records? This action cannot be undone.\n\nAny other patient data linked with the same number will remain in patient records.`,
    );
    setRbPatient(editPatient.form.values);
  };
  const deleteFunc = () => {
    console.log('Delete Function');
  };

  const getAddFees = () => {
    api
      .getAdditionalFees(false)
      .then(res => {
        if (BillItemsList) {
          let temp = JSON.parse(BillItemsList);
          let filteredArray = res?.data?.body?.filter(
            obj1 =>
              !temp?.some(
                obj2 =>
                  obj2?.additionalFeeID == obj1?.additionalFeeID ||
                  obj2?.AdditionalFeeID == obj1?.additionalFeeID,
              ),
          );
          console.log('ad fl', filteredArray);
          setUnSelectedFee(filteredArray);
          // setAddFeeTypes(filteredArray);
          setFeeTypes(temp);

          let check = false;

          temp.map(e => {
            if (e?.Description == 'OPD') {
              check = true;
            }
          });

          if (!check) {
            setUnSelectedFee([
              {
                Description: 'OPD',
                Amount:
                  role == 'Doctor'
                    ? clinicDetails[0]?.clinicFees
                    : clinicDetails[index]?.clinicFees,
              },
              ...filteredArray,
            ]);
          }
        }
      })
      .catch(err => {
        console.log(err, 'errr');
      });
  };

  const RenderForm = () => {
    return (
      <View>
        <FormInput
          disableFlag={true}
          label="EMR Number"
          required
          placeholderText={'EMR Number'}
          customError={nameError}
          initialValue={EMRNumber}
          keyboardType={'numeric'}
          labelValue={EMRNumber}
          // onChangeText={editPatient.form.handleChange('EMRNumber')}
          // error={editPatient.form.errors?.EMRNumber}
        />
        <PhoneNumInput
          keyboardType={'numeric'}
          label="Cell Number"
          placeholderText="xxx xxx xxxx"
          required
          disableFlag={true}
          initialValue={CellNumber}
          labelValue={CellNumber}
          // onChangeText={editPatient.form.handleChange('cellNumber')}
          // error={editPatient.form.errors.cellNumber}
          // max={signin.form.values.cellNumber.length === 10 ? 12 : 10}
        />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}>
          <FormInput
            disableFlag={numofVisits === 1 ? false : true}
            labelValue={
              editPatient.form.values.patientName
              // ? editPatient.form.values.patientName
              // : route?.params?.data?.PatientName
            }
            label="First Name"
            required
            value={editPatient.form.values.patientName}
            placeholderText={'First Name'}
            error={editPatient.form.errors.firstName}
            onChangeText={editPatient.form.handleChange('firstName')}
            // rightIcon={true}
            // deleteFunc={deleteFunc}
            // cancelFunc={() => {
            //   numofVisits === 1
            //     ? editPatient.form.setFieldValue('firstName', '')
            //     : null;
            // }}
            customError={nameError}
            padR={0}
            width={wp(50)}
          />
          <FormInput
            disableFlag={numofVisits === 1 ? false : true}
            labelValue={
              editPatient.form.values.patientName
              // ? editPatient.form.values.patientName
              // : route?.params?.data?.PatientName
            }
            label="Last Name"
            required
            value={editPatient.form.values.lastName}
            placeholderText={'Last Name'}
            error={editPatient.form.errors.lastName}
            onChangeText={editPatient.form.handleChange('lastName')}
            // rightIcon={true}
            deleteFunc={deleteRBSheetFunc}
            cancelFunc={() => {
              numofVisits === 1
                ? editPatient.form.setFieldValue('lastName', '')
                : null;
            }}
            customError={nameError}
            padL={0}
            width={wp(45)}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}>
          <SearchablePicker
            disableFlag={numofVisits === 1 ? false : true}
            width={wp(45)}
            required
            // padL={AppStyles.globalPads.all}
            // padR={0}
            searchable={false}
            data={items}
            labelP={gender ? gender : 'Select'}
            labelValue={gender ? gender : editPatient?.form?.values?.gender}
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
          <FormInput
            disableFlag={numofVisits === 1 ? false : true}
            labelValue={editPatient.form.values.age.toString()}
            value={editPatient.form.values.age.toString()}
            label={'Age'}
            placeholderText={'Enter Age'}
            keyboardType={'numeric'}
            error={ageError === 'Required' ? '' : ageError}
            required
            max={3}
            customError={ageError}
            onChangeText={text => validateAge(text)}
            padL={0}
            // padR={AppStyles.globalPads.all}
            width={wp(45)}
            // error={editPatient.form.errors.age}
          />
        </View>
        <FormInput
          disableFlag={numofVisits === 1 ? false : true}
          labelValue={
            editPatient.form.values.email
            // ? editPatient.form.values.patientName
            // : route?.params?.data?.PatientName
          }
          label="Email"
          required
          value={editPatient.form.values.email}
          placeholderText={'Email'}
          error={editPatient.form.errors.email}
          onChangeText={editPatient.form.handleChange('email')}
          customError={emailError}
        />
      </View>
    );
  };

  return (
    <Layout>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{paddingBottom: moderateScale(400)}}>
        <View style={styles.container}>
          <RenderForm />
          <Services
            selectedFee={selectedFee}
            unSelectedFee={unSelectedFee}
            selectFeeHandler={selectFeeHandler}
            unselectFeeHandler={unselectFeeHandler}
          />
          <View style={{alignItems: 'center', marginTop: 25}}>
            <CustomButton
              onPress={updateDetails}
              title={save ? 'Save' : 'Cancel'}
            />
          </View>
        </View>
      </ScrollView>
      <ConfirmationSheet
        refRBSheet={refRBSheet}
        rbText={rbText}
        rbTitle={rbTitle}
        rbFunc={deleteFunc}
        name={rbPatient?.PatientName}
      />

      <RBSheet
        ref={refOkayRBSheet}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height: moderateScale(250),
          },
        }}>
        <View
          style={[
            {
              backgroundColor: AppStyles.color.white,
              alignItems: 'center',
              width: widthPercentageToDP(100),
              alignSelf: 'baseline',
            },
          ]}>
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(48 / 2),
              backgroundColor: AppStyles.color.greenSuccess,
              width: moderateScale(48),
              height: moderateScale(48),
              justifyContent: 'center',
              marginVertical: moderateScale(5),
            }}>
            <MaterialCommunityIcons
              name={'check-outline'}
              size={moderateScale(24)}
              color={AppStyles.color.greenOutline}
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
            Patient Deleted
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
            {`${name} is deleted from the records.`}
          </Text>
        </View>
        <View style={[styles.buttonView, {gap: 10}]}>
          <CustomButton
            Width={windowWidth * 0.42}
            borderColor={AppStyles.color.greyoutline}
            align={'center'}
            color={AppStyles.color.white}
            onPress={() => {
              refOkayRBSheet.current.close();
            }}
            title={'Okay'}
          />
        </View>
      </RBSheet>
      <GenderRBSheet
        genderRBref={genderRBSheet}
        createPatient={editPatient}
        setGender={setGender}
        setGenderError={setGenderError}
      />
    </Layout>
  );
};

export default EditPatient1;
