import {useFormik} from 'formik';
import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import * as Yup from 'yup';
import {useApi} from '../api';
import {setAccessToken, setClinic, setLoader} from '../redux/actions';
import getErrorMessage from '../utils/getErrorMessage';
import {PhoneRegex} from '../utils/regex';
import useGetPatients from './useGetPatients';

const nameRegex = new RegExp(/^[A-Za-z\s]+$/);

const useRegisterAddAppointment = ({onSuccess, onFailure}) => {
  const api = useApi();
  const dispatch = useDispatch();
  const {role, settingsData, clinicDetails} = useSelector(
    state => state.auth,
  );
  const [val, setVal] = useState();
  const isDoctor = role === 'Doctor';
  let clinicID;
  const getPatients = useGetPatients(clinicID);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setVal(null);
  }, [form?.values?.cellNumber, form?.values?.patientName]);

  const form = useFormik({
    initialValues: {
      cellNumber: '',
      patientName: '',
      gender: '',
      dateOfBirth: '',
      email: '',
      isOpd: true,
      appliedFees: [],
      appointmentStartDateTime: '',
      appointmentEndDateTime: '',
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
        .oneOf(['male', 'female'], 'Invalid gender'),
      dateOfBirth: Yup.string(),
      //   .matches(/^\d+([.]\d)?$/, 'Incorrect age')
      //   .required('Age is required'),
      email: Yup.string().email('Invalid email'),
      isOpd: Yup.boolean().required(),
      appliedFees: Yup.array(),
      appointmentStartDateTime: Yup.string().required(),
      appointmentEndDateTime: Yup.string().required(),
    }),
    onSubmit: (values, {resetForm}) => {
      console.log(values, 'hh');
      // Alert.alert('hande');
      // console.log(values?.age, 'age', 'messagee');
      dispatch(setLoader(true));

      (isDoctor
        ? api.registerAddAppointment({
            countryCode: '+92',
            ...values,
            cellNumber: cellNumber.substring(4, 16).split(' ').join(''),
            // age: Number(values.age),
            appliedFees: values.appliedFees,
            appointmentStartDateTime: values.appointmentStartDateTime,
            appointmentEndDateTime: values?.appointmentEndDateTime,
          })
        : api.registerAddAppointment({
            clinicID,
            countryCode: '+92',
            ...values,
            cellNumber: cellNumber.substring(4, 16).split(' ').join(''),
            // age: Number(values.age),
            appliedFees: values.appliedFees,
            appointmentStartDateTime: values.appointmentStartDateTime,
            appointmentEndDateTime: values?.appointmentEndDateTime,
          })
      )
        .then(res => {
          if (res?.data?.header?.msg) {
            // console.log(res.data, onSuccess, 'heererer');
            onSuccess();
          }
          // resetForm();
          // if (a) {
          //   setVal('+92');
          //   form.setFieldValue('age', null);
          //   Alert.alert('Patient Successfully Added');
          // }
          // if (!a) {
          //   navigation.goBack();
          // }
          // // snackbar.show("error", "Patient added");
          // if (clinicID) {
          //   // navigate("/pa", { state: { clinicID }, replace: true });
          // } else {
          //   // navigate(-1);
          // }
        })
        .catch(error => {
          console.log(error.response?.data?.header?.msg, 'errror1');
          // if (error?.response?.data?.header?.code === 409) {
          //   onFailure(error.response?.data?.header?.msg);
          // }
          // if (error?.response?.data?.header?.code === 422) {
          //   onFailure(error.response?.data?.header?.msg);
          // }
          if (error?.response?.data?.header?.code === 401) {
            api?.sessionTimeOut(error);
          }
          onFailure(error.response?.data?.header?.msg);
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

  const addPatientQueue = ({clinicID, patientID, temp}) => {
    // console.log(temp)
    dispatch(setLoader(true));
    // console.log(form.values,"data")
    // setLoading(true);
    (isDoctor
      ? api.addAppointment({
          patientID,
          isOpd: form.values.isOpd,
          appliedFees: temp,
          appointmentStartDateTime: values.appointmentStartDateTime,
          appointmentEndDateTime: values?.appointmentEndDateTime,
        })
      : api.addAppointment({
          clinicID,
          patientID,
          isOpd: form.values.isOpd,
          appliedFees: temp,
          appointmentStartDateTime: values.appointmentStartDateTime,
          appointmentEndDateTime: values?.appointmentEndDateTime,
        })
    )
      .then(res => {
        console.log(
          res?.data,
          clinicDetails[0]?.consumedNoOfSMS,
          'add appointment',
        );

        let check =
          settingsData?.smsIsAuto && settingsData?.smsIsCreationOfAppointment;
        check
          ? dispatch(
              setClinic([
                {
                  ...clinicDetails[0],
                  consumedNoOfSMS: clinicDetails[0].consumedNoOfSMS + 1,
                },
              ]),
            )
          : null;

        if (res?.data?.header?.msg) {
          console.log(res.data, onSuccess, 'heererer');
          onSuccess();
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
        console.log(error.response, 'errror');
        // if (error?.response?.data?.header?.code === 409) {
        //   onFailure(error.response?.data?.header?.msg);
        // }
        // if (error?.response?.data?.header?.code === 422) {
        //   onFailure(error.response?.data?.header?.msg);
        // }
        if (error?.response?.data?.header?.code === 401) {
          api?.sessionTimeOut(error);
        }
        onFailure(error.response?.data?.header?.msg);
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

export default useRegisterAddAppointment;
