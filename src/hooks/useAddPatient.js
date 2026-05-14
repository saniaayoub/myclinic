import {useFormik} from 'formik';
import {useState} from 'react';
import {useSelector} from 'react-redux';
import * as Yup from 'yup';
import {useApi} from '../api';
import getErrorMessage from '../utils/getErrorMessage';
import {PhoneRegex} from '../utils/regex';
import {useDispatch} from 'react-redux';
import {setLoader} from '../redux/actions';

const useAddPatient = () => {
  const api = useApi();
  const {clinicId} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const dispatch = useDispatch();

  const form = useFormik({
    initialValues: {
      cellNumber: '',
      patientName: '',
      gender: '',
      age: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      cellNumber: Yup.string()
        .required('Required')
        .matches(PhoneRegex, {message: 'Invalid cell number'}),
      patientName: Yup.string().required('Required'),
      gender: Yup.string().required('Required'),
      age: Yup.number().required(),
    }),
    onSubmit: ({cellNumber, patientName, gender, age}, {resetForm}) => {
      dispatch(setLoader(true));
      api
        .addPatient({
          clinicId: clinicId,
          countryCode: '+92',
          cellNumber,
          patientName,
          gender,
          age,
        })
        .then(res => {
          setSuccess(true);
          resetForm();
        })
        .catch(error => {
          // console.log(error);
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
          }
          api?.sessionTimeOut(error);
          setError(getErrorMessage(error));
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

export default useAddPatient;
