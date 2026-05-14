import {useFormik} from 'formik';
import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import * as Yup from 'yup';
import {useApi} from '../api';
import {setAccessToken, setLoader} from '../redux/actions';
import getErrorMessage from '../utils/getErrorMessage';
import {PhoneRegex} from '../utils/regex';
import useGetPatients from './useGetPatients';
import {validation} from '../api/customtest';
import {Alert} from 'react-native';
import useGetClinicDashboard from './useGetClinicDashboard';

const nameRegex = new RegExp(/^[A-Za-z\s]+$/);

const useCreatePatient = ({onSuccess, onFailure}) => {
  const dispatch = useDispatch();
  const api = useApi();
  let clinicID;
  const {role, session} = useSelector(state => state.auth);
  const [val, setVal] = useState();
  const isDoctor = role === 'Doctor';

  const [error, setError] = useState(null);
  const getPatients = useGetPatients(clinicID);
  const [loading, setLoading] = useState(false);
  const clinicDashboard = useGetClinicDashboard(session);

  useEffect(() => {
    setVal(null);
  }, [form?.values?.cellNumber, form?.values?.patientName]);

  const form = useFormik({
    initialValues: {
      cellNumber: '',
      patientName: '',
      gender: '',
      // age: '',
      dateOfBirth: '',
      isOpd: true,
      appliedFees: [],
      email: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    // validate:true,
    validateOnMount: true,
    validateOnBlur: true,

    validationSchema: Yup.object().shape({
      cellNumber: Yup.string().required('Cell number is required'),
      patientName: Yup.string()
        .matches(nameRegex, 'Name can only contain alphabets')
        // .required('Patient name is required')
        .min(3, 'Patient name must have minimum 3 characters'),
      gender: Yup.string()
        .required('Gender is required')
        .oneOf(['male', 'female', 'other'], 'Invalid gender'),
      dateOfBirth: Yup.string(),
      //   .matches(/^\d+([.]\d)?$/, 'Incorrect age')
      //   .required('Age is required'),
      isOpd: Yup.boolean().required(),
      appliedFees: Yup.array(),
      email: Yup.string().email('Invalid email'),
    }),
    onSubmit: (values, {resetForm}) => {
      // Alert.alert('hande');
      console.log(values, 'messagee');
      dispatch(setLoader(true));

      (isDoctor
        ? api.registerAddPatient({
            countryCode: '+92',
            ...values,
            cellNumber: cellNumber.substring(4, 16).split(' ').join(''),
            // age: Number(values.age),
            appliedFees: values.appliedFees,
          })
        : api.registerAddPatient({
            clinicID,
            countryCode: '+92',
            ...values,
            cellNumber: cellNumber.substring(4, 16).split(' ').join(''),
            // age: Number(values.age),
            appliedFees: values.appliedFees,
          })
      )
        .then(res => {
          console.log('res,', res);
          validation({
            response: res?.data,
            onResCode200: () => {
              onSuccess(res?.data);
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
            onResCode500: () => {
              onFailure(res?.data?.headers?.msg);
              return;
            },
            onResCode409: () => {
              onFailure(res?.data?.headers?.msg);
              return;
            },
          });
        })
        .catch(error => {
          console.log(error, 'errror1');
          if (error?.response?.data?.headers?.code === 422) {
            onFailure(error.response?.data?.body?.errors[0].msg);
            return;
          }
          if (error?.response?.data?.headers?.code === 401) {
            api?.sessionTimeOut(error);
            return;
          }
          if (error?.response?.data?.headers?.code === 409) {
            onFailure(error?.response?.data?.headers?.msg);
            return;
          }
          onFailure(error.response?.data?.headers?.msg);
          const message = getErrorMessage(error);

          setError(message);
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    },
  });

  const {cellNumber} = form.values;

  const isPhoneValid = PhoneRegex.test(cellNumber);

  // useEffect(() => {
  //   if (isPhoneValid) {
  //     console.log(cellNumber, 'herer');
  //     getPatients.search(`+92${cellNumber}`);
  //   } else {
  //     getPatients.reset();
  //   }
  //   // eslint-disable-next-line
  // }, [cellNumber]);

  const addPatientQueue = ({clinicID, patientID, temp, opd}) => {
    // console.log(temp)
    dispatch(setLoader(true));
    // console.log(form.values,"data")
    // setLoading(true);
    // console.log(temp)

    console.log(
      {
        patientId: patientID,
        isOpd: opd,
        appliedFees: temp,
      },
      'form data',
    );
    (isDoctor
      ? api.addPatientQueue({
          patientId: patientID,
          isOpd: opd,
          appliedFees: temp,
        })
      : api.addPatientQueue({
          clinicID,
          patientId: patientID,
          isOpd: opd,
          appliedFees: temp,
        })
    )
      .then(res => {
        if (res?.data) {
          console.log(res.data, onSuccess, 'heererer');

          validation({
            response: res?.data,
            onResCode200: () => {
              console.log('1');
              onSuccess();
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
            },
          });
        }
        // console.log(res.data);
        // resetForm();
        // // form.resetForm();
        // if (a) {
        //   form.setFieldValue('age', null);
        //   setVal('+92');
        //   Alert.alert('Patient Successfully Added');
        // }
        // if (!a) {
        //   navigation.goBack();
        // }
        // // snackbar.show("success", "Patient Added");
        // if (clinicID) {
        //   // navigate("/pa", { state: { clinicID }, replace: true });
        // } else {
        //   // navigate(-1);
        // }
      })
      .catch(error => {
        console.log(error, 'errror');

        if (error?.response?.data?.header?.code === 422) {
          onFailure(error.response?.data?.body?.errors[0].msg);
          return;
        }
        if (error?.response?.data?.header?.code === 401) {
          api?.sessionTimeOut(error);
          return;
        }
        onFailure(error.response?.data?.headers?.msg);
        const message = getErrorMessage(error);
        setError(message);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  return {
    loading,
    error,
    form,
    val,
    setVal,
    getPatients: {
      ...getPatients,
      patients:
        !isPhoneValid || !getPatients.searchValue ? [] : getPatients.patients,
    },
    addPatientQueue,
  };
};

export default useCreatePatient;
