import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {useFormik} from 'formik';
import moment from 'moment';
import {createContext, useContext, useState} from 'react';
import {Alert, Keyboard} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import * as Yup from 'yup';
import {useApi} from '../api';
import {setLoader, setNumber, setPin} from '../redux/actions';
import getErrorMessage from '../utils/getErrorMessage';
import {OnlyAlphabetsAndSpacesRegex} from '../utils/regex';
import {validation} from '../api/customtest';

const OnboardingContext = createContext();

export const OnboardingProvider = ({children}) => {
  const api = useApi();
  const {navigate} = useNavigation();
  const dispatch = useDispatch();
  const {onBoardingRole} = useSelector(state => state.auth);
  const [password, setPassword] = useState(null);
  const passwordForm = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validateOnBlur: true,
    validationSchema: Yup.object().shape({
      password: Yup.string()
        .required('Pin is required')
        .matches(/^\d+$/, {message: 'Pin must be numeric'})
        .min(4, 'Pin must have minimum 4 digits')
        .max(6, 'Pin must have maximum 6 digits'),
      confirmPassword: Yup.string()
        .required('Confirm pin is required')
        .oneOf([Yup.ref('password'), null], 'Pin code don’t match'),
    }),
    onSubmit: (values, {resetForm}) => {
      const {password} = values;
      setPassword(password);

      resetForm();
      navigate('personalInfo');
    },
  });

  // ADD PERSONAL INFO
  const [personalInfo, setPersonalInfo] = useState(null);

  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 21);

  const minDate = new Date();
  minDate.setFullYear(maxDate.getFullYear() - 110);

  const personalInfoForm = useFormik({
    initialValues: {
      fullName: '',
      dateOfBirth: '',
      gender: '',
      title: '',
      // secondaryCellNumber: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      fullName: Yup.string()
        .required('Full name is required')
        .matches(OnlyAlphabetsAndSpacesRegex, {
          message: 'Only alphabets and spaces are allowed',
        })
        .min(3, 'Must be 3 to 34 characters long'),
      title: Yup.string()
        .required('title is required')
        .matches(OnlyAlphabetsAndSpacesRegex, {
          message: 'Only alphabets and spaces are allowed',
        })
        .min(2, 'Too short'),
      gender: Yup.string()
        .required('Gender is required')
        .oneOf(['male', 'female', 'other'], 'Invalid gender'),
      dateOfBirth: Yup.string().required('Date of Birth is required'),
    }),
    onSubmit: (values, {resetForm}) => {
      Keyboard.dismiss();
      console.log('old', values.dateOfBirth);
      let dob = values?.dateOfBirth;
      let newValues = {
        ...values,
        dateOfBirth: `${dob?.substring(6, 10)}-${dob?.substring(
          3,
          5,
        )}-${dob.substring(0, 2)}`,
        // dateOfBirth: moment(values.dateOfBirth).format('YYYY-MM-DD'),
      };

      console.log(newValues, 'new');
      setPersonalInfo(newValues);
      if (onBoardingRole === 'PA') {
        const body = {
          password,
          ...newValues,
          secondaryCountryCode: '',
          secondaryCellNumber: '',
        };

        console.log(body, 'data to send');
        api
          .registerPA(body)
          .then(async res => {
            console.log(res.data);
            validation({
              response: res?.data,
              onResCode422: () => {
                Alert.alert(error?.response?.data?.headers?.msg);
              },
              onResCode200: async () => {
                let number = await AsyncStorage.getItem('number');
                dispatch(setLoader(true));
                dispatch(setNumber(number));
                dispatch(setPin(password));
                api
                  .logIn({
                    userName: (() => {
                      const digits = (number ?? '').toString().replace(/[^\d]/g, '');
                      const normalized = digits.startsWith('92')
                        ? digits.slice(2)
                        : digits.startsWith('0')
                        ? digits.slice(1)
                        : digits;
                      return `+92${normalized}`;
                    })(),
                    password: password,
                  })
                  .then(res => {
                    validation({
                      response: res?.data,
                      onResCode200: () => {
                        resetForm();
                        Alert.alert(
                          'Registered Successfully!',
                          'Thanks! Your account has been successfully created',
                          [
                            {
                              text: 'OK',
                              onPress: () => console.log('Ok Pressed'),
                            },
                          ],
                          {cancelable: false},
                        );
                      },
                    });
                  });
              },
            })
              .catch(error => {})
              .finally(() => dispatch(setLoader(false)));
          })
          .catch(error => {
            dispatch(setLoader(false));

            console.log(error, 'PA');
            if (error?.response?.data?.header?.code === 422) {
              Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
            }
          });
      } else {
        navigate('clinicInfo');
      }
    },
  });

  // REGISTER CLINIC

  const registerClinicForm = useFormik({
    initialValues: {
      clinicName: '',
      clinicAddress: '',
      clinicState: '',
      clinicCity: '',
      speciality: '',
      feeAmount: '',
      secondaryCellNumber: '',
      // termsAccepted: true,
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      clinicName: Yup.string()
        .required('Clinic name is required')
        .min(3, 'Must be 3 to 55 characters long')
        .matches(OnlyAlphabetsAndSpacesRegex, {
          message: 'Only alphabets and spaces are allowed',
        }),
      clinicAddress: Yup.string().required('Clinic address is required'),
      clinicState: Yup.string().required('Clinic state is required'),
      clinicCity: Yup.string().required('Clinic city is required'),
      speciality: Yup.string()
        .required('Speciality is required')
        .min(3, 'must be atleast 3 characters long')
        .matches(OnlyAlphabetsAndSpacesRegex, {
          message: 'Only alphabets and spaces are allowed',
        }),
      feeAmount: Yup.string().required(),

      secondaryCellNumber: Yup.string(),
    }),
    onSubmit: (values, {resetForm}) => {
      const body = {
        password,
        gender: 'male',
        secondaryCountryCode: '+92',
        // title: 'Dr',
        // country: "Pakistan",
        ...personalInfo,
        ...values,
        feeAmount: Number(values?.feeAmount?.replace(/[^0-9]/g, '')),
        secondaryCellNumber:
          values?.secondaryCellNumber && values?.secondaryCellNumber !== '+92'
            ? values?.secondaryCellNumber
                ?.substring(4, 16)
                ?.split(' ')
                ?.join('')
            : '',
      };

      console.log(body, 'form');
      Keyboard.dismiss();
      dispatch(setLoader(true));

      api
        .registerDoctor(body)
        .then(async res => {
          validation({
            response: res?.data,
            onResCode200: async () => {
              let number = await AsyncStorage.getItem('number');
              dispatch(setLoader(true));

              api
                .logIn({
                  password: password,
                  userName: (() => {
                    const digits = (number ?? '').toString().replace(/[^\d]/g, '');
                    const normalized = digits.startsWith('92')
                      ? digits.slice(2)
                      : digits.startsWith('0')
                      ? digits.slice(1)
                      : digits;
                    return `+92${normalized}`;
                  })(),
                })
                .then(res => {
                  validation({
                    response: res?.data,
                    onResCode200: () => {
                      dispatch(setNumber(number));
                      dispatch(setPin(password));
                      resetForm();
                      console.log(res);
                      Alert.alert(
                        'Registered Successfully!',
                        'Thanks! Your account has been successfully created',
                        [
                          {
                            text: 'OK',
                            onPress: () => console.log('Ok Pressed'),
                          },
                        ],
                        {cancelable: false},
                      );
                    },
                  });
                })
                .catch(error => {
                  console.log(error);
                })
                .finally(() => {
                  dispatch(setLoader(false));
                });
            },
          });
        })
        .catch(error => {
          console.log('error', error, error?.response);
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
          }

          dispatch(setLoader(false));
        })
        .finally(() => {});
    },
  });

  const data = {
    onBoardingRole,
    password: {
      value: password,
      form: passwordForm,
    },
    personalInfo: {
      value: personalInfo,
      form: personalInfoForm,
    },
    registerClinic: {
      form: registerClinicForm,
    },
  };

  return (
    <OnboardingContext.Provider value={data}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const onboarding = useContext(OnboardingContext);
  return onboarding;
};

export const withOnboarding = Component => () =>
  (
    <OnboardingProvider>
      <Component />
    </OnboardingProvider>
  );
