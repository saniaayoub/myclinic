import {useFormik} from 'formik';
import {useState} from 'react';
import * as Yup from 'yup';
import {useApi} from '../api';
import {useDispatch} from 'react-redux';
import {setLoader} from '../redux/actions';
import {Alert} from 'react-native';
import { validation } from '../api/customtest';
const nameRegex = new RegExp(/^[A-Za-z\s]+$/);
const useAddFee = ({successCallBack = () => {}, errorCallBack = () => {}}) => {
  const api = useApi();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const form = useFormik({
    initialValues: {
      description: '',
      amount: '',
    },
    isInitialValid: false,
    validationSchema: Yup.object().shape({
      description: Yup.string().matches(
        nameRegex,
        'Name can only contain alphabets',
      ),
      amount: Yup.string(),
      // .min(100, 'Fee must not be less then 100')
      // .positive('Please enter a positive number')
      // .typeError('Please enter a positive number'),
    }),
    onSubmit: (values, {resetForm}) => {
      dispatch(setLoader(true));
      // let data={...values, }
      console.log(values, 'valllss');
      api
        .addAdditionalFees({
          ...values,
          amount: values?.amount.replace(/[^0-9]/g, ''),
        })
        .then(res => {
          validation({
            response:res?.data,
            onResCode200:()=>{
              successCallBack();

            },
            onResCode403:()=>{
              errorCallBack(res?.data?.headers?.msg);  
            }
          })
          console.log(res?.data,'aa')
          //   snackbar.show("success", "Fee updated");
          // console.log(res?.data, 'added');
          //   dispatch(updateClinicFee(values.feeAmount));
          resetForm();
        })
        .catch(error => {
          console.log(error,'error')
          if (error?.response?.status === 403) {
            // Alert.alert(error?.response?.data?.header?.msg);
            errorCallBack(error?.response?.data?.header?.msg);
            return;
          }
          errorCallBack(error?.response?.data?.header?.msg);
          api?.sessionTimeOut(error);
          console.log(error);
          console.log(error?.response?.data?.header?.code, 'errpr');
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    },
  });

  return {
    loading,
    error,
    form,
  };
};

export default useAddFee;
