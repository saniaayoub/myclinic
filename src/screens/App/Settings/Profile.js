import {useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Image,
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import UserAvatar from 'react-native-user-avatar';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import RBSheeet from '../../../components/BottomSheet';
import CustomButton from '../../../components/Button';
import CameraOpt from '../../../components/CameraOpt';
import SubViews from '../../../components/SubsView';
import FormInput from '../../../components/form';
import FormPass from '../../../components/formPass';
import OtpInput from '../../../components/otp';
import PhoneNumInput from '../../../components/phoneinput/index1';
import {setLoader} from '../../../redux/actions';
import {windowWidth} from '../../../utils/Dimensions';
import {validation} from '../../../api/customtest';

const Profile = ({navigation}) => {
  const dispatch = useDispatch();

  const api = useApi();
  const refRBSheet = useRef();
  const refRBSheet1 = useRef();
  const isFocus = useIsFocused();

  const [otp, setOtp] = useState('');
  const [status, setStatus] = useState('');
  const {number, pin, accessToken, userName} = useSelector(state => state.auth);
  const [type, setType] = useState('');
  const [secondaryCellNumber, setSecondaryCellNumber] = useState('');
  const [savedNum, setSavedNum] = useState('');

  const [pinCode, setPinCode] = useState(null);
  const [oldPin, setOldPin] = useState('');

  const [confirmPinCode, setConfirmPinCode] = useState(null);
  const [token, setToken] = useState('');

  const [filepath, setFilePath] = useState(false);
  const [notiData, setNotiData] = useState({});

  const [flag, setFlag] = useState(false);
  const [otpsuccess, setOtpSuccess] = useState(false);
  const [savedEmail, setSavedEmail] = useState('');
  const [emailType, setEmailType] = useState('email');

  const [emailErr, setEmailErr] = useState('');

  const [email, setEmail] = useState(null);

  let phNumber =
    '+92 ' +
    number?.substring(0, 3) +
    ' ' +
    number?.substring(3, 6) +
    ' ' +
    number?.substring(6, number.length);

  const [timer, setTimer] = useState(60);
  useEffect(() => {
    if (timer === 0) {
      setFlag(true);
    }
  }, [timer]);
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prevTimer => prevTimer - 1);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);
  const minutes = Math.floor(timer / 60);
  const remainingSeconds = timer % 60;
  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = () => {
    dispatch(setLoader(true));
    api
      .getProfile()
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            setSavedNum(res?.data?.body?.secondPhoneNumber);
            setSecondaryCellNumber(res?.data?.body?.secondPhoneNumber);
            setFilePath(res?.data?.body?.profileImage);
            setSavedEmail(res?.data?.body?.email);
            setEmail(res?.data?.body?.email);
            console.log('res', res);
          },
        });
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const updateSecondaryNum = () => {
    dispatch(setLoader(true));
    Keyboard.dismiss();
    refRBSheet.current.close();
    api
      .updateSecondaryCellNumber({
        secondaryCellNumber: secondaryCellNumber
          .substring(4, 16)
          .split(' ')
          .join(''),
      })
      .then(res => {
        setSavedNum(secondaryCellNumber);
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const updateEmail = () => {
    dispatch(setLoader(true));

    api
      .updateEmail({token: token})
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            setEmailType('Success');
            setSavedEmail(email);
          },
          onResCode500: () => {
            Alert.alert('500 Error');
          },
          onResCode401: () => {
            Alert.alert('401 Error');
          },

          onResCode404: () => {
            Alert.alert('404 Error');
          },
        });

        console.log('Responseeee====>>>', res);
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const verifyOtp = text => {
    dispatch(setLoader(true));

    api
      .verifyOtp({
        otpCode: text,
        auth: token,
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            setOtpSuccess(true);
            setToken(res?.data?.body?.accessToken);
          },
          onResCode500: () => {
            Alert.alert('500 Error');
            setOtpSuccess(false);
          },
          onResCode401: () => {
            Alert.alert('401 Error');
            setOtpSuccess(false);
          },
        });

        console.log('Responseeee====>>>', res);
      })
      .catch(err => {
        console.log('Err====>>>', err);
        api.sessionTimeOut(err);
        setOtpSuccess(false);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const sendOtp = () => {
    dispatch(setLoader(true));
    api
      .sendOtpEmail({
        email: email,
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            setToken(res?.data?.body?.accessToken);

            setEmailType('emailVerify');
          },
          onResCode500: () => {
            Alert.alert('500 Error');
          },
          onResCode401: () => {
            Alert.alert('401 Error');
          },
        });

        console.log('Responseeee====>>>', res);
      })
      .catch(err => {
        console.log('Err====>>>', err);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const updateProfile = () => {
    dispatch(setLoader(true));
    api
      .profileImg({
        userImage: filepath,
      })
      .then(res => {
        refRBSheet.current.close();
        console.log('Responseeee====>>>', res);
      })
      .catch(err => {
        // api.sessionTimeOut(err);
        console.log('MY APIII ERRORRRRRRR', err);
      })

      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const updatePassword = () => {
    dispatch(setLoader(true));
    api
      .updatePassword({password: pinCode})
      .then(res => {
        // refRBSheet.current.close();
        setPinCode('');
        setConfirmPinCode('');

        setType('Success');
      })
      .catch(err => {
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const logOut = () => {
    api.logout();
  };

  const onCancel = () => {
    setEmail('');
    refRBSheet1.current.close();
  };

  const openSheet = type => {
    console.log('sheet');
    setType(type);
    refRBSheet.current.open();
  };

  const Buttons = ({onSave, disabled}) => {
    return (
      <View style={styles.btns}>
        <CustomButton
          borderColor={AppStyles.color.greyoutline}
          Width={windowWidth * 0.42}
          onPress={onCancel}
          align={'center'}
          color={AppStyles.color.white}
          title={'Cancel'}
          fontSize={AppStyles.fontSize.normalSmall}
        />
        <CustomButton
          onPress={onSave}
          disabled={disabled}
          Width={windowWidth * 0.42}
          align={'center'}
          title={'Save'}
          fontSize={AppStyles.fontSize.normalSmall}
        />
      </View>
    );
  };
  // console.log(secondaryCellNumber, 'sec');
  const PhoneInput = (func, title) => {
    const isValidPhoneNumber = secondaryCellNumber.length === 15;

    return (
      <View>
        <View style={styless.btnView}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons
              name={'sync'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <View style={{marginBottom: -moderateScale(35)}}>
            <Text style={styles.heading}>{title}</Text>
          </View>
          <View style={{width: '100%', marginVertical: hp(3)}}>
            <PhoneNumInput
              placeholderText="xxx xxx xxxx"
              required
              keyboardType={'numeric'}
              labelValue={secondaryCellNumber}
              onChangeText={val => setSecondaryCellNumber(val)}
              initialValue={secondaryCellNumber ? secondaryCellNumber : '+92'}
              label={
                title === 'Secondary Number'
                  ? 'Enter your phone number'
                  : 'Enter your new phone number'
              }
            />
            {title === 'Secondary Number' ? null : (
              <FormPass
                keyboardType={'numeric'}
                placeholderText="Enter Pin"
                onChangeText={val => setPinCode(val)}
                labelValue={pinCode}
                max={4}
                required
                label={'Pin'}
              />
            )}
          </View>
        </View>
        <Buttons
          disabled={!secondaryCellNumber || !isValidPhoneNumber}
          onSave={() => updateSecondaryNum()}
        />
      </View>
    );
  };

  const PinCode = (func, title) => {
    return (
      <View>
        <View style={styless.btnView}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons
              name={'lock-outline'}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <View style={{marginBottom: -moderateScale(30)}}>
            <Text style={styles.heading}>{title}</Text>
          </View>
          <View style={{width: '100%', marginVertical: hp(3)}}>
            <FormPass
              keyboardType={'numeric'}
              placeholderText="Enter Pin"
              onChangeText={val => setPinCode(val)}
              labelValue={pinCode}
              max={4}
              required
              label={'New Pin Code'}
              // error={signin.form.errors.password}
            />
            <FormPass
              keyboardType={'numeric'}
              placeholderText="Enter Pin"
              onChangeText={val => setConfirmPinCode(val)}
              labelValue={confirmPinCode}
              max={4}
              required
              label={'Confirm Pin Code'}
              // error={signin.form.errors.password}
            />
          </View>
        </View>
        <Buttons
          onSave={() => updatePassword()}
          disabled={
            pinCode && confirmPinCode
              ? pinCode !== confirmPinCode
                ? true
                : false
              : true
          }
        />
        {/* <Buttons onSave={() => console.log("UPDATEEEEEE")} /> */}
      </View>
    );
  };

  const Email = (func, title) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleChange = e => {
      setEmail(e);
      let check = emailRegex.test(e);
      setEmailErr(check ? '' : 'Invaild Email');
    };
    return (
      <View>
        <View style={styless.btnView}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons
              name={'email-outline'}
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text style={[styles.statsT2, {marginTop: moderateScale(10)}]}>
            {title}
          </Text>

          <View style={{width: '100%'}}>
            <FormInput
              keyboardType={'email'}
              placeholderText="Enter Email"
              onChangeText={handleChange}
              labelValue={email}
              required
              label={'Enter New Email'}
              error={emailErr}
            />
          </View>
        </View>

        <Text
          style={[
            styles.textSmall,
            {marginLeft: moderateScale(20), marginBottom: moderateScale(20)},
          ]}>
          We will send you a confirmation code
        </Text>

        <Buttons
          disabled={!email || emailErr !== '' || email === savedEmail}
          onSave={() => {
            Keyboard.dismiss();
            sendOtp();
          }}
        />
      </View>
    );
  };

  const EmailVerification = (func, title) => {
    return (
      <View>
        <View style={styless.btnView}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons
              name={'email-outline'}
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text style={[styles.statsT2, {marginTop: moderateScale(10)}]}>
            {title}
          </Text>
          <View style={{flexDirection: 'row'}}>
            <Text style={[styles.textSmall, styless.centerAlign]}>
              We have sent you an email at{' '}
              <Text
                style={[
                  styles.textSmall,
                  {fontFamily: AppStyles.fontTypes.bold},
                ]}>
                {email}
              </Text>
            </Text>
            <TouchableOpacity
              style={{marginLeft: -moderateScale(5), alignSelf: 'flex-end'}}
              onPress={() => {
                setEmailType('email');
              }}>
              <MaterialCommunityIcons
                name={'pencil-outline'}
                size={moderateScale(20)}
                color={AppStyles.color.bluePrimary}
              />
            </TouchableOpacity>
          </View>
          <OtpInput
            onCodeChanged={code => setOtp(code)}
            status={status}
            otp={otp}
            length={6}
            style={styless.otp}
            cellwidth={moderateScale(50)}
            submit={text => {
              verifyOtp(text);
            }}
          />
        </View>

        {flag ? (
          <Text
            onPress={() => {
              sendOtp();
            }}
            style={[styles.t1, styless.resendText]}>
            Resend OTP
          </Text>
        ) : (
          <Text style={[styles.textSmall, styless.margin]}>
            {`Didn't receive an OTP? Resend in ${minutes}:${
              remainingSeconds < 10 ? '0' : ''
            }${remainingSeconds}`}
          </Text>
        )}

        <CustomButton
          onPress={() => {
            updateEmail();
          }}
          // Width={windowWidth * 0.42}
          disabled={!otpsuccess}
          align={'center'}
          title={'Continue'}
          fontSize={AppStyles.fontSize.normalSmall}
        />
      </View>
    );
  };

  const Success = (func, title, text) => {
    return (
      <View>
        <View style={styless.btnView}>
          <View
            style={[
              styles.iconCircle,
              {backgroundColor: AppStyles.color.greenSuccess},
            ]}>
            <MaterialCommunityIcons
              name={'check-outline'}
              size={moderateScale(20)}
              color={AppStyles.color.walkinPatient}
            />
          </View>
          <Text style={[styles.statsT2, {marginTop: moderateScale(10)}]}>
            {title}
          </Text>
          <Text
            style={[
              styles.textSmall,
              {
                marginBottom: moderateScale(30),
                width: '70%',
                textAlign: 'center',
              },
            ]}>
            {text}
          </Text>
        </View>

        <CustomButton
          borderColor={AppStyles.color.greyoutline}
          onPress={() => {
            refRBSheet?.current?.close();
            refRBSheet1?.current?.close();

            setOtp('');
            setOtpSuccess(false);
            setTimeout(() => {
              setEmailType('email');
            }, 2000);
          }}
          align={'center'}
          color={AppStyles.color.white}
          title={'Okay'}
          fontSize={AppStyles.fontSize.normalSmall}
        />
      </View>
    );
  };

  const ProfileImg = (func, title) => {
    return (
      <View>
        <View style={styless.profileImg}>
          <Text style={[styles.heading, {marginTop: moderateScale(10)}]}>
            {title}
          </Text>

          <View style={[styless.bigCircle, styless.overflow]}>
            {filepath ? (
              <Image
                source={{uri: filepath}}
                style={{width: '100%', height: '100%'}}
              />
            ) : (
              <UserAvatar
                bgColor={AppStyles.color.bluePrimary3}
                textColor={AppStyles.color.bluePrimary}
                size={moderateScale(100)}
                name={userName}
              />
            )}
          </View>
        </View>

        <CameraOpt setFilePath={setFilePath} />

        <Buttons onSave={() => updateProfile()} disabled={!filepath} />
      </View>
    );
  };

  return (
    <Layout style={{flex: 1}}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          onPress={() => openSheet('ProfileImg')}
          style={[styless.bigCircle]}>
          <View style={styless.imgCircle}>
            {filepath ? (
              <Image
                source={{uri: filepath}}
                style={{width: '100%', height: '100%'}}
              />
            ) : (
              <UserAvatar
                bgColor={AppStyles.color.bluePrimary3}
                textColor={AppStyles.color.bluePrimary}
                size={moderateScale(100)}
                name={userName}
              />
            )}
          </View>

          <View style={styless.smallCircle}>
            <MaterialCommunityIcons
              name={'pencil-outline'}
              color={AppStyles.color.white}
              size={moderateScale(16)}
            />
          </View>
        </TouchableOpacity>

        <View style={styless.drname}>
          <Text style={[styles.t1, styless.text]}>Dr. {userName}</Text>
          <Text style={[styles.textSmall, styless.phNum]}>{phNumber}</Text>
        </View>

        {/* <SubViews
          onPress={() => openSheet('Phone')}
          iconName={'edit'}
          type={'phone'}
          flag
          text={phNumber}
          title={'Phone'}
        /> */}

        <SubViews
          onPress={() => openSheet('SecPhone')}
          iconName={'edit'}
          type={'phone'}
          flag
          text={savedNum ? savedNum : 'Add a Secondary number'}
          title={'Secondary Phone'}
        />

        <SubViews
          marginT
          onPress={() => {
            setEmail(savedEmail);
            refRBSheet1?.current?.open();
          }}
          iconName={'edit'}
          type={'email-outline'}
          flag
          text={savedEmail ? savedEmail : 'Add email'}
          title={'Email'}
        />

        <SubViews
          onPress={() => openSheet('PinCode')}
          marginT
          iconName={'edit'}
          type={'lock'}
          flag
          text={'Change Your Pin Code'}
          title={'Pin Code'}
        />

        <CustomButton
          textColor={AppStyles.color.danger}
          color={AppStyles.color.white}
          title={'Logout'}
          align={'center'}
          borderColor={AppStyles.color.greyoutline}
          marginT={moderateScale(25)}
          paddingV={moderateScale(10)}
          onPress={logOut}
        />
      </ScrollView>

      <RBSheeet
        onClose={() => {
          setPinCode('');
          setOldPin('');
          setOtp('');
          setOtpSuccess(false);
          setConfirmPinCode('');
          // setType('');
        }}
        refRBSheet={refRBSheet}>
        {type == 'Phone'
          ? PhoneInput(() => {}, 'Change Number')
          : type == 'SecPhone'
          ? PhoneInput(() => {}, 'Secondary Number')
          : type == 'PinCode'
          ? PinCode(() => {}, 'Change Pin Code')
          : type == 'ProfileImg'
          ? ProfileImg(() => {}, 'Profile Picture')
          : type == 'email'
          ? Email(() => {}, 'Change Email')
          : type == 'emailVerify'
          ? EmailVerification(() => {}, 'Enter Verification Code')
          : type == 'Success'
          ? Success(
              () => {},
              'Successfully',
              'Your pin code is successfully updated.',
            )
          : null}
      </RBSheeet>

      <RBSheeet
        onClose={() => {
          // setType('');
        }}
        refRBSheet={refRBSheet1}>
        {emailType == 'email'
          ? Email(() => {}, 'Change Email')
          : emailType == 'emailVerify'
          ? EmailVerification(() => {}, 'Enter Verification Code')
          : emailType == 'Success'
          ? Success(
              () => {},
              'Successfully',
              'Your email is successfully updated.',
            )
          : null}
      </RBSheeet>
    </Layout>
  );
};

export default Profile;

const styless = StyleSheet.create({
  bigCircle: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(100 / 2),
    alignSelf: 'center',
    marginTop: moderateScale(25),
    marginBottom: moderateScale(10),
    backgroundColor: AppStyles.color.bluePrimary3,
  },
  smallCircle: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(28 / 2),
    backgroundColor: AppStyles.color.bluePrimary,
    position: 'absolute',
    bottom: moderateScale(5),
    right: moderateScale(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImg: {
    backgroundColor: AppStyles.color.white,
    alignItems: 'center',
    width: wp(100),
  },
  margin: {
    marginLeft: moderateScale(25),
    marginTop: moderateScale(-25),
    marginBottom: moderateScale(25),
  },
  overflow: {
    overflow: 'hidden',
    marginTop: moderateScale(10),
  },
  resendText: {
    color: AppStyles.color.bluePrimary,
    paddingLeft: moderateScale(0),
    fontWeight: '700',
    fontSize: AppStyles.fontSize.normal,
    textDecorationLine: 'underline',
    marginLeft: moderateScale(25),
    marginTop: moderateScale(-20),
    marginBottom: moderateScale(20),
  },
  drname: {
    flexDirection: 'column',
    marginRight: AppStyles.globalPads.onlyRight,
    marginLeft: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  centerAlign: {alignSelf: 'center', textAlign: 'center', width: '50%'},
  phNum: {
    marginTop: Platform.OS === 'ios' ? moderateScale(5) : 0,
    color: AppStyles.color.placeholder,
    marginLeft: AppStyles.globalPads.all,
  },
  borderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
    borderColor: AppStyles.color.greyoutline,
    width: '48%',
    paddingVertical: moderateScale(10),
  },
  otp: {
    width: '90%',
    paddingLeft: moderateScale(15),
  },
  imgCircle: {
    overflow: 'hidden',
    borderRadius: moderateScale(100 / 2),
  },
  space: {
    justifyContent: 'space-between',
    marginVertical: moderateScale(20),
  },
  btnView: {
    backgroundColor: AppStyles.color.white,
    alignItems: 'center',
    width: wp(100),
  },
});
