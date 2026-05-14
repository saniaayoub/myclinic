import {useFormik} from 'formik';
import {useState} from 'react';
import * as Yup from 'yup';
import {useApi} from '../api';
import {useSnackbar} from '../context/Snackbar.context';
import getErrorMessage from '../utils/getErrorMessage';
import {useDispatch} from 'react-redux';
import {updateClinicFee} from '../redux/actions';
import {useDispatch} from 'react-redux';
import {setLoader} from '../redux/actions';
import {Alert} from 'react-native';

const useEditFee = ({successCallback = () => {}, errorCallBack = () => {}}) => {
  const api = useApi();
  const snackbar = useSnackbar();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const form = useFormik({
    initialValues: {
      feeAmount: '',
    },
    isInitialValid: false,
    validationSchema: Yup.object().shape({
      feeAmount: Yup.number()
        .required('Fee amount is required')
        .min(100, 'Fee must comprise minimum 3 characters'),
    }),
    onSubmit: (values, {resetForm}) => {
      dispatch(setLoader(true));
      api
        .clinicEditFee({feeAmount: values.feeAmount})
        .then(res => {
          // snackbar.show('success', 'Fee updated');
          dispatch(updateClinicFee(values.feeAmount));
          successCallback();
          resetForm();
        })
        .catch(error => {
          const message = getErrorMessage(error);
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
            errorCallBack();
          }
          // snackbar.show('error', message);
          api?.sessionTimeOut(error);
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
    form,
  };
};

export default useEditFee;
