import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import Logo from '../../../assets/images/logo.svg';
import CustomButton from '../../../components/Button';
import OtpInput from '../../../components/otp';
import {SET_NUMBER, setLoader, setNumber, verifyOtpToken} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import { validation } from '../../../api/customtest';

const SignupStep2 = ({navigation, route}) => {
  const {otpFlag, number} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const api = useApi();
  const [timer, setTimer] = useState(300);
  const [flag, setFlag] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [accessToken, setAccessToken] = useState(false);
  const [otp, setOtp] = useState();
  const [status, setStatus] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prevTimer => prevTimer - 1);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (timer === 0) {
      setFlag(true);
    }
  }, [timer]);

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const minutes = Math.floor(timer / 60);
  const remainingSeconds = timer % 60;
//846246
  const Submit = code => {
    console.log('he', code);
    setStatus('loading');
   
    console.log(code, 'dsd');
    api
      .verifyOtp({
        otpCode: code,
        auth: route?.params?.data,
      })
      .then(res => {
         validation({response:res?.data,
          onResCode200:()=>{
           setStatus('success');

           dispatch(verifyOtpToken(res?.data?.body?.accessToken));
          //  dispatch(setAccessToken(res.data?.body?.accessToken))
           setAccessToken(res.data?.body?.accessToken);
         },
         onResCode403:()=>{
          console.log(res?.data)
          setStatus('error');
          setErrorText('Incorrect OTP Entered');
            
         },
         onResCode401:()=>{
          api?.sessionTimeOut(res?.data)

         }
        
        })
      })
      .catch(error => {
        console.log(error, 'dsdts');
        setStatus('error');
        setErrorText('Incorrect OTP Entered');
      });
  };

  const continueHandler = () => {
    dispatch(setNumber(null));
    navigation.navigate('onBoardPass', {
      tokenn: accessToken,
    });
    // dispatch(setAccessToken(accessToken))
  };

  const Resend = () => {
    setStatus('');
    setFlag(false);
    setTimer(300);
    dispatch(setLoader(true));
    setOtp();
    otpFlag
      ? api
          .generateOtpForgot({
            userName: route?.params?.userName,
            cellNumber: number,
            countryCode: '+92',
          })
          .then(res => {
            console.log(res.data);
            //649065
            // if(res.data?.header?.code === 401){
            //   Alert.alert(res.data?.header?.msg)
            // }
          })
          .catch(err => {
            console.log('err', err);
            if (err?.response?.data?.header?.code === 401) {
              Alert.alert(err?.response?.data?.header?.msg);
              navigation.navigate('login');
            }
            if (err?.response?.data?.header?.code === 500) {
              Alert.alert(err?.response?.data?.header?.msg);
            }
            if (err?.response?.data?.header?.code === 409) {
              Alert.alert(err?.response?.data?.header?.msg);
            }
            if (err?.response?.data?.header?.code === 422) {
              Alert.alert(err?.response?.data?.header?.msg);
            }
            dispatch(setLoader(false));
          })
          .finally(e => {
            dispatch(setLoader(false));
          })
      : api
          .generateOtp({
            role: route?.params?.roll,
            userName: route?.params?.userName,
          })
          .then(res => {
            console.log(res.data);
            // if(res.data?.header?.code === 401){
            //   Alert.alert(res.data?.header?.msg)
            // }
          })
          .catch(err => {
            console.log('err', err.response);
            if (err?.response?.data?.header?.code === 401) {
              Alert.alert(err?.response?.data?.header?.msg);
              navigation.navigate('onBoard1');
            }
            if (err?.response?.data?.header?.code === 500) {
              Alert.alert(err?.response?.data?.header?.msg);
            }
            if (err?.response?.data?.header?.code === 409) {
              Alert.alert(err?.response?.data?.header?.msg);
            }
            if (err?.response?.data?.header?.code === 422) {
              Alert.alert(err?.response?.data?.header?.msg);
            }
            dispatch(setLoader(false));
          })
          .finally(e => {
            dispatch(setLoader(false));
          });
  };

  useEffect(() => {
    // if (otp?.length === 6) {
    //   Submit();
    // }
    if (status === 'error' || (status === 'success' && otp?.length !== 6)) {
      Keyboard.dismiss();
      setStatus('');
      setErrorText('');
      setOtp('');
    }
  }, [otp]);

  return (
    <ScrollView keyboardShouldPersistTaps={'handled'}>
      <View style={styles.container}>
        <View style={[styles.imgView]}>
          <Logo width={windowWidth * 0.6} height={windowHeight * 0.09} />
        </View>
        <Text
          style={[
            styles.H1,
            {
              fontSize: AppStyles.fontSize.content,
              marginBottom: moderateScale(5),
            },
          ]}>
          Enter OTP
        </Text>
        <Text style={[styles.normal, {marginRight: moderateScale(20)}]}>
          Enter the verification code we just sent{' '}
          <Text style={{fontWeight: '700', color: AppStyles.color.textColor}}>
            {route?.params?.identifier ?? route?.params?.userName}
          </Text>
        </Text>
        <View
          style={{
            // alignItems: 'flex-start',
            marginHorizontal: moderateScale(25),
            marginTop: moderateScale(10),
          }}>
          <OtpInput
            onCodeChanged={code => setOtp(code)}
            status={status}
            otp={otp}
            errorText={errorText}
            submit={Submit}
          />
          <View
            style={{
              alignSelf: 'flex-end',
              marginTop: -moderateScale(15),
            }}>
            {status === 'loading' && (
              <ActivityIndicator
                size={moderateScale(30)}
                color={AppStyles.color.bluePrimary}
              />
            )}
          </View>
          <View
            style={{
              display: 'flex',
              alignSelf: 'center',
              justifyContent: 'center',
              marginBottom: moderateScale(100),
            }}>
            {flag ? (
              <Text
                onPress={Resend}
                style={[
                  styles.t1,
                  {
                    color: AppStyles.color.bluePrimary,
                    paddingLeft: moderateScale(0),
                    fontWeight: '700',
                    fontSize: AppStyles.fontSize.normal,
                    textDecorationLine: 'underline',
                    marginTop: moderateScale(10),
                  },
                ]}>
                Resend OTP
              </Text>
            ) : (
              <Text
                style={[
                  styles.normal,
                  {
                    marginLeft: moderateScale(0),
                    fontSize: AppStyles.fontSize.normal,
                  },
                ]}>
                {`Didn't receive an OTP? resend in ${minutes}:${
                  remainingSeconds < 10 ? '0' : ''
                }${remainingSeconds}s`}
              </Text>
            )}
          </View>
        </View>

        <View style={{alignItems: 'center'}}>
          <CustomButton
            title={'Continue'}
            disabled={status !== 'success'}
            onPress={continueHandler}
            fontSize={AppStyles.fontSize.normal}
          />
        </View>
      </View>
    </ScrollView>
  );
};
export default SignupStep2;
