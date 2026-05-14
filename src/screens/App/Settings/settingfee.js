import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import FormAni from '../../../components/FormAni';
import FormAni1 from '../../../components/FormAni/index1';
import FormInput from '../../../components/form';
import {
  setAccessToken,
  setClinic,
  setLoader,
  setRefreshToken,
} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import {AdditionalCharges} from '../ManageClinic/AdditionalFee';
import useAddFee from '../../../hooks/useAddFee';
import Loader from '../../../components/Loader';
import RBSheeet from '../../../components/BottomSheet';
import AsyncStorage from '@react-native-async-storage/async-storage';

let regex = new RegExp(/^\d+$/);

const SettingFee = ({navigation}) => {
  const {clinicDetails, index, role, number, pin, loader} = useSelector(
    state => state.auth,
  );
  const dispatch = useDispatch();

  const api = useApi();
  const refRBSheet = useRef();
  const errRbsheet = useRef();
  const addFee = useAddFee({
    successCallBack: () => {
      refRBSheet.current.close();
      addFee.form.setFieldValue('amount', '');
      getAddFee();
      resetErrors();
      errRbsheet.current.open();
      setNotiData({
        title: 'Success',
        text: 'Fee is added successfully',
        icon: 'check-bold',
        buttonText: 'OKAY',
      });
    },
    errorCallBack: msg => {
      addFee.form.setFieldValue('amount', '');
      setNotiData({
        title: 'Error',
        text: msg,
        icon: 'exclamation-thick',
        buttonText: 'Retry',
      });
      refRBSheet.current.close();
      errRbsheet.current.open();
    },
  });

  const [flag, setFlag] = useState([]);
  const [notiData, setNotiData] = useState({});
  const [feeTypes, setFeeTypes] = useState([]);
  const [description, setDescription] = useState();
  const [amount, setAmount] = useState();
  const [curIndex, setCurIndex] = useState(null);
  const [desError, setDesError] = useState('');
  const [amountErr, setAmountError] = useState('');
  const [id, setId] = useState('');
  const [opd, setOpd] = useState('');

  useEffect(() => {
    // Alert.alert('hi');
    getAddFee();
  }, []);

  useEffect(() => {
    addData();
  }, [feeTypes]);

  useEffect(() => {
    console.log(clinicDetails,'details')
    setOpd(
      role == 'Doctor'
        ? clinicDetails[0]?.clinicFees
        : clinicDetails[index]?.clinicFees,
    );
  }, [clinicDetails]);
  const resetErrors = () => {
    setDesError('');
    setAmountError('');
  };

  const deleteAdditionalFee = ({id}) => {
    dispatch(setLoader(true));
    api
      .deleteAdditionalFees({additionalFeeID: id})
      .then(res => {
        // console.log(res.data);
        getAddFee();
        refRBSheet.current.close();
        setId('');
        onSuccess('Fee is deleted successfully');
      })
      .catch(err => {
        // console.log( err.response);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const onSuccess = text => {
    refRBSheet.current.close();

    addFee.form.setFieldValue('amount', '');
    getAddFee();
    resetErrors();
    errRbsheet.current.open();
    setNotiData({
      title: 'Success',
      text: text,
      icon: 'check-bold',
      buttonText: 'OKAY',
    });
  };
  const addAdditionalFees = ({}) => {
    dispatch(setLoader(true));
    api
      .addAdditionalFees({description: description, amount: amount})
      .then(res => {
        refRBSheet.current.close();
        console.log(res.data);
        getAddFee();
      })
      .catch(err => {
        console.log(err.response);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const updateAdditionalFees = ({id}) => {
    dispatch(setLoader(true));
    Keyboard.dismiss();
    if (id) {
      const numericInput = amount.replace(/[^0-9]/g, ''); // Remove non-numeric characters
      api
        .updateAdditionalFees({additionalFeeID: id, amount: numericInput})
        .then(res => {
          setAmount(null);
          getAddFee();
          onSuccess('Fee is updated successfully');
        })
        .catch(err => {
          console.log(err.response);
          api.sessionTimeOut(err);
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    } else {
      const numericInput = opd?.replace(/[^0-9]/g, '');
      api
        .clinicEditFee({feeAmount: numericInput})
        .then(res => {
          console.log(res.data, 'saved');
          loginDetails();
          onSuccess('Opd Fee is updated successfully');
        })
        .catch(err => {
          dispatch(setLoader(false));
          api.sessionTimeOut(err);
          console.log(err.response);
        });
    }
  };

  const getAddFee = () => {
    dispatch(setLoader(true));
    Keyboard.dismiss();

    api
      .getAdditionalFees()
      .then(res => {
        console.log(res.data, 'fees');
        setFeeTypes(res.data.body);
        setAmount('');
        setDescription('');
      })
      .catch(err => {
        // console.log(err, 'err');
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const addData = () => {
    const newName = `Item ${feeTypes.length + 1}`;
    const newItem = {name: newName, otherProperty: 'Other Value'};
    setFlag([...flag, newItem]);
  };

  const loginDetails = async notificationData => {
    // dispatch(setLoader(true));
    await api
      .refresh()
      .then(response => {
        dispatch(setClinic(response?.data?.body?.clinicData));
        dispatch(setAccessToken(response?.data?.body?.accessToken));
        dispatch(setRefreshToken(response?.data?.body?.refreshToken));

        AsyncStorage.setItem(
          'clinicData',
          JSON.stringify(response?.data?.body?.clinicData),
        );

        AsyncStorage.setItem(
          'accessToken',
          JSON.stringify(response?.data?.body?.accessToken),
        );

        AsyncStorage.setItem(
          'refreshToken',
          JSON.stringify(response?.data?.body?.refreshToken),
        );
      })
      .catch(err => {
        console.log(err, 'err');
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const onCancel = () => {
    refRBSheet.current.close();

    addFee.form.resetForm();
    resetErrors();
  };

  const onSave = () => {
    Keyboard.dismiss();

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
      addFee.form.handleSubmit();
    }
  };

  // const AdditionalCharges = (cancel, additionalChargeFunc) => {
  //   return (
  //     <View>
  //       <View
  //         style={[
  //           {
  //             backgroundColor: AppStyles.color.white,
  //             alignItems: 'center',
  //             width: wp(100),
  //           },
  //         ]}>
  //         <View
  //           style={{
  //             alignItems: 'center',
  //             borderRadius: moderateScale(50 / 2),
  //             width: moderateScale(50),
  //             height: moderateScale(50),
  //             backgroundColor: AppStyles.color.bluePrimary3,
  //             justifyContent: 'center',
  //             marginVertical: 15,
  //           }}>
  //           <MaterialCommunityIcons
  //             name={'cash-multiple'}
  //             size={moderateScale(25)}
  //             color={AppStyles.color.bluePrimary}
  //           />
  //         </View>
  //         <View style={{marginBottom: -30}}>
  //           <Text
  //             style={[
  //               styles.H2,
  //               {
  //                 paddingLeft: 0,
  //                 fontFamily: AppStyles.fontTypes.bold,
  //                 fontSize: AppStyles.fontSize.HSmall,
  //               },
  //             ]}>
  //             Service Fee
  //           </Text>
  //         </View>
  //         <FormInput
  //           // disableFlag={data?.amount ? true : false}

  //           width={'100%'}
  //           placeholderText={'Description'}
  //           labelValue={description}
  //           onChangeText={val => setDescription(val)}
  //         />

  //         {/* <FormInput width={'100%'} placeholderText={'Enter Fee'} /> */}

  //         <View
  //           style={{
  //             // backgroundColor: 'red',
  //             width: '100%',
  //             marginTop: -hp(3),
  //             paddingTop: 0,
  //             marginBottom: hp(3),
  //           }}>
  //           <FormInput
  //             width={'100%'}
  //             placeholderText={'Amount'}
  //             keyboardType={'numeric'}
  //             labelValue={amount}
  //             onChangeText={val => setAmount(Number(val))}
  //             // labelValue={
  //             //   data?.amount
  //             //     ? editFee?.form?.values?.amount?.toString()
  //             //     : addFee.form.values.amount
  //             // }
  //             // onChangeText={
  //             //   data?.amount
  //             //     ? editFee.form.handleChange('amount')
  //             //     : addFee.form.handleChange('amount')
  //             // }
  //           />
  //           {/* <FormRemarks
  //             placeholderText={'Enter Notes (optional)'}
  //             height={hp(15)}
  //             width={'100%'}
  //             align={'flex-start'}
  //           /> */}
  //         </View>
  //       </View>
  //       <View
  //         style={[
  //           {
  //             flexDirection: 'row',
  //             width: wp(90),
  //             alignSelf: 'center',
  //             justifyContent: 'center',
  //             // marginTop: AppStyles.globalPads.all,
  //           },
  //         ]}>
  //         <CustomButton
  //           Width={'45%'}
  //           Height={hp(5)}
  //           onPress={cancel}
  //           align={'center'}
  //           color={AppStyles.color.white}
  //           title={'Cancel'}
  //           fontSize={AppStyles.fontSize.normalSmall}
  //         />
  //         <CustomButton
  //           onPress={addAdditionalFees}
  //           MarginL={AppStyles.globalPads.all}
  //           Width={'45%'}
  //           Height={hp(5)}
  //           align={'center'}
  //           title={'Add Fee'}
  //           fontSize={AppStyles.fontSize.normalSmall}
  //         />
  //       </View>
  //     </View>
  //   );
  // };

  const FeeMap = () => {
    return (
      <Layout>
        {feeTypes.map(element => {
          return (
            <View
              style={[
                {flexDirection: 'row', width: '100%', alignSelf: 'center'},
              ]}>
              <View style={{width: wp(50)}}>
                <FormAni
                  label={'OPD Fees'}
                  ani
                  width={'45%'}
                  placeholderText={'Enter Amount'}

                  // closePress={deleteAdditionalFee({id:element.additionalFeeID})}
                />
              </View>
              <View style={{width: wp(50)}}>
                <FormAni
                  label={'OPD Fees'}
                  ani
                  width={'45%'}
                  placeholderText={'Enter Amount'}
                  max={7}
                  //  closePress={Alert.alert("hey")}
                />
              </View>
            </View>
          );
        })}
      </Layout>
    );
  };

  const ConfirmDelete = () => {
    return (
      <View style={{flex: 1}}>
        <View
          style={[
            {
              backgroundColor: AppStyles.color.white,
              alignItems: 'center',
              width: wp(100),
            },
          ]}>
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(48 / 2),
              backgroundColor: AppStyles.color.bluePrimary3,
              minWidth: moderateScale(48),
              minHeight: moderateScale(48),
              justifyContent: 'center',
              marginTop: moderateScale(10),
            }}>
            <MaterialCommunityIcons
              name={'trash-can-outline'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text
            style={[
              styles.H2,
              {
                paddingLeft: 0,
                fontSize: AppStyles.fontSize.HSmall,
                marginVertical: moderateScale(10),
                fontFamily: AppStyles.fontTypes.bold,
              },
            ]}>
            Delete Service Fee
          </Text>
          <Text
            style={[
              styles.errorText,
              {
                color: AppStyles.color.placeholder,
              },
            ]}>
            {'Are you sure you want to delete this fee?'}
          </Text>
        </View>

        <View
          style={[
            {
              flexDirection: 'row',
              width: wp(90),
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: AppStyles.globalPads.all,
            },
          ]}>
          <CustomButton
            borderColor={AppStyles.color.greyoutline}
            Width={windowWidth * 0.42}
            align={'center'}
            color={AppStyles.color.white}
            onPress={() => {
              setId(null);
              refRBSheet.current.close();
            }}
            title={'Cancel'}
            fontSize={AppStyles.fontSize.normalSmall}
          />
          <CustomButton
            Width={windowWidth * 0.42}
            align={'center'}
            title={'Continue'}
            onPress={() => {
              deleteAdditionalFee({id: id});
            }}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </View>
    );
  };

  return (
    <Layout style={{flex: 1}}>
          <TouchableOpacity
          style={{margin: AppStyles.globalPads.all}}
          onPress={() => {
            refRBSheet.current.open();
            // navigation.navigate('AddFee');
          }}>
          <View
            style={[
              {
                flexDirection: 'row',
                alignSelf: 'flex-start',
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}>
            <Feather
              name={'plus'}
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
            <Text style={[styless.text, styless.bold]}>
              {''}Add Service Fee
            </Text>
          </View>
        </TouchableOpacity>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}>

        <FormAni1
          keyboardType={'numeric'}
          marL={wp(2)}
          label={'OPD Fees'}
          required
          ani
          max={9}
          deleteHide={true}
          width={'100%'}
          saveDisable={!opd}
          labelValue={opd?.toLocaleString()}
          placeholderText={'Enter Amount'}
          onChangeText={val => {
            let value = val.replace(/\D/g, '');

            // Add commas for thousands separator
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

            setOpd(value);
            // let value = val.replace(/\D/g, '');
            // if (regex.test(val)) {

            //   let value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            //   setOpd(value);
            // } else if (val === '') {
            //   setOpd(val);
            // }
          }}
          mainFunc={() => {
            updateAdditionalFees({});
          }}
        />

        {feeTypes?.map((elem, i) => {
          return (
            <View
              style={{
                flexDirection: 'row',
                marginTop: moderateScale(0),
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={{paddingBottom: moderateScale(7)}}>
                <FormInput
                  label={'Service Type'}
                  disableFlag={true}
                  width={windowWidth * 0.5}
                  placeholderText={elem?.serviceName?.toString()}
                />
              </View>

              <FormAni
                keyboardType={'numeric'}
                labelValue={
                  amount && curIndex === i
                    ? amount
                    : elem?.serviceFees?.toLocaleString()
                }
                max={9}
                marL={-wp(2)}
                label={'Service Fee'}
                // required
                ani
                closePress={
                  () => {
                    setId(elem?.serviceId);
                    refRBSheet.current.open();
                  }
                  // deleteAdditionalFee({id: elem.additionalFeeID})
                }
                width={windowWidth * 0.5}
                ind={i}
                setCurIndex={setCurIndex}
                placeholderText={'Amount'}
                onChangeText={val => {
                  let value = val.replace(/\D/g, '');
                  setCurIndex(i);
                  // Add commas for thousands separator
                  value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                  console.log('edit', curIndex, i, amount);
                  setAmount(value);
                }}
                mainFunc={() => updateAdditionalFees({id: elem.serviceId})}
              />
            </View>
          );
        })}

    
      </ScrollView>

      <RBSheeet
        refRBSheet={refRBSheet}
        onClose={() => {
          setId('');
        }}
        height={id ? moderateScale(260) : moderateScale(370)}>
        {loader ? <Loader /> : null}

        {id ? (
          <ConfirmDelete />
        ) : (
          AdditionalCharges(onCancel, onSave, addFee, desError, amountErr)
        )}
      </RBSheeet>

      <RBSheet
        ref={errRbsheet}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        onClose={onCancel}
        // ?dragFromTopOnly={true}
        animationType="fade"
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
                  fontSize: AppStyles.fontSize.normal,
                  paddingHorizontal:
                    AppStyles.globalPads.all + moderateScale(10),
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
                justifyContent: 'center',
                marginTop: moderateScale(5),
              },
            ]}>
            {notiData?.title === 'Error' ? (
              <CustomButton
                borderColor={AppStyles.color.greyoutline}
                Width={windowWidth * 0.42}
                textColor={AppStyles.color.bluePrimary}
                align={'center'}
                color={AppStyles.color.white}
                onPress={() => {
                  errRbsheet.current.close();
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
                notiData?.title === 'Error'
                  ? windowWidth * 0.42
                  : windowWidth * 0.9
              }
              align={'center'}
              title={notiData?.buttonText}
              onPress={() => {
                errRbsheet.current.close();
              }}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          </View>
        </ScrollView>
      </RBSheet>
    </Layout>
  );
};

export default SettingFee;

const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    alignSelf: 'center',
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    borderBottomEndRadius: 0,
  },
  cardin1: {
    width: '70%',
    height: '50%',
  },
  cardMain: {
    width: wp(90),
    height: hp(10),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    margin: 25,
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(20),
    alignSelf: 'center',
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(25),
    alignSelf: 'center',
    flexDirection: 'row',
  },
  text: {
    marginLeft: wp(2),
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
  },
  color: {
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.bold,
  },
  bold: {
    marginBottom: 4,
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.bold,
  },
});
