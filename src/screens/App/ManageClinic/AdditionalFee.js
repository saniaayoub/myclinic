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

const AddFee = ({navigation, route}) => {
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
  const [id, setId] = useState('');

  const hasTrueValue = addFeeList.some(obj => obj.checked === true);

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
              if (notiData?.buttonText === 'Retry') {
                refRBSheet.current.close();
                navigation.navigate('FeeSettings');
              } else if (notiData?.title === 'Delete') {
                deleteAdditionalFee({id: id});
                refRBSheet?.current?.close();
              } else {
                refRBSheet.current.close();
              }
            }}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      </ScrollView>
    );
  };

  return (
    <Layout style={{flex: 1}}>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{paddingBottom: moderateScale(100)}}>
        <View style={styless.container}>
          {addFeeList?.map((e, i) => {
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
                    <CheckBox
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
                    />
                    <TouchableOpacity
                      onPress={() => {
                        handleCheckboxChange(i);
                      }}
                      style={{
                        justifyContent: 'flex-start',
                        alignItems: 'flex-start',
                        paddingLeft: moderateScale(5),
                      }}>
                      <Text style={[styless.text]}>{e?.serviceName}</Text>
                      <Text style={[styless.text, styless.color]}>
                        Rs. {e?.serviceFees.toLocaleString()}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {e?.checked ? (
                    <View
                      style={[
                        styles.roundBtn,
                        {
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        },
                      ]}>
                      <Pressable
                        onPress={() => {
                          if (e?.count === 1) {
                            handleCheckboxChange(i);
                          } else {
                            updateCount(i, 'dec');
                          }
                          // item?.quantity === 1
                          //   ? remProFromList(item?.productId)
                          //   : updateQty(item?.productId, 'dec');
                        }}
                        style={[
                          styles.roundBtn,
                          {backgroundColor: AppStyles.color.bluePrimary3},
                        ]}>
                        <FontAwesome6
                          name={'minus'}
                          size={moderateScale(12)}
                          color={AppStyles.color.placeholder}
                        />
                      </Pressable>
                      <Text
                        style={[
                          styles.text2,
                          {
                            color: AppStyles.color.placeholder,
                            paddingHorizontal: moderateScale(10),
                          },
                        ]}>
                        {e?.count}
                      </Text>
                      <Pressable
                        onPress={() => {
                          updateCount(i, 'inc');
                        }}
                        style={[
                          styles.roundBtn,
                          {backgroundColor: AppStyles.color.bluePrimary3},
                        ]}>
                        <FontAwesome6
                          name={'plus'}
                          size={moderateScale(12)}
                          color={AppStyles.color.placeholder}
                        />
                      </Pressable>
                    </View>
                  ) : null}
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
                    onPress={() => onEdit(e)}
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
                        text: 'Are you sure you want to delete the fee?',
                        icon: 'trash-can-outline',
                        buttonText: 'Confirm',
                      });
                      setId(e?.serviceId);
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

          <TouchableOpacity
            onPress={() => {
              setType('add');
              setData({});
              addFee.form.setFieldValue('description', '');
              refRBSheet.current.open();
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
        </View>
      </ScrollView>

      <View
        style={[
          styless.buttonView,
          {position: 'absolute', marginVertical: moderateScale(20)},
        ]}>
        <CustomButton
          onPress={sendFee}
          disabled={disable}
          title={hasTrueValue ? 'Add' : 'Go Back'}
          fontSize={AppStyles.fontSize.normal}
        />
      </View>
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

export default AddFee;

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
