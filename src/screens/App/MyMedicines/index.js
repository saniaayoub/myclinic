import {CheckBox, Layout} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import Loader from '../../../components/Loader';
import FormInput from '../../../components/form';
import useAddFee from '../../../hooks/useAddFee';
import useEditAddFee from '../../../hooks/useEditAddFee';
import {setAppointData, setLoader} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import RBSheeet from '../../../components/BottomSheet';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import DropdownComponent from '../../../components/SearchableDropdown';
import { validation } from '../../../api/customtest';

const MyMedicines = ({navigation, route}) => {
  const dispatch = useDispatch();
  const refRBSheet = useRef();
  const api = useApi();
  const fromAppoint = route?.params?.from === 'appointment';
  const fromEdit = route?.params?.from === 'EditPatient';
  const {loader, role, index, appointData, clinicDetails} = useSelector(
    state => state.auth,
  );
 
  const [addFeeList, setAddFeeList] = useState([]);
  const [data, setData] = useState({});
  const [type, setType] = useState('');
  const [desError, setDesError] = useState('');
  const [amountErr, setAmountError] = useState('');
  const [heading, setHeading] = useState('');
  const [notiData, setNotiData] = useState({});
  const [disable, setDisable] = useState(false);
  const [mymedications, setMyMedications] = useState([]);
  const getData = async () => {
    console.log('getData called');
    await api
      .getDoctorMedicine({
        pageNumber: 1,
        pageSize: 1000,
        search: '',
        totalRowsCount: 100,
      })
      .then(res => {
        setMyMedications(res?.data?.body?.data?.medicines);
        console.log(res, 'medicines');
      })
      .catch(err => {
        console.log(err, 'errr');
        api.sessionTimeOut(err);
      });
  };
  useEffect(() => {
    getData();
  }, []);
  const [id, setId] = useState('');
  const deleteMedicine=async()=>{
    await api.deleteMedicine({
      medicineId:id
    })
    .then(res=>{
      validation({
        response:res?.data,
        onResCode200:()=>{
          getData()
          refRBSheet?.current?.close()
        }
      })
    })


  }
  // const handleSearchQueryChangeType = query => {
  //   setSearchQueryType(query);

  //   const filtered = medicineType.filter(item =>
  //     item.label.toLowerCase().includes(query.toLowerCase()),
  //   );

  //   setFilteredMedicationsType(filtered);
  // };
  // const addSubmit = async () => {
  //   let res = await api
  //     .addMedicines({
  //       medicineType: searchQueryType,
  //       medicineName: medicineName,
  //       dosageUnitQuantity: dosageUnitName,
  //     })
  //     .then(resp => {
  //       console.log(resp.data, 'add Medicine Function',resp);
  //     });
  //     // console.log()
  // };
  
  const hasTrueValue = addFeeList.some(obj => obj.checked === true);
  const AddMedicines = ({edit, item}) => {
    const medicineType = [
      {label: 'Capsule', value: '1'},
      {label: 'Cream', value: '2'},
      {label: 'Drop', value: '3'},
      {label: 'Dry Suspension', value: '4'},
      {label: 'Elixir', value: '5'},
      {label: 'Emulgel', value: '6'},
      {label: 'Inhaler', value: '7'},
      {label: 'Gel', value: '8'},
      {label: 'IM', value: '9'},
      {label: 'Infusion', value: '10'},
      {label: 'Injectable', value: '11'},
      {label: 'Injection', value: '12'},
      {label: 'IV', value: '13'},
      {label: 'Jelly', value: '14'},
      {label: 'Liquid', value: '15'},
      {label: 'Lotion', value: '16'},
      {label: 'Mouthwash Solution', value: '17'},
      {label: 'Nebulizer', value: '18'},
      {label: 'Ointment', value: '19'},
      {label: 'Oral', value: '20'},
      {label: 'Oral Gel', value: '21'},
      {label: 'Oral Solution', value: '22'},
      {label: 'Powder', value: '23'},
      {label: 'Sachet', value: '24'},
      {label: 'Softgel Capsule', value: '25'},
      {label: 'Solution', value: '26'},
      {label: 'Suppository', value: '27'},
      {label: 'Suspension', value: '28'},
      {label: 'Syrup', value: '29'},
      {label: 'Tablet', value: '30'},
      {label: 'Transdermal Patch', value: '31'},
      {label: 'Implant', value: '32'},
      {label: 'Patches', value: '33'},
      {label: 'Spray', value: '34'},
      {label: 'Mixture', value: '35'},
      {label: 'Toothpaste', value: '36'},
    ];
    const [medicationsType, setMedicationsType] = useState(
      [].concat(medicineType),
    );
    const [filteredMedicationsType, setFilteredMedicationsType] =
      useState(medicationsType);
      const handleSearchQueryChange = (query = '') => {
        const trimmedQuery = query.trim().toLowerCase();
        setSearchQueryType(query);
      
        if (trimmedQuery === '') {
          setFilteredMedicationsType(medicineType);
          return;
        }
      
        const filtered = medicineType.filter(item => {
          const label = item?.label?.toLowerCase() || '';
          return label.includes(trimmedQuery);
        });
      
        setFilteredMedicationsType(filtered);
      };
      
    

    const [medicineName, setMedicineName] = useState('');
    const [dosageUnitName, setDosageUnitName] = useState('');
    const [searchQueryType, setSearchQueryType] = useState('');
    const editSubmit = async () => {
      let res = await api
        .updateMedicines({
          medicineId: 1,
          medicineType: searchQueryType,
          medicineName: medicineName,
          dosageUnitQuantity: dosageUnitName,
        })
        .then(resp => {
          console.log(resp.data, 'edit Medicine Function', resp);
        });
      // console.log()
    };
    const addSubmit = async () => {
      // Basic validation: check if any required field is missing
      if (!searchQueryType || !medicineName ) {
        console.warn('Please fill in all required fields.');
        // If using React Native, you can show an alert or toast instead:
        Alert.alert('Missing Fields', 'Please fill in all required fields.');
        return;
      }
    
      try {
        const res = await api.addMedicines({
          medicineType: searchQueryType,
          medicineName: medicineName,
          dosageUnitQuantity: dosageUnitName,
        });
    
        console.log(res.data, 'add Medicine Function', res);
    validation({response:res?.data,

      onResCode200:()=>{
        getData()
        addMedRef?.current?.close();
      }
    })
        // Optionally: reset form or show success message
        // Example: showToast('Medicine added successfully!', 'success');
        // setSearchQueryType('');
        // setMedicineName('');
        // setDosageUnitName('');
    
      } catch (error) {
        console.error('Error adding medicine:', error);
        // Optional: showToast('Something went wrong. Please try again.', 'error');
      }
    };
    
    return (
      <View style={[]}>
        <View style={{alignSelf: 'center', alignItems: 'center'}}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'pill'}
              size={25}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text
            style={[
              styles.H1,
              {
                fontSize: AppStyles.fontSize.normal,
                paddingLeft: moderateScale(4),
              },
            ]}>
            Add Medicine{' '}
          </Text>
        </View>
        <View>
          <View style={[{paddingHorizontal: moderateScale(15)}]}>
            <DropdownComponent
              searchQuery={searchQueryType}
              handleSearchQueryChange={handleSearchQueryChange}
              isEditable={true}
              
              filteredMedications={
                filteredMedicationsType
              }
              onPress={value => {
                if (value?.medicineType) {
                  setSearchQueryType(value?.medicineType);
                } else {
                  setSearchQueryType(value?.label);
                }
              }}
              
              placeholder={'Select Medicine Type'}
              label={'Medicine Type'}
            />
          </View>
          <FormInput
            labelValue={medicineName}
            onChangeText={val => {
              setMedicineName(val);
            }}
            label={'Medicine Name'}
            required={true}
            placeholderText={'Medicine Name'}
            
          />
          <FormInput
            labelValue={dosageUnitName}
            onChangeText={val => {
              setDosageUnitName(val);
            }}
            label={'Dosage Unit'}
            placeholderText={'e.g. 20 mg'}
          />
          <View
            style={[
              {
                flexDirection: 'row',
                flex: 1,
                justifyContent: 'space-between',
                marginHorizontal: moderateScale(20),
                marginTop: moderateScale(30),
              },
            ]}>
            <CustomButton
              onPress={() => {
                addMedRef?.current?.close();
              }}
              style={{
                backgroundColor: 'white',
                borderColor: AppStyles.color.placeholder,
                borderWidth: 1,
              }}
              textColor={AppStyles.color.bluePrimary}
              Width={moderateScale(160)}
              title={'Cancel'}
            />
            <CustomButton
              onPress={addSubmit}
              Width={moderateScale(160)}
              title={'Confirm'}
            />
          </View>
          {/* <Text style={[styles?.textSmall, {alignSelf: 'flex-start'}]}>
        Would you like to call or message{' '}
        <Text style={[{fontFamily: AppStyles.fontTypes.semiBold}]}></Text>
        </Text> */}
        </View>
      </View>
    );
  };
  const [selected,setSlected]=useState({})
  const editRef=useRef()
  const EditMedicines = ({edit, item}) => {
    const medicineType = [
      {label: 'Capsule', value: '1'},
      {label: 'Cream', value: '2'},
      {label: 'Drop', value: '3'},
      {label: 'Dry Suspension', value: '4'},
      {label: 'Elixir', value: '5'},
      {label: 'Emulgel', value: '6'},
      {label: 'Inhaler', value: '7'},
      {label: 'Gel', value: '8'},
      {label: 'IM', value: '9'},
      {label: 'Infusion', value: '10'},
      {label: 'Injectable', value: '11'},
      {label: 'Injection', value: '12'},
      {label: 'IV', value: '13'},
      {label: 'Jelly', value: '14'},
      {label: 'Liquid', value: '15'},
      {label: 'Lotion', value: '16'},
      {label: 'Mouthwash Solution', value: '17'},
      {label: 'Nebulizer', value: '18'},
      {label: 'Ointment', value: '19'},
      {label: 'Oral', value: '20'},
      {label: 'Oral Gel', value: '21'},
      {label: 'Oral Solution', value: '22'},
      {label: 'Powder', value: '23'},
      {label: 'Sachet', value: '24'},
      {label: 'Softgel Capsule', value: '25'},
      {label: 'Solution', value: '26'},
      {label: 'Suppository', value: '27'},
      {label: 'Suspension', value: '28'},
      {label: 'Syrup', value: '29'},
      {label: 'Tablet', value: '30'},
      {label: 'Transdermal Patch', value: '31'},
      {label: 'Implant', value: '32'},
      {label: 'Patches', value: '33'},
      {label: 'Spray', value: '34'},
      {label: 'Mixture', value: '35'},
      {label: 'Toothpaste', value: '36'},
    ];
    const [medicationsType, setMedicationsType] = useState(
      [].concat(medicineType),
    );
    const [filteredMedicationsType, setFilteredMedicationsType] =
      useState(medicationsType);
      const handleSearchQueryChange = (query = '') => {
        const trimmedQuery = query.trim().toLowerCase();
        setSearchQueryType(query);
      
        if (trimmedQuery === '') {
          setFilteredMedicationsType(medicineType);
          return;
        }
      
        const filtered = medicineType.filter(item => {
          const label = item?.label?.toLowerCase() || '';
          return label.includes(trimmedQuery);
        });
      
        setFilteredMedicationsType(filtered);
      };
      
    const [medicineName, setMedicineName] = useState(item?.medicineName);
    const [dosageUnitName, setDosageUnitName] = useState(item?.dosageUnitQuantity);
    const [searchQueryType, setSearchQueryType] = useState(item?.medicineType);
    const editSubmit = async () => {
      // Basic validation to prevent submission of empty fields
      if (!searchQueryType || !medicineName ) {
        console.warn('Please fill in all required fields.');
        Alert.alert('Validation Error', 'All fields are required.');
        return;
      }
    
      try {
        const response = await api.updateMedicines({
          medicineId: item?.medicineId,
          medicineType: searchQueryType,
          medicineName: medicineName,
          dosageUnitQuantity: dosageUnitName,
        });
    
        console.log(response.data, 'edit Medicine Function', response);
    
        // Handle API response using your validation helper
        validation({
          response: response.data,
          onResCode200: () => {
            setNotiData({});
            getData();
            editRef?.current?.close();
          },
        });
    
      } catch (error) {
        console.error('Error editing medicine:', error);
        // Optional: Show a toast or alert
        // showToast('Failed to update medicine. Please try again.', 'error');
      }
    };
    
    const addSubmit = async () => {
      let res = await api
        .addMedicines({
          medicineType: searchQueryType,
          medicineName: medicineName,
          dosageUnitQuantity: dosageUnitName,
        })
        .then(resp => {
          console.log(resp.data, 'add Medicine Function', resp);
        });
      // console.log()
    };
    return (
      <View style={[]}>
        <View style={{alignSelf: 'center', alignItems: 'center'}}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'pill'}
              size={25}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text
            style={[
              styles.H1,
              {
                fontSize: AppStyles.fontSize.normal,
                paddingLeft: moderateScale(4),
              },
            ]}>
            Edit Medicine{' '}
          </Text>
        </View>
        <View>
          <View style={[{paddingHorizontal: moderateScale(15)}]}>
            <DropdownComponent
               handleSearchQueryChange={handleSearchQueryChange}
              searchQuery={searchQueryType}
              isEditable={true}
              filteredMedications={
                filteredMedicationsType
              }
              onPress={value => {
                if (value?.medicineType) {
                  setSearchQueryType(value?.medicineType);
                } else {
                  setSearchQueryType(value?.label);
                }
              }}
              placeholder={'Select Type'}
              label={'Medicine Type'}
            />
          </View>
          <FormInput
            labelValue={medicineName}
            onChangeText={val => {
              setMedicineName(val);
            }}
            label={'Medicine Name'}
            required={true}
            placeholderText={'Panadol'}
          />
          <FormInput
            labelValue={dosageUnitName}
            onChangeText={val => {
              setDosageUnitName(val);
            }}
            label={'Dosage Unit'}
            placeholderText={'e.g. 20 mg'}
          />
          <View
            style={[
              {
                flexDirection: 'row',
                flex: 1,
                justifyContent: 'space-between',
                marginHorizontal: moderateScale(20),
                marginTop: moderateScale(30),
              },
            ]}>
            <CustomButton
              onPress={() => {
                editRef?.current?.close();
              }}
              style={{
                backgroundColor: 'white',
                borderColor: AppStyles.color.placeholder,
                borderWidth: 1,
              }}
              textColor={AppStyles.color.bluePrimary}
              Width={moderateScale(160)}
              title={'Cancel'}
            />
            <CustomButton
              onPress={editSubmit}
              Width={moderateScale(160)}
              title={'Confirm'}
            />
          </View>
          {/* <Text style={[styles?.textSmall, {alignSelf: 'flex-start'}]}>
        Would you like to call or message{' '}
        <Text style={[{fontFamily: AppStyles.fontTypes.semiBold}]}></Text>
        </Text> */}
        </View>
      </View>
    );
  };
  const addFee = useAddFee({
    successCallBack: () => {
      setType('Response');
      addFee.form.setFieldValue('amount', '');
      getAddFees();
      setData(null);
      resetErrors();
      setNotiData({
        title: 'Success',
        text: 'Fee is added successfully',
        icon: 'check-bold',
        buttonText: 'OKAY',
      });
      refRBSheet.current.open();
    },
    errorCallBack: msg => {
      addFee.form.setFieldValue('amount', '');
      setNotiData({
        title: 'Error',
        text: msg,
        // text: 'Maximum limit reached remove the fee from the list to add new',
        icon: 'exclamation-thick',
        buttonText: 'Retry',
      });
      // refRBSheet.current.close();
      // errRbsheet.current.open();
      setType('Response');
      refRBSheet.current.open();
    },
  });

  const editFee = useEditAddFee({
    successCallBack: () => {
      setNotiData({
        title: 'Success',
        text: 'Fee is updated successfully',
        icon: 'check-bold',
        buttonText: 'OKAY',
      });
      getAddFees();
      setData(null);

      setType('Response');
      resetErrors();
    },
    errorCallBack: () => {},
  });

  useEffect(() => {
    getAddFees();
  }, []);

  const getAddFees = () => {
    dispatch(setLoader(true));
    api
      .getAdditionalFees(false)
      .then(res => {
        let array = res?.data?.body;

        const newArray = array.map(obj1 => {
          const matchingObj = route?.params?.feeTypes?.find(
            obj2 => obj2.serviceId === obj1.serviceId,
          );
          if (matchingObj) {
            // Merge properties from both objects
            return {
              ...obj1,
              checked: true,
              count: matchingObj?.count ? matchingObj?.count : 1,
            };
          } else {
            return {...obj1, checked: false, count: 0};
          }
          // If no match, keep the original object from array1
        });

        setAddFeeList(newArray);
      })
      .catch(error => {
        // console.log(err, 'errr');
        api.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const handleCheckboxChange = index => {
    const updatedCheckboxes = [...addFeeList];
    if (fromEdit) {
      let check = route?.params?.original?.find(
        e => e?.serviceId === updatedCheckboxes[index].serviceId,
      );

      if (check) {
        updatedCheckboxes[index].checked = true;
      } else {
        updatedCheckboxes[index].checked = !updatedCheckboxes[index].checked;
        updatedCheckboxes[index].count = 1;
      }
    } else {
      updatedCheckboxes[index].checked = !updatedCheckboxes[index].checked;
      updatedCheckboxes[index].count = 1;
    }
    setAddFeeList(updatedCheckboxes);
  };

  const updateCount = (index, type) => {
    let temp = [...addFeeList];
    if (type === 'inc') {
      temp[index].count = temp[index].count + 1;
    } else {
      if (fromEdit) {
        let original = route?.params?.original;
        let check = original?.find(e => e?.serviceId === temp[index].serviceId);
        if (check) {
          console.log(temp[index].count, check?.count, check, 'hjhh');
          temp[index].count =
            temp[index].count > check?.count
              ? temp[index].count - 1
              : temp[index].count;
        } else {
          temp[index].count = temp[index].count - 1;
        }
      } else {
        temp[index].count = temp[index].count - 1;
      }
    }
    setAddFeeList(temp);
  };

  const sendFee = () => {
    const temp = addFeeList.filter(e => e?.checked == true);
    const temp1 = addFeeList.filter(e => e?.checked == false);

    let check = route?.params?.feeTypes?.find(e => e?.serviceName == 'OPD');
    // console.log(check, [check, ...temp], temp1, 'gg');
    if (check) {
      route?.params?.func([check, ...temp]);
    } else {
      route?.params?.func(temp);
    }

    if (route?.params?.func3) {
      route?.params?.func3(true);
    }
    setDisable(true);

    if (fromAppoint) {
      dispatch(
        setAppointData({
          ...appointData,
          additionalFee: check ? [check, ...temp] : temp,
        }),
      );
    }
    navigation.goBack();
  };

  const onCancel = () => {
    refRBSheet.current.close();
    setData({});
    addFee.form.resetForm();
    resetErrors();
  };

  const onSave = () => {
    Keyboard.dismiss();

    if (data?.serviceFees) {
      if (!editFee?.form?.values?.amount) {
        setAmountError('Required');
        return;
      } else {
        editFee.form.handleSubmit();
      }
    } else {
      let submit = true;
      if (!addFee.form.values.description) {
        setDesError('Required');
        submit = false;
      }
      if (!addFee.form.values.amount) {
        setAmountError('Required');
        submit = false;
      }
      if (submit) {
        refRBSheet.current.close();
        addFee.form.handleSubmit();
      }
    }
    // data?.amount ? editFee.form.handleSubmit() :
  };
  
  const deleteAdditionalFee = ({id}) => {
    dispatch(setLoader(true));
    api
      .deleteAdditionalFees({additionalFeeID: id})
      .then(res => {
        getAddFees();
        setId('');

        setNotiData({
          title: 'Success',
          text: 'Fee is deleted successfully',
          icon: 'check-bold',
          buttonText: 'OKAY',
        });
        setTimeout(() => {
          refRBSheet?.current?.open();
        }, 200);
      })
      .catch(err => {
        // console.log( err.response);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const onEdit = e => {
    setType('edit');
    setData(e);
    setHeading(e?.serviceName);
    editFee.form.setFieldValue('amount', e?.serviceFees.toLocaleString());
    editFee.form.setFieldValue('additionalFeeID', e?.serviceId);
    refRBSheet.current.open();
  };

  const resetErrors = () => {
    setDesError('');
    setAmountError('');
  };

  const EditFee = (cancel, editFeeFunc) => {
    // console.log(check, data?.amount, editFee?.form?.values?.amount);
    return (
      <View style={styless.sheetView}>
        <View style={[styless.iconCircle]}>
          <MaterialCommunityIcons
            name={'pencil-outline'}
            size={moderateScale(24)}
            color={AppStyles.color.bluePrimary}
          />
        </View>

        <Text
          style={[
            styless.heading,
            {marginHorizontal: AppStyles.globalPads.all, textAlign: 'center'},
          ]}>
          {heading?.length > 50 ? `${heading?.substring(0, 50)}...` : heading}
        </Text>

        <View style={[styless.inputView]}>
          {/* <FormInput
            width={'100%'}
            labelValue={addFee.form.values.description}
            disableFlag={true}
            placeholderText={'Enter Description'}
            onChangeText={addFee.form.handleChange('description')}
            // marT={moderateScale(-35)}
          /> */}

          <FormInput
            max={9}
            leftText={'Rs. '}
            width={'100%'}
            placeholderText={'Amount'}
            keyboardType={'numeric'}
            labelValue={editFee?.form?.values?.amount?.toString()}
            onChangeText={text => {
              let value = text.replace(/\D/g, '');

              // Add commas for thousands separator
              value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              editFee.form.setFieldValue('amount', value);
            }}
            error={
              data?.serviceFees != editFee?.form?.values?.amount
                ? editFee.form.errors.amount
                : ''
            }
            customError={amountErr}
            // marT={moderateScale(-35)}
          />
          {/* <FormRemarks
              placeholderText={'Enter Notes (optional)'}
              height={hp(15)}
              width={'100%'}
              align={'flex-start'}
            /> */}
        </View>
        <View style={[styles.buttonView, {marginTop: moderateScale(30)}]}>
          <CustomButton
            onPress={
              data?.serviceFees == editFee?.form?.values?.amount
                ? () => {
                    refRBSheet.current.close();
                  }
                : editFeeFunc
            }
            Width={windowWidth * 0.9}
            align={'center'}
            title={
              data?.serviceFees == editFee?.form?.values?.amount
                ? 'Cancel'
                : 'Save'
            }
            fontSize={AppStyles.fontSize.normal}
          />
        </View>
      </View>
    );
  };

  const Response = () => {
    return (
      <ScrollView contentContainerStyle={{paddingBottom: moderateScale(60)}}>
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
                paddingHorizontal: AppStyles.globalPads.all + moderateScale(10),
                paddingTop: moderateScale(10),
                paddingBottom: moderateScale(15),
                color: AppStyles.color.placeholder,
                alignItems: 'flex-start',
                textAlign: 'center',
                lineHeight: moderateScale(25),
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
              justifyContent: 'space-between',
              marginTop: moderateScale(5),
            },
          ]}>
          {notiData?.title === 'Error' || notiData?.title === 'Delete' ? (
            <CustomButton
              borderColor={AppStyles.color.greyoutline}
              Width={windowWidth * 0.42}
              textColor={AppStyles.color.bluePrimary}
              align={'center'}
              color={AppStyles.color.white}
              onPress={() => {
                refRBSheet.current.close();
              }}
              title={'Cancel'}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          ) : null}

          <CustomButton
            MarginL={
              notiData?.title === 'Error' ? AppStyles.globalPads.all : null
            }
            Width={
              notiData?.title === 'Error' || notiData?.title === 'Delete'
                ? windowWidth * 0.42
                : windowWidth * 0.9
            }
            align={'center'}
            title={notiData?.buttonText}
            onPress={() => {
              // if (notiData?.buttonText === 'Retry') {
              //   refRBSheet.current.close();
              //   navigation.navigate('FeeSettings');
              // } else if (notiData?.title === 'Delete') {
              //   deleteAdditionalFee({id: id});
              //   refRBSheet?.current?.close();
              // } else {
              //   refRBSheet.current.close();
              // }



              deleteMedicine()

            }}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </ScrollView>
    );
  };
  const addMedRef = useRef();
  return (
    <Layout style={{flex: 1}}>
          <TouchableOpacity
          style={[{marginHorizontal:moderateScale(20),marginTop:moderateScale(10)}]}
            onPress={() => {
            addMedRef?.current?.open()
              // setType('add');
              // setData({});
              // addFee.form.setFieldValue('description', '');
              // refRBSheet.current.open();
            }}>
            <View style={styless.addFeeBtn}>
              <Entypo
                name={'plus'}
                size={moderateScale(24)}
                color={AppStyles.color.bluePrimary}
              />
              <Text style={[styless.text, styless.bold]}>{''}Create New</Text>
            </View>
          </TouchableOpacity>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{paddingBottom: moderateScale(100)}}>
        <View style={styless.container}>
          {mymedications?.map((e, i) => {
            return (
              <View style={[styless.item]}>
                <View style={[styless.box, {alignItems: 'center'}]}>
                  <View
                    style={[
                      styless.left,
                      {
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        flex: 1,
                      },
                    ]}>
                    {/* <CheckBox
                      style={{
                        marginTop:
                          Platform.OS === 'ios'
                            ? moderateScale(2)
                            : moderateScale(7),
                      }}
                      tintColor={
                        Platform.OS === 'android'
                          ? {
                              true: AppStyles.color.bluePrimary,
                              false: AppStyles.color.white,
                            }
                          : AppStyles.color.textColor
                      }
                      onFillColor={AppStyles.color.bluePrimary}
                      status="primary"
                      checked={e?.checked}
                      onChange={() => handleCheckboxChange(i)}
                    /> */}
                    <View
                      // onPress={() => {
                      //   handleCheckboxChange(i);
                      // }}
                      style={{
                        justifyContent: 'flex-start',
                        alignItems: 'flex-start',
                        // paddingLeft: moderateScale(5),
                      }}>
                      <Text
                        style={[
                          styless.text,
                          // styless.color,
                          {fontFamily: AppStyles.fontTypes.semiBold},
                        ]}>
                        {e?.medicineName}
                      </Text>
                      <Text style={[styless.text]}>Type: {e?.medicineType}</Text>
                    </View>
                  </View>
                </View>
                <View
                  style={[
                    styless.icon,
                    styles.row,
                    {
                      width: '25%',
                      paddingHorizontal: moderateScale(15),
                    },
                  ]}>
                  <TouchableOpacity
                    onPress={() =>{
                      // onEdit(e)
                      setSlected(e)
                      editRef?.current?.open()
                    }

                    }
                    style={[styless.back]}>
                    <MaterialCommunityIcons
                      name="pencil-outline"
                      size={moderateScale(22)}
                      color={AppStyles.color.bluePrimary}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setNotiData({
                        title: 'Delete',
                        text: `Are you sure you want to delete the medicine ${e?.medicineName}?`,
                        icon: 'trash-can-outline',
                        buttonText: 'Confirm',
                      });
                      setId(e?.medicineId);
                      setType('Delete');
                      refRBSheet.current.open();
                    }}
                    style={[styless.back]}>
                    <MaterialCommunityIcons
                      name="trash-can-outline"
                      size={moderateScale(22)}
                      color={AppStyles.color.bluePrimary}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}

      
        </View>
      </ScrollView>
      <RBSheeet refRBSheet={addMedRef} height={moderateScale(550)}>
        <AddMedicines />
      </RBSheeet>
      <RBSheeet refRBSheet={editRef} height={moderateScale(550)}>
        <EditMedicines item={selected}/>
      </RBSheeet>

   
      <RBSheeet
        refRBSheet={refRBSheet}
        height={
          type === 'edit' && heading?.length > 50
            ? moderateScale(350)
            : type === 'edit'
            ? moderateScale(300)
            : type === 'Response' || type === 'Delete'
            ? moderateScale(250)
            : moderateScale(380)
        }>
        {/* {loader ? <Loader /> : null} */}

        {type === 'edit'
          ? EditFee(onCancel, onSave)
          : type === 'Response' || type === 'Delete'
          ? Response()
          : AdditionalCharges(onCancel, onSave, addFee, desError, amountErr)}
      </RBSheeet>
    </Layout>
  );
};

export default MyMedicines;

const styless = StyleSheet.create({
  container: {
    flexDirection: 'column',
    padding: AppStyles.globalPads.all,
  },
  item: {
    flexDirection: 'row',
    marginBottom: hp(2),
  },
  box: {
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 8,
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(5),
    paddingVertical: moderateScale(10),
  },
  icon: {
    width: '20%',
    justifyContent: 'center',
    alignItems: 'flex-end',
    alignSelf: 'center',
  },
  back: {
    alignItems: 'center',
    // borderRadius: moderateScale(50 / 2),
    // width: moderateScale(50),
    // height: moderateScale(50),
    justifyContent: 'center',
  },
  left: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rigth: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginLeft: wp(2),
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
    flexWrap: 'wrap',
  },
  color: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  bold: {
    marginBottom: 4,
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.bold,
  },
  buttonView: {
    // position: 'absolute',
    bottom: hp(1),
    alignSelf: 'center',
    // left: '50%',
    // right: '50%',
    marginVertical: hp(5),
  },
  addFeeBtn: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    alignItems: 'center',
    borderRadius: moderateScale(48 / 2),
    width: moderateScale(48),
    height: moderateScale(48),
    backgroundColor: AppStyles.color.bluePrimary3,
    justifyContent: 'center',
    marginVertical: moderateScale(10),
  },
  inputView: {
    width: '100%',
    // marginTop: -hp(3),
    // paddingTop: 0,
    // marginBottom: hp(3),
  },
  sheetView: {
    backgroundColor: AppStyles.color.white,
    alignItems: 'center',
    width: wp(100),
  },
  heading: {
    paddingLeft: 0,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    color: AppStyles.color.textColor,
  },
  btns: {
    flexDirection: 'row',
    width: wp(90),
    alignSelf: 'center',
    justifyContent: 'center',
  },
});

export const AdditionalCharges = (
  cancel,
  additionalChargeFunc,
  addFee,
  desError,
  amountErr,
) => {
  return (
    <View style={styless.sheetView}>
      <View style={styless.iconCircle}>
        <MaterialCommunityIcons
          name={'cash-multiple'}
          size={moderateScale(25)}
          color={AppStyles.color.bluePrimary}
        />
      </View>

      <Text style={styless.heading}>Service Fee</Text>

      <View style={[styless.inputView]}>
        <FormInput
          width={'100%'}
          labelValue={addFee.form.values.description}
          disableFlag={false}
          placeholderText={'Enter Description'}
          onChangeText={addFee.form.handleChange('description')}
          error={addFee.form.errors.description}
          customError={desError}
          // marT={moderateScale(-35)}
        />

        <FormInput
          leftText={'Rs. '}
          width={'100%'}
          placeholderText={'Amount'}
          keyboardType={'numeric'}
          labelValue={addFee.form.values.amount}
          onChangeText={text => {
            let value = text.replace(/\D/g, '');

            // Add commas for thousands separator
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            addFee.form.setFieldValue('amount', value);
          }}
          max={9}
          error={addFee.form.errors.amount}
          customError={amountErr}
          // marT={moderateScale(-35)}
        />
        {/* <FormRemarks
            placeholderText={'Enter Notes (optional)'}
            height={hp(15)}
            width={'100%'}
            align={'flex-start'}
          /> */}
      </View>
      <View style={[styles.buttonView, {marginTop: moderateScale(30)}]}>
        <CustomButton
          borderColor={AppStyles.color.greyoutline}
          Width={windowWidth * 0.42}
          onPress={cancel}
          align={'center'}
          color={AppStyles.color.white}
          title={'Cancel'}
          fontSize={AppStyles.fontSize.normal}
        />
        <CustomButton
          onPress={additionalChargeFunc}
          MarginL={AppStyles.globalPads.all}
          Width={windowWidth * 0.42}
          align={'center'}
          title={'Save'}
          fontSize={AppStyles.fontSize.normal}
        />
      </View>
    </View>
  );
};
