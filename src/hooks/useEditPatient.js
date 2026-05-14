import {useFormik} from 'formik';
import {useState} from 'react';
import {useSelector} from 'react-redux';
import {useDispatch} from 'react-redux';
import * as Yup from 'yup';
import {useApi} from '../api';
import {setLoader} from '../redux/actions';
import getErrorMessage from '../utils/getErrorMessage';
import useGetClinicDashboard from './useGetClinicDashboard';
import {validation} from '../api/customtest';
const reg = new RegExp(
  /^(?:\d{1,2}(\.\d{1,2})?|110(\.0{1,2})?|110(\.0{1,2})?)$/,
);
const reg1 = new RegExp(/^(?:\d{1,2}|100|110)$/);

const nameRegex = new RegExp(/^[A-Za-z\s]+$/);
const useEditPatient = ({onSuccess, onFailure}) => {
  const dispatch = useDispatch();
  const api = useApi();
  const {role, session} = useSelector(state => state.auth);
  const clinicDashboard = useGetClinicDashboard(session);

  const isDoctor = role === 'Doctor';
  let clinicID;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const form = useFormik({
    initialValues: {
      patientID: '',
      // firstName: '',
      // lastName: '',
      patientName: '',
      gender: '',
      dateOfBirth: '',
      email: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      patientID: Yup.number().required('Patient ID is required'),
      patientName: Yup.string()
        .matches(nameRegex, 'Name can only contain alphabets')
        // .required('Patient name is required')
        .min(3, 'Patient name must have minimum 3 characters'),
      gender: Yup.string()
        .required('Gender is required')
        .oneOf(['Male', 'Female', 'other'], 'Invalid gender'),
      dateOfBirth: Yup.string(),
      email: Yup.string().email('Invalid email'),
      // .matches(reg1, 'Age is surpassed')
      // .matches(reg, 'Invalid age'),
    }),
    onSubmit: (values, {resetForm}) => {
      dispatch(setLoader(true));
      (isDoctor
        ? api.editPatientDetails({...values})
        : api.editPatientDetails({clinicID, ...values})
      )
        .then(res => {
          console.log(res.data, 'success');

          validation({
            response: res?.data,
            onResCode200: () => {
              onSuccess();

              clinicDashboard.fetch(false);
            },
            onResCode401: () => {
              api?.sessionTimeOut(res?.data);
              return;
            },
            onResCode422: () => {
              onFailure(res?.data?.headers?.msg);
              return;
            },
            onResCode409: () => {
              onFailure(res?.data?.headers?.msg);
              return;
            },
          });
          // navigation.goBack();
          // // resetForm();
          // // snackbar.show("error", "Patient added");
          // if (clinicID) {
          //   // navigate("/pa", { state: { clinicID }, replace: true });
          // } else {
          //   // navigate(-1);
          // }
        })
        .catch(error => {
          console.log(error.response, 'error');
          if (error?.response?.data?.header?.code === 422) {
            onFailure(error.response?.data?.body?.errors[0].msg);
            return;
          }
          onFailure(error?.response?.data?.header?.msg);
          const message = getErrorMessage(error);
          setError(message);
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

export default useEditPatient;
