import {useFormik} from 'formik';
import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import * as Yup from 'yup';
import {useApi} from '../api';
import {Keyboard} from 'react-native';
import {useDispatch} from 'react-redux';
import {otpFlag, setLoader} from '../redux/actions';
import { validation } from '../api/customtest';
const useSignup = () => {
  const api = useApi();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const form = useFormik({
    initialValues: {
      identifier: '',
      role: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      identifier: Yup.string()
        .required('Required')
        .email('Enter a valid email'),
      role: Yup.string().required('Required'),
    }),
    onSubmit: ({identifier, role}, {resetForm}) => {
      console.log('Submitting signup form:', { identifier, role });
      Keyboard.dismiss();
      dispatch(setLoader(true));
      const raw = (identifier ?? '').trim();
      const email = raw.toLowerCase();
      const userName = email;
      
      console.log('Calling generateOtp with:', { role, userName });

      api
        .generateOtp({
          role: role,
          userName,
        })
        .then(res => {
          console.log('generateOtp response:', res?.data);
          validation({response:res?.data,
            onResCode200:()=>{
              console.log('Validation passed 200');
              setSuccess(true);
              resetForm();
              dispatch(setLoader(true));
              resetForm();
              dispatch(setLoader(false));
              dispatch(otpFlag(false));
              
              navigation.navigate('otp', {
                data: res.data?.body?.accessToken,
                userName,
                identifier: raw,
                roll: role,
              });
              
             },
            onResCode500:()=>{
              console.log('Validation 500');
              // Alert.alert('func2')
            },
            onResCode404:()=>{
              console.log('Validation 404');
              if(res?.data?.headers?.msg){

                Alert.alert(res?.data?.headers?.msg)
              }
            }
          
          })
          
          // if(validation)
          AsyncStorage.setItem('userName', userName);
        })
        .catch(error => {
          console.log('generateOtp catch block error:', error);
          if (error.response) {
            console.log('generateOtp catch block response:', error.response);
            console.log('generateOtp catch block data:', error.response.data);
          }
          const message = getErrorMessage(error.response);
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
            return;
          }
          if (error?.response?.data?.header?.msg) {
            Alert.alert(error.response.data.header.msg);
          } else {
             Alert.alert('Error', error.message || 'Something went wrong');
          }
          // snackbar.show("error", message);
          //  console.log(form.values)
          setError(message);
        })
        .finally(() => {
          console.log('generateOtp finally');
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

export default useSignup;
