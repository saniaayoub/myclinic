import {useFormik} from 'formik';
import {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
// import { useNavigate, useParams } from "react-router-dom";
import * as Yup from 'yup';
import {useApi} from '../api';
import {useSnackbar} from '../context/Snackbar.context';
import getErrorMessage from '../utils/getErrorMessage';
import {PhoneRegex} from '../utils/regex';
import useGetPatients from './useGetPatients';
import {useDispatch} from 'react-redux';
import {setFollowUpObject, setLoader} from '../redux/actions';
import moment from 'moment';
import {Alert} from 'react-native';

const useEditRequestPatient = ({successCallBack = () => {}}) => {
  const api = useApi();

  // const params = useParams();
  //   const snackbar = useSnackbar();
  // const {navigate} =useNavigation()
  const {role} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const isDoctor = role === 'Doctor';

  let clinicID;

  // if (!isDoctor) {
  //   clinicID = params.clinicID;
  // }

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const form = useFormik({
    initialValues: {
      patientID: '',
      additionalCharges: '',
      waiveAmount: '',
      followUpAppointment: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      patientID: Yup.number().required('Patient ID is required'),
      additionalCharges: Yup.number()
        .typeError('Please enter a positive number')
        .min(100, 'Fee must not be less then 100')
        .positive('Please enter a positive number'),
      waiveAmount: Yup.number()
        .typeError('Please enter a positive number')
        .min(100, 'Fee must not be less then 100')
        .positive('Please enter a positive number'),
      followUpAppointment: Yup.string(),
    }),
    onSubmit: (values, {resetForm}) => {
      dispatch(setLoader(true));
      console.log(values, 'submit');
      // var a = new Date();
      // let formatedDate = moment(a).format('YYYY-MM-DD');
      // console.log(formatedDate, 'date');
      api
        .editRequestPatient({
          ...values,
          additionalCharges: values.additionalCharges
            ? Number(values.additionalCharges)
            : 0,
          waiveAmount: Number(values.waiveAmount ? values.waiveAmount : 0),
          followUpAppointment: values.followUpAppointment
            ? values.followUpAppointment
            : '0000-00-00T00:00:00.000Z',
        })
        .then(res => {
          console.log(res.data, 'edit request');
          resetForm();
          successCallBack();
          dispatch(setFollowUpObject(null))
          // snackbar.show("error", "Patient added");
        })
        .catch(error => {
          console.log(error.response?.data);
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
          }
          if (error?.response?.data?.header?.code === 404) {
            Alert.alert(error?.response?.data?.header?.msg);
          }
          if (error?.response?.status == 500) {
            successCallBack();
          }
          // console.log(error.response);
          // const message = getErrorMessage(error);
          // setError(message);
          // snackbar.show("error", message);
          api?.sessionTimeOut(error);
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

export default useEditRequestPatient;
