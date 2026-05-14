import {useFormik} from 'formik';
import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import * as Yup from 'yup';
import {useApi} from '../api';
import {useSnackbar} from '../context/Snackbar.context';
import getErrorMessage from '../utils/getErrorMessage';
import {PhoneRegex} from '../utils/regex';
import {Alert, Keyboard, Platform, Linking} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {setLoader, setNumber, setPin} from '../redux/actions';
import {
  askForPermission,
  requestNotificationPermission,
  requestUserPermission,
} from '../NotificationService';
import {validation} from '../api/customtest';
// import { NavigationAction } from '@react-navigation/native';

const useSignin = () => {
  const {fcmToken, faceId, number} = useSelector(state => state.auth);
  const api = useApi();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const form = useFormik({
    initialValues: {
      identifier: '',
      password: '',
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
      password: Yup.string()
        .required('Required')
        .matches(/^\d+$/, {message: 'Must be all numbers'}),
    }),
    onSubmit: ({identifier, password}, {resetForm}) => {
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
      const userName = looksLikeEmail ? email : `+92${normalizedDigits}`;

      if (!looksLikeEmail) {
        dispatch(setNumber(normalizedDigits));
      }
      dispatch(setPin(password));
      api
        .logIn({
          userName,
          password,
          deviceToken: fcmToken ? fcmToken : 'aa',
        })
        .then(res => {
          validation({
            response: res?.data,
            onResCode200: () => {
              resetForm();
            },
            // onResCode404: () => {
            //   console.log(res?.data?.headers?.msg, 'cmng');
            //   Alert.alert(res?.data?.headers?.msg);
            // },
            // onResCode401: () => {
            //   Alert.alert(res?.data?.headers?.msg);
            // },
            // onResCode500: () => {
            //   Alert.alert(res?.data?.headers?.msg);
            // },
          });
        })
        .catch(error => {
          console.log(error, 'err3');
          if (error?.response?.data?.header?.code === 422) {
            console.log(error?.response?.data?.header, 'see error');
            if (
              error?.response?.data?.body?.errors[0]?.msg ===
              'Device Token must be filled'
            ) {
              // askForPermission()
              console.log('ISsue');
              requestNotificationPermission();
            } else if (
              error?.response?.data?.body?.errors[0]?.msg ===
              'Update MyClinic for New Features & Better Experience!'
            ) {
              // Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
              linkTest();
              navigation.navigate('UpdateVersion');
            }
          } else {
            console.log(error?.response?.data, 'cmng');
            // Alert.alert(error?.response?.data?.header?.msg);
          }
          const message = getErrorMessage(error);
          // snackbar.show("error", message);
          setError(message);
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    },
  });

  return {
    loading,
    error,
    success,
    form,
  };
};

export default useSignin;
