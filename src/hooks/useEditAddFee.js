import {useFormik} from 'formik';
import {useState} from 'react';
import * as Yup from 'yup';
import {useApi} from '../api';
import {useSnackbar} from '../context/Snackbar.context';
import getErrorMessage from '../utils/getErrorMessage';
import {useDispatch} from 'react-redux';
import {setLoader, updateClinicFee} from '../redux/actions';

const useEditAddFee = ({
  successCallBack = () => {},
  errorCallBack = () => {},
}) => {
  const api = useApi();
  const snackbar = useSnackbar();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const form = useFormik({
    initialValues: {
      additionalFeeID: null,
      amount: 0,
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      additionalFeeID: Yup.number().required(),
      amount: Yup.string(),
      // .typeError('Please enter a positive number')
      // .min(100, 'Fee must not be less then 100')
      // .positive('Please enter a positive number'),
    }),
    onSubmit: (values, {resetForm}) => {
      // console.log('valu', values);
      dispatch(setLoader(true));

      api
        .updateAdditionalFees({
          ...values,
          amount: values?.amount.replace(/[^0-9]/g, ''),
        })
        .then(res => {
          // console.log(res?.data, 'editted', successCallBack);

          // snackbar.show('success', 'Fee updated');
          // dispatch(updateClinicFee(values.feeAmount));
          successCallBack();
          resetForm();
        })
        .catch(err => {
          console.log(err.response, 'hee');
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
          }
          api?.sessionTimeOut(error);
          // const message = getErrorMessage(err);
          // snackbar.show('error', message);
          // setError(message);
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

export default useEditAddFee;
