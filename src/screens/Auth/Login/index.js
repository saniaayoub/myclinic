import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import React, {useEffect, useState} from 'react';
import {
  Alert,
  BackHandler,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import TouchID from 'react-native-touch-id';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../../../api';
import {AppStyles} from '../../../AppStyles';
import Logo from '../../../assets/images/logo.svg';
import CustomButton from '../../../components/Button';
import FormInput from '../../../components/form';
import FormPass from '../../../components/formPass';
import styles from '../../../GlobalStyles';
import useSignin from '../../../hooks/useSignin';
import {setFCM, setIntroductory, setLoader} from '../../../redux/actions';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';

const Login = () => {
  const {faceID, introFlag} = useSelector(state => state.auth);
  const {navigate} = useNavigation();
  const dispatch = useDispatch();
  const api = useApi();
  const signin = useSignin();
  const isFocus = useIsFocused();

  const CustomBar = ({backgroundColorr, barStyle = 'light-content'}) => {
    const insets = useSafeAreaInsets();
    return (
      <View style={{height: insets.top, backgroundColor: backgroundColorr}}>
        <StatusBar
          animated={true}
          backgroundColor={backgroundColorr}
          barStyle={barStyle}
        />
      </View>
    );
  };
  const checkFirstLaunch = async () => {
    // const value = await AsyncStorage.getItem('@firstLaunch');
    await AsyncStorage.setItem('@firstLaunch', 'true');
  };
  useEffect(() => {
    checkFirstLaunch();
  }, []);

  useEffect(() => {
    dispatch(setIntroductory(false));
    // console.log('hit 2', introFlag);
    AutoFill();
  }, []);

  useEffect(() => {
    if (isFocus) {
      checkToken();
      signin.form.resetForm();
    }
  }, [isFocus]);

  useEffect(() => {
    dispatch(setLoader(false));
  }, []);

  const AutoFill = () => {
    const optionalConfigObject = {
      title: 'Authentication Required', // Android
      imageColor: '#e00606', // Android
      imageErrorColor: '#ff0000', // Android
      sensorDescription: 'Use the sensor to authenticate', // Android
      sensorErrorDescription: 'Failed', // Android
      cancelText: 'Cancel', // Android
      fallbackLabel: 'Show Passcode', // iOS (if empty, then label is hidden)
      unifiedErrors: false, // use unified error messages (default false)
      passcodeFallback: true, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
    };
    TouchID.isSupported(optionalConfigObject)
      .then(biometryType => {
        if (faceID) {
          TouchID?.authenticate('To Login into MyClinic', optionalConfigObject)
            .then(success => {
              // Alert.alert('Authenticated Successfully');
              // loginDetails();
            })
            .catch(error => {
              Alert.alert('Authentication Failed , Fill the credentianls');
            });
        }
        // setTouchFlag(true)
        // Success code
        if (biometryType === 'FaceID') {
          console.log('FaceID is supported.');
        } else {
          console.log('TouchID is supported.');
        }
      })
      .catch(error => {
        // Failure code
        console.log(error);
      });
    console.log(faceID, 'faceID');
  };

  const checkToken = async () => {
    const fcmToken = await messaging().getToken();

    if (fcmToken) {
      console.log({fcmToken: fcmToken}, 'fcmToken');
      dispatch(setFCM(fcmToken));
      await AsyncStorage.setItem('fcmToken', fcmToken);
    }
  };

  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <SafeAreaProvider>
      <CustomBar backgroundColorr={AppStyles.color.bluePrimary} />
      <Layout>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={{paddingBottom: moderateScale(50)}}>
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
              Sign In{' '}
            </Text>
            <Text style={styles.normal}>Welcome</Text>
            <FormInput
              placeholderText="Enter email or mobile number"
              required
              keyboardType={'default'}
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={signin.form.handleChange('identifier')}
              labelValue={signin.form.values.identifier}
              error={signin.form.errors.identifier}
              label={'Email or Mobile Number'}
            />
            <FormPass
              placeholderText="Enter Pin Code"
              onChangeText={signin.form.handleChange('password')}
              error={signin.form.errors.password}
              labelValue={signin.form.values.password}
              max={4}
              required
              keyboardType={'numeric'}
              label={'Pin Code'}
            />

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: verticalScale(5),
                marginBottom: verticalScale(20),
              }}>
              {/* <View style={style.checkboxView}>
                <CheckBox
                  onClick={handleCheckboxChange}
                  isChecked={isChecked}
                  checkBoxColor={'#838799'}
                  checkedCheckBoxColor={AppStyles.color.bluePrimary}
                />

                <Text style={style.updateText}>Keep me Signed In</Text>
              </View> */}
              <View
                style={{
                  marginHorizontal: moderateScale(20),
                  width: '90%',
                  alignItems: 'flex-end',
                  marginVertical: moderateScale(10),
                }}>
                <TouchableOpacity
                  onPress={() => {
                    navigate('forgotPass');
                  }}>
                  <Text
                    style={[
                      styles.H2Blue,
                      {
                        textDecorationLine: 'underline',
                        fontWeight: '400',
                        fontFamily: AppStyles.fontTypes.regular,
                        fontSize: AppStyles.fontSize.normalSmall,
                      },
                    ]}>
                    Reset Pin Code
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <CustomButton
              align={'center'}
              onPress={signin.form.handleSubmit}
              // onPress={() => {
              //   console.log(signin.form?.errors, 'errpr');
              // }}
              title={'Sign In'}
              disabled={!signin.form.isValid}
              fontSize={AppStyles.fontSize.normal}
            />

            <TouchableOpacity
              onPress={() => {
                navigate('onBoard1');
              }}
              style={{alignSelf: 'center'}}>
              <View>
                <Text
                  style={[
                    styles.H2Blue,
                    {
                      textAlign: 'center',
                      marginTop: verticalScale(40),
                      textDecorationLine: 'underline',
                      fontWeight: '400',
                      fontFamily: AppStyles.fontTypes.regular,
                    },
                  ]}>
                  Create an Account
                </Text>
              </View>
            </TouchableOpacity>
            {/* <OtpInput/> */}

            {/* <Text
     style={{height:100,backgroundColor:'red'}} 
     onPress={()=>navigate('diagnosis')} 
     >AAA</Text>
     onPress={()=>navigate('prescription')} 
     >AAA</Text> */}
          </View>

          {/* <Text onPress={() => navigate('Queue')}>Personal Info</Text> */}
        </ScrollView>

        {/* <Snackbar shown={modal} message={`Signing in as ${userName}`}/> */}
      </Layout>
    </SafeAreaProvider>
  );
};

export default Login;

const style = StyleSheet.create({
  checkboxView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scale(20),
    marginVertical: verticalScale(10),
  },

  updateText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    marginLeft: scale(5),
  },
});
