import CheckBox from '@react-native-community/checkbox';
import {useIsFocused} from '@react-navigation/native';
import {Layout} from '@ui-kitten/components';
import React, {useEffect, useState} from 'react';
import {
  BackHandler,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import Doctor from '../../../assets/images/Doctor.svg';
import DoctorB from '../../../assets/images/DoctorB.svg';
import PA from '../../../assets/images/PA.svg';
import PAB from '../../../assets/images/PAB.svg';
import Logo from '../../../assets/images/logo.svg';
import CustomButton from '../../../components/Button';
import FormInput from '../../../components/form';
import useSignup from '../../../hooks/useSignup';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {setRouteFlag} from '../../../redux/actions';

const SignupStep1 = ({navigation}) => {
  const signup = useSignup();
  const dispatch = useDispatch();
  const {routeFlag} = useSelector(state => state.auth);
  const isFocused = useIsFocused();
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const [customError, setCustomError] = useState('');
  // const refRBSheet = useRef();
  const [focus, setFocus] = useState(0);
  const [color, setColor] = useState({
    con1B: AppStyles.color.greyoutline,
    con2B: AppStyles.color.greyoutline,
    con1Bg: AppStyles.color.white,
    con2Bg: AppStyles.color.white,
    con1IT: AppStyles.color.placeholder,
    con2IT: AppStyles.color.placeholder,
  });

  useEffect(() => {
    if (focus === 1) {
      setColor({
        con1B: AppStyles.color.bluePrimary,
        con1Bg: AppStyles.color.bluePrimary3,
        con1IT: AppStyles.color.bluePrimary,
        con2B: AppStyles.color.greyoutline,
        con2Bg: AppStyles.color.white,
        con2IT: AppStyles.color.placeholder,
      });
    }
    if (focus === 2) {
      setColor({
        con1B: AppStyles.color.greyoutline,
        con1Bg: AppStyles.color.white,
        con1IT: AppStyles.color.placeholder,
        con2B: AppStyles.color.bluePrimary,
        con2Bg: AppStyles.color.bluePrimary3,
        con2IT: AppStyles.color.bluePrimary,
      });
    }
  }, [focus]);

  useEffect(() => {
    if (isFocused) {
      if (routeFlag) {
        console.log('nothing');
        dispatch(setRouteFlag(false));
      } else {
        resetForm();
      }
    }
  }, [isFocused]);

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('Login');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const resetForm = () => {
    console.log('hi', signup.form.values);
    setFocus(0);
    setColor({
      con1B: AppStyles.color.greyoutline,
      con2B: AppStyles.color.greyoutline,
      con1Bg: AppStyles.color.white,
      con2Bg: AppStyles.color.white,
      con1IT: AppStyles.color.placeholder,
      con2IT: AppStyles.color.placeholder,
    });

    signup.form.setFieldValue('identifier', '');
    signup.form.setFieldValue('role', '');
    // setToggleCheckBox(false);
  };

  // const handleSubmit = () => {
  //   signup
  //   navigation.navigate('otp');
  // };
  return (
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
            Sign Up{' '}
          </Text>
          <Text style={styles.normal}>Enter Your Email for OTP</Text>

          <FormInput
            required
            keyboardType={'email-address'}
            placeholderText="Enter email"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={signup.form.handleChange('identifier')}
            labelValue={signup.form.values.identifier}
            error={signup.form.errors.identifier}
            label="Email"
            customError={customError}
          />

          <View
            style={[
              {
                flexDirection: 'row',
                width: Platform.OS == 'ios' ? '84%' : '88%',
                marginVertical: moderateScale(25),
                marginHorizontal: AppStyles.globalPads.all + moderateScale(5),
                alignSelf: 'center',
                justifyContent: 'center',
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                // signup.form.handleChange('role')
                signup.form.setFieldValue('role', 'Doctor');
                setFocus(1);
                setToggleCheckBox(false);
              }}
              style={[
                {
                  width: Platform.OS == 'ios' ? '50%' : '48%',
                  borderWidth: 2,
                  borderColor: color.con1B,
                  backgroundColor: color.con1Bg,
                  borderRadius: moderateScale(8),
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  paddingHorizontal: moderateScale(15),
                },
              ]}>
              <View
                style={[
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                ]}>
                {focus === 1 ? (
                  <Doctor
                    width={moderateScale(24)}
                    height={moderateScale(24)}
                  />
                ) : (
                  <DoctorB
                    width={moderateScale(24)}
                    height={moderateScale(24)}
                  />
                )}

                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily:
                        focus == 1
                          ? AppStyles.fontTypes.bold
                          : AppStyles.fontTypes.regular,
                      color: color.con1IT,
                      paddingLeft: moderateScale(10),
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  I'm a Doctor
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setFocus(2);
                signup.form.setFieldValue('role', 'PA');
                // signup.form.values.role
                setToggleCheckBox(false);
              }}
              style={[
                {
                  width: Platform.OS == 'ios' ? '50%' : '48%',
                  minHeight: hp(8),
                  marginLeft: AppStyles.globalPads.all,
                  borderWidth: 2,
                  borderColor: color.con2B,
                  backgroundColor: color.con2Bg,
                  borderRadius: moderateScale(8),
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  paddingHorizontal: moderateScale(15),
                },
              ]}>
              <View
                style={[
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                  },
                ]}>
                {focus === 2 ? (
                  <PAB width={moderateScale(24)} height={moderateScale(24)} />
                ) : (
                  <PA width={moderateScale(24)} height={moderateScale(24)} />
                )}

                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily:
                        focus == 2
                          ? AppStyles.fontTypes.bold
                          : AppStyles.fontTypes.regular,
                      color: color.con2IT,
                      paddingLeft: moderateScale(10),
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  I'm a PA{' '}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          {signup.form.values.role ? (
            <View style={[styles.checkbox, {flexWrap: 'wrap'}]}>
              <CheckBox
                style={{
                  width: moderateScale(30),
                  transform: [
                    {
                      scaleX:
                        Platform.OS === 'ios'
                          ? moderateScale(0.7)
                          : moderateScale(1),
                    },
                    {
                      scaleY:
                        Platform.OS === 'ios'
                          ? moderateScale(0.7)
                          : moderateScale(1),
                    },
                  ],
                  marginRight: moderateScale(10),
                  // marginTop: moderateScale(3),
                }}
                tintColor={
                  Platform.OS === 'android'
                    ? {
                        true: AppStyles.color.bluePrimary,
                        false: AppStyles.color.white,
                      }
                    : AppStyles.color.textColor
                }
                boxType="square"
                disabled={false}
                onCheckColor={AppStyles.color.bluePrimary}
                shouldRasterizeIOS
                value={toggleCheckBox}
                onValueChange={newValue => {
                  if (toggleCheckBox) {
                    setToggleCheckBox(false);
                  } else {
                    setToggleCheckBox(true);
                  }
                }}
              />

              <Text
                style={[
                  styles.t1,
                  {
                    paddingLeft: 0,
                    width: windowWidth * 0.85,
                    fontWeight: '400',
                    fontFamily: AppStyles.fontTypes.regular,
                    flexWrap: 'wrap',
                  },
                ]}>
                I have read and accepted the{' '}
                <Text
                  onPress={() => {
                    navigation.navigate(
                      signup.form.values.role === 'Doctor'
                        ? 'drterms'
                        : 'paterms',
                      {setAgreeCheck: setToggleCheckBox},
                    );
                  }}
                  style={[styles.hyperT, styles.underline]}>
                  Terms and Conditions
                </Text>{' '}
                and
                <Text
                  onPress={() => {
                    navigation.navigate('privacyPolicy');
                  }}
                  style={[styles.hyperT, styles.underline]}>
                  {' '}
                  Privacy Policy
                </Text>
              </Text>
            </View>
          ) : null}

          <View style={[{alignItems: 'center'}, styles.space]}>
            <CustomButton
              disabled={
                !toggleCheckBox || !signup.form.isValid || customError !== ''
              }
              onPress={() => {
                console.log('Sign Up button pressed');
                console.log('Form values:', signup.form.values);
                console.log('Form errors:', signup.form.errors);
                console.log('Form valid:', signup.form.isValid);
                signup.form.handleSubmit();
              }}
              title={'Sign Up'}
              fontSize={AppStyles.fontSize.normal}
              // disabled={}
            />
          </View>

          <Text
            style={{
              textAlign: 'center',
              marginVertical: verticalScale(20),
              fontSize: AppStyles.fontSize.normalSmall,
              color: AppStyles.color.textColor,
            }}>
            Already have an account?
            <Text
              onPress={() => navigation.navigate('Login')}
              style={{
                color: AppStyles.color.bluePrimary,
                textDecorationLine: 'underline',
              }}>
              {' '}
              Sign in here
            </Text>
          </Text>

          {/* <OtpInput/> */}
        </View>
      </ScrollView>
      {/* <RBSheet
        ref={refRBSheet}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        // height={calculateSheetHeight(appData?.contacts?.length)}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height: '80%',
          },
        }}>
        {signup.form.values.role === 'Doctor' ? <DoctorTerms /> : <PATerms />}
      </RBSheet> */}
    </Layout>
  );
};

export default SignupStep1;
