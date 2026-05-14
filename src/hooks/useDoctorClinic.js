import {useFormik} from 'formik';
import {useEffect, useState} from 'react';
import {Alert} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import * as Yup from 'yup';
import {useApi} from '../api';
import {validation} from '../api/customtest';
import {
  setClinic,
  setLoader,
  setSendNextData,
  setSession,
} from '../redux/actions';
import getErrorMessage from '../utils/getErrorMessage';
import useGetClinicDashboard from './useGetClinicDashboard';

const useDoctorClinic = (mode = 'current') => {
  const api = useApi();
  const dispatch = useDispatch();

  const {clinicDetails, settingsData, session, index} = useSelector(
    state => state.auth,
  );

  const feeAmount = clinicDetails[0]?.clinicFees;
  const clinicDashboard = useGetClinicDashboard(session);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionDetails, setSessionDetails] = useState(null);
  const [sessionError, setSessionError] = useState(null);

  const [queueLoading, setQueueLoading] = useState(false);
  const [queueDetails, setQueueDetails] = useState([]);
  const [queueError, setQueueError] = useState(null);

  const [waiveLoading, setWaiveLoading] = useState(false);
  const [requestNextLoading, setRequestNextLoading] = useState(false);
  const [sendNextLoading, setSendNextLoading] = useState(false);
  const [sessionSuccess, setSessionSuccess] = useState(false);

  const startSession = () => {
    dispatch(setLoader(true));

    api
      .startSession({clinicID: null})
      .then(res => {
        console.log(res, 'start session');
        validation({
          response: res?.data,
          onResCode200: () => {
            getSession();
            setSessionSuccess(true);
          },
          onResCode403: () => {
            Alert.alert(res?.data?.headers?.msg);
          },
          onResCode422: () => {
            Alert.alert(res?.data?.headers?.msg);
          },
        });
      })
      .catch(error => {
        if (error?.response?.data?.headers?.code === 422) {
          Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
        }
        if (error?.response?.data?.headers?.code === 403) {
          Alert.alert(error?.response?.data?.headers?.msg);
        }
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const endSession = (successCallback = () => {}) => {
    dispatch(setLoader(true));

    api
      .endSession({clinicID: null})
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            getSession();
            successCallback();
            getQueue();
            setSessionSuccess(false);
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
        });
      })
      .catch(error => {
        console.log('error end', error);
        // if (error.response.status == 403) {
        //   Alert.alert('Access Denied');
        // }
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const reset = () => {
    setSessionLoading(false);
    setSessionDetails(null);
    setSessionError(null);
    setQueueLoading(false);
    setQueueDetails([]);
    setQueueError(null);
  };

  const getSession = load => {
    load ? dispatch(setLoader(true)) : null;
    // reset();
    // console.log(load, 'load');
    setSessionError(null);

    api
      .getSession()
      .then(res => {
        console.log(res?.data, 'newww');
        validation({
          response: res?.data,
          onResCode200: () => {
            setSessionDetails(res?.data?.body);
            dispatch(setSession(res?.data?.body?.isActive));
          },
          onResCode403: () => {
            Alert.alert(res?.data?.headers?.msg);
          },
          onResCode404: () => {
            // console.log(res?.data, 'aa');
            dispatch(setSession(false));
            // Alert.alert(res?.data?.headers?.msg)
          },
        });
      })
      .catch(error => {
        console.log(error, 'here3');
        // api?.sessionTimeOut(error);
      })
      .finally(() => {
        load && dispatch(setLoader(false));
      });
  };

  const getQueue = load => {
    load && dispatch(setLoader(true));

    if (sessionDetails?.isActive) {
      api
        .getPatientQueue({clinicID: null})
        .then(res => {
          console.log(res, 'reee');
          validation({
            response: res?.data,
            onResCode200: () => {
              const data = res?.data?.body;
              setQueueDetails(data);
            },
            onResCode403: () => {
              Alert?.alert(res?.data?.headers?.msg);
              setQueueDetails([]);
            },
            onResCode422: () => {
              setQueueDetails([]);
            },
          });
        })
        .catch(error => {
          setQueueDetails([]);
          // api?.sessionTimeOut(error);

          api?.sessionTimeOut(error);
        })
        .finally(() => {
          load && dispatch(setLoader(false));
          // setQueueLoading(false);
        });
    } else {
      load && dispatch(setLoader(false));
    }
  };

  useEffect(() => {
    getSession(true);
  }, [index]);

  useEffect(() => {
    dispatch(setSendNextData(currentPatient));
  }, [currentPatient]);

  useEffect(() => {
    if (mode && sessionDetails) {
      getQueue();
    }
  }, [mode, sessionDetails]);

  let currentPatient;
  let uncheckedPatients = queueDetails;

  if (queueDetails?.length) {
    const firstPatient = queueDetails.at(0);
    if (firstPatient.isDoctorChecked === false) {
      [currentPatient, ...uncheckedPatients] = queueDetails;
    }
  }

  const waiveFee = waiveAmount => {
    if (currentPatient) {
      dispatch(setLoader(true));

      setWaiveLoading(true);
      api
        .waivePatientFee({patientID: currentPatient.PatientID, waiveAmount})
        .then(res => {
          validation({
            response: res?.data,
            onResCode200: () => {
              // getSession();
              getQueue();
              clinicDashboard.fetch(false);
            },
            onResCode403: () => {
              Alert.alert(res?.data?.headers?.msg);
            },
          });
        })
        .catch(error => {
          api?.sessionTimeOut(error);
        })
        .finally(() => {
          dispatch(setLoader(false));

          setWaiveLoading(false);
        });
    }
  };

  const requestNextPatient = ({patientID}, successCallback = () => {}) => {
    dispatch(setLoader(true));

    setRequestNextLoading(true);

    api
      .requestNextPatientDoctor({patientID: patientID})
      .then(res => {
        console.log(res?.data);
        validation({
          response: res?.data,
          onResCode200: () => {
            console.log(res?.data, 'settt');
            let check1 = settingsData?.smsIsAuto && settingsData?.smsIsInvoice;
            check1
              ? dispatch(
                  setClinic([
                    {
                      ...clinicDetails[index],
                      consumedNoOfSMS: clinicDetails[index].consumedNoOfSMS + 1,
                    },
                  ]),
                )
              : null;

            getSession();
            successCallback();
            getQueue();
            clinicDashboard.fetch(false);
          },
          onResCode401: () => {
            api.sessionTimeOut(res?.data);
          },
          onResCode404: () => {
            Alert.alert(res?.data?.headers?.msg);
          },
        });
      })
      .catch(error => {
        console.log('erer', error);
        api?.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
        setRequestNextLoading(false);
      });
    // }
  };

  const deletePatientFromQueue = (clinicID, patientID) => {
    dispatch(setLoader(true));

    api
      .deletePatientFromQueue(clinicID, patientID)
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            getQueue();

            clinicDashboard.fetch(false);
          },
        });
      })
      .catch(error => {
        console.log(error, 'delete eerror');
        const message = getErrorMessage(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
        setRequestNextLoading(false);
      });
  };

  const sendNextPatient = (newPatientID, successCallback = () => {}) => {
    dispatch(setLoader(true));
    console.log(newPatientID, 'here');
    api
      .doctorsendNextPatient({patientId: newPatientID})
      .then(res => {
        console.log(res?.data, ' sent');
        validation({
          response: res?.data,
          onResCode200: () => {
            successCallback();
            getSession();
            getQueue();
            clinicDashboard.fetch(false);
          },
          onResCode403: () => {
            Alert.alert(res?.data?.headers?.msg);
          },
          // onResCode401
        });
      })
      .catch(error => {
        console.log(error, 'cant send');
      })
      .finally(() => {
        dispatch(setLoader(false));

        setSendNextLoading(false);
      });
  };

  const waiveForm = useFormik({
    initialValues: {
      waiveAmount: '',
    },
    isInitialValid: false,
    validationSchema: Yup.object().shape({
      waiveAmount: Yup.number()
        .required('Waive amount is required')
        .max(feeAmount, 'Cannot be greater than actual fee'),
    }),
    onSubmit: (values, {resetForm}) => {
      waiveFee(values.waiveAmount);
      resetForm();
    },
  });

  const getWaiveAmountByPercentage = percentage => {
    return (feeAmount * percentage) / 100;
  };

  const setWaiveAmountByPercentage = percentage => {
    waiveForm.setFieldValue(
      'waiveAmount',
      getWaiveAmountByPercentage(percentage),
    );
  };

  const value = {
    session: {
      loading: sessionLoading,
      data: sessionDetails,
      error: sessionError,
      start: startSession,
      end: endSession,
      fetch: getSession,
      sessionSuccess: sessionSuccess,
    },
    queue: {
      loading: queueLoading,
      currentPatient,
      waiveForm,
      waiveLoading,
      data: uncheckedPatients,
      error: queueError,
      fetch: getQueue,
      delete: deletePatientFromQueue,
      nextPatient: {
        request: requestNextPatient,
        loading: requestNextLoading,
      },
      sendNext: {
        send: sendNextPatient,
        loading: sendNextLoading,
      },
    },
    getWaiveAmountByPercentage,
    setWaiveAmountByPercentage,
  };

  return value;
};

export default useDoctorClinic;
