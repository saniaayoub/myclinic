import {Layout} from '@ui-kitten/components';
import React, {useRef, useState} from 'react';
import {
  Alert,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import FormInput from '../../../components/form';
import {SET_NUMBER, otpFlag, setLoader, setNumber} from '../../../redux/actions';
import {moderateScale} from 'react-native-size-matters';
import Logo from '../../../assets/images/logo.svg';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import {useFormik} from 'formik';
import * as Yup from 'yup';

const ForgotPassword = ({navigation}) => {
  const refRBSheet = useRef();
  const api = useApi();
  const dispatch = useDispatch();
  const [customError, setCustomError] = useState('');

  const form = useFormik({
    initialValues: {
      identifier: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validateOnBlur: true,
    validationSchema: Yup.object().shape({
      identifier: Yup.string()
        .required('Required')
        .test('email-or-phone', 'Enter a valid email or mobile number', value => {
          const raw = (value ?? '').trim();
          if (!raw) {
            return false;
          }

          const looksLikeEmail = raw.includes('@');
          if (looksLikeEmail) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw);
          }

          const digits = raw.replace(/[^\d]/g, '');
          return digits.length >= 10 && digits.length <= 15;
        }),
    }),
    onSubmit: ({identifier}) => {
      Keyboard.dismiss();
      dispatch(setLoader(true));
      const raw = (identifier ?? '').trim();
      const looksLikeEmail = raw.includes('@');
      const email = looksLikeEmail ? raw.toLowerCase() : undefined;
      const digits = looksLikeEmail ? '' : raw.replace(/[^\d]/g, '');
      const normalizedDigits = digits.startsWith('92')
        ? digits.slice(2)
        : digits.startsWith('0')
        ? digits.slice(1)
        : digits;
      
      const payload = looksLikeEmail 
        ? { userName: email } 
        : { countryCode: '+92', cellNumber: normalizedDigits };

      if (!looksLikeEmail) {
        dispatch(setNumber(normalizedDigits));
      }

      api
        .generateOtpForgot(payload)
        .then(res => {
          console.log('data', res.data);
          dispatch(otpFlag(true));
          navigation.navigate('otp', {
            flag: true,
            data: res.data?.body?.accessToken,
            userName: looksLikeEmail ? email : `+92${normalizedDigits}`,
          });
        })
        .catch(err => {
          console.log('error', err.response);
          if (err?.response?.data?.header?.code === 409) {
            Alert.alert(err?.response?.data?.header?.msg);
          }
          if (err?.response?.data?.header?.code === 401) {
            Alert.alert(err?.response?.data?.header?.msg);
          }
          if (err?.response?.data?.header?.code === 500) {
            Alert.alert(err?.response?.data?.header?.msg);
          }
          if (err?.response?.data?.header?.code === 422) {
            Alert.alert(err?.response?.data?.header?.msg);
          }
        })
        .finally(e => {
          dispatch(setLoader(false));
        });
    },
  });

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
          Forgot Password{' '}
        </Text>
        <Text
          style={{
            color: AppStyles.color.placeholder,
            fontWeight: '400',
            marginLeft: AppStyles.globalPads.all,
            fontSize: AppStyles.fontSize.normalSmall,
            fontFamily: AppStyles.fontTypes.regular,
          }}>
          Enter Your Email or Mobile Number for OTP
        </Text>
        
        <FormInput
          required
          keyboardType={'default'}
          placeholderText="Enter email or mobile number"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={form.handleChange('identifier')}
          labelValue={form.values.identifier}
          error={form.errors.identifier}
          label="Email or Mobile Number"
          customError={customError}
        />

        <View style={[{alignItems: 'center'}, styles.space]}>
          <CustomButton
            disabled={!form.isValid}
            onPress={form.handleSubmit}
            title={'Continue'}
            fontSize={AppStyles.fontSize.normal}
          />
        </View>
      </View>
    </ScrollView>
  );
};
export default ForgotPassword;
