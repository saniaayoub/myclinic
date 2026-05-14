import {useFormik} from 'formik';
import {useState} from 'react';
import {useSelector} from 'react-redux';
import moment from 'moment';
import {Alert} from 'react-native';
import {useDispatch} from 'react-redux';
import * as Yup from 'yup';
import {useApi} from '../api';
import {validation} from '../api/customtest';
import {setClinic, setLoader} from '../redux/actions';

const useEditRequestPatientNew = ({successCallBack}) => {
  const api = useApi();

  const {role, settingsData, clinicDetails, followupObject} = useSelector(
    state => state.auth,
  );
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const form = useFormik({
    initialValues: {
      patientId: '',
      additionalCharges: '',
      waiveAmount: '',
      isAppointment: false,
      isOpd: true,
      appointmentIsOpd: false,
      appointmentStartDateTime: '',
      appointmentEndDateTime: '',
      appointmentAppliedFees: [],
      collectedAmount: null,
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      patientId: Yup.number().required('Patient Id is required'),
      additionalCharges: Yup.string(),
      waiveAmount: Yup.string(),
      isAppointment: Yup.boolean(),
      appointmentIsOpd: Yup.boolean(),
      appointmentStartDateTime: Yup.string(),
      appointmentEndDateTime: Yup.string(),
      appointmentAppliedFees: Yup.array(),
    }),
    onSubmit: (values, {resetForm}) => {
      dispatch(setLoader(true));
      console.log(
        {
          ...values,
          additionalCharges: values?.additionalCharges
            ? Number(values?.additionalCharges?.replace(/[^0-9]/g, ''))
            : 0,
          waiveAmount: values?.waiveAmount
            ? Number(values?.waiveAmount?.replace(/[^0-9]/g, ''))
            : 0,
          isAppointment: values?.isAppointment,
          appointmentIsOpd: values?.appointmentIsOpd,
          appointmentAppliedFees: values?.appointmentAppliedFees,
          appointmentStartDateTime: values?.appointmentStartDateTime
            ? values?.appointmentStartDateTime
            : null,
          appointmentEndDateTime: values?.appointmentEndDateTime
            ? values?.appointmentEndDateTime
            : null,
          collectedAmount:
            values?.collectedAmount &&
            typeof values?.collectedAmount == 'string'
              ? Number(values?.collectedAmount?.replace(/[^0-9]/g, ''))
              : values?.collectedAmount,
        },
        'data',
      );
      api
        .editRequestPatientNew({
          ...values,
          additionalCharges: values?.additionalCharges
            ? Number(values?.additionalCharges?.replace(/[^0-9]/g, ''))
            : 0,
          waiveAmount: values?.waiveAmount
            ? Number(values?.waiveAmount?.replace(/[^0-9]/g, ''))
            : 0,
          isAppointment: values?.isAppointment,
          appointmentIsOpd: values?.appointmentIsOpd,
          appointmentAppliedFees: values?.appointmentAppliedFees,
          appointmentStartDateTime: values?.appointmentStartDateTime
            ? values?.appointmentStartDateTime
            : null,
          appointmentEndDateTime: values?.appointmentEndDateTime
            ? values?.appointmentEndDateTime
            : null,
          collectedAmount:
            values?.collectedAmount &&
            typeof values?.collectedAmount == 'string'
              ? Number(values?.collectedAmount?.replace(/[^0-9]/g, ''))
              : values?.collectedAmount,
        })
        .then(res => {
          validation({
            response: res?.data,

            onResCode200: () => {
              let check2 =
                settingsData?.smsIsAuto &&
                settingsData?.smsIsCreationOfAppointment &&
                followupObject;
              check2
                ? dispatch(
                    setClinic([
                      {
                        ...clinicDetails[0],
                        consumedNoOfSMS: clinicDetails[0].consumedNoOfSMS + 1,
                      },
                    ]),
                  )
                : null;
              let check1 =
                settingsData?.smsIsAuto && settingsData?.smsIsInvoice;
              check1
                ? dispatch(
                    setClinic([
                      {
                        ...clinicDetails[0],
                        consumedNoOfSMS: clinicDetails[0].consumedNoOfSMS + 1,
                      },
                    ]),
                  )
                : null;
              resetForm();
              successCallBack();
            },
            onResCode404: () => {
              Alert.alert(res?.data?.headers?.msg);
            },
            onResCode403: () => {
              Alert.alert(res?.data?.headers?.msg);
            },
            onResCode422: () => {
              Alert.alert(res?.data?.headers?.msg);
            },
            onResCode500: () => {
              successCallBack();
            },
          });
        })
        .catch(error => {
          if (error?.response?.data?.header?.code === 422) {
            Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
          }
          if (error?.response?.status == 500) {
            successCallBack();
          }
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

export default useEditRequestPatientNew;
