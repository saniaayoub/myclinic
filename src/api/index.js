import axios from 'axios';
import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  setAccessToken,
  setClinic,
  setLoader,
  setLoggedIn,
  setLogout,
  setNumber,
  setPADetails,
  setRefreshToken,
  setRole,
  setSettingsData,
  setUserName,
  verifyOtpToken,
} from '../redux/actions';
import getDoctorClinicId from '../utils/getDoctorClinicId';
// const url ='https://myclinic.quantumparadigm.io/backend'
import {Alert} from 'react-native';
import {validation} from './customtest';
import {persistor} from '../redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';

// correct new
const url = 'https://myclinic-staging.quantumparadigm.io';

// production url
// const url = 'https://myclinic.quantumparadigm.io';

const apiInstance = axios.create({
  baseURL: `${url}/api`,
});

const applyTokenInterceptor = token => {
  apiInstance.interceptors.request.use(config => {
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
};

export const useApi = () => {
  const dispatch = useDispatch();
  const {
    accessToken,
    refreshToken,
    index,
    VotpToken,
    clinicDetails,
    role,
    fcmToken,
  } = useSelector(state => state.auth);

  const doctorClinicID = getDoctorClinicId(clinicDetails, index, role);

  useEffect(() => {
    applyTokenInterceptor(accessToken);
  }, [accessToken]);

  const generateOtp = async ({role, userName}) => {
    try {
      const response = await apiInstance.post('auth/generate-otp-signup', {
        role,
        userName,
      });
      console.log('generateOtp API response:', response);
      return response;
    } catch (error) {
      console.log('generateOtp API error:', error);
      throw error;
    }
  };

  const generateOtpForgot = async ({countryCode, cellNumber, userName}) => {
    const payload = userName ? {userName} : {countryCode, cellNumber};
    const response = await apiInstance.post('auth/generate-otp-forgot', payload);

    return response;
  };

  const forgotPass = async ({password, auth}) => {
    const response = await apiInstance.post(
      'auth/forgot-password',
      {
        password,
      },
      {
        headers: {
          Authorization: `Bearer ${auth}`,
        },
      },
    );
    return response;
  };

  const verifyOtp = async ({otpCode, auth}) => {
    const response = await apiInstance.post(
      '/auth/verify-otp',
      {otpCode},
      {
        headers: {
          Authorization: `Bearer ${auth}`,
        },
      },
    );
    dispatch(verifyOtpToken(response.data?.body?.accessToken));
    return response;
  };

  const getSession = async ({clinicID} = {}) => {
    console.log(accessToken);
    const response = await apiInstance.post('/clinic/get-session', {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
    });

    return response;
  };

  const logout = async () => {
    const response = await apiInstance.post('/auth/logout', {
      deviceToken: fcmToken,
    });

    dispatch(setAccessToken(''));
    dispatch(setSettingsData({}));
    dispatch(setClinic([]));
    dispatch(setRefreshToken(''));
    dispatch(setRole(''));
    dispatch(setUserName(''));
    dispatch(setLogout());

    await AsyncStorage.clear();
    await AsyncStorage.setItem('exist', 'true');
    await persistor.purge();

    return response;
  };

  const sessionTimeOut = error => {
    if (error?.response?.data?.header?.code === 401) {
      if (accessToken) {
        dispatch(setAccessToken(''));
      }
    }
  };

  const startSession = async ({clinicID}) => {
    const response = await apiInstance.post('/clinic/start-session', {
      doctorClinicId: clinicID ? clinicID : doctorClinicID,
    });
    return response;
  };

  const endSession = async ({clinicID}) => {
    const response = await apiInstance.post('/clinic/end-session', {
      doctorClinicId: clinicID ? clinicID : doctorClinicID,
    });

    return response;
  };

  const addPatientQueue = async ({clinicID, patientId, isOpd, appliedFees}) => {
    const response = await apiInstance.post('/clinic/add-patient-queue', {
      doctorClinicId: clinicID || doctorClinicID,
      patientId,
      isOpd,
      appliedFees,
    });

    return response;
  };
  const addPrescription = async ({patientId, patientMedicine}) => {
    const response = await apiInstance.post('/doctor/add-prescription', {
      doctorClinicId: doctorClinicID,
      patientId: patientId,
      patientMedicine: patientMedicine,
    });
    return response;
  };

  const addDoctorNote = async ({patientId, note}) => {
    const response = await apiInstance.post('/doctor/add-doctor-note', {
      doctorClinicId: doctorClinicID,
      patientId: patientId,
      note: note,
    });
    return response;
  };
  const addLabTest = async ({
    patientId,
    patientLabTest,
    patientRadiologyTest,
  }) => {
    const response = await apiInstance.post('/doctor/add-test', {
      doctorClinicId: doctorClinicID,
      patientId: patientId,
      patientLabTest: patientLabTest,
      patientRadiologyTest: patientRadiologyTest,
    });
    return response;
  };
  const getPatientQueue = async ({clinicID}) => {
    const response = await apiInstance.post('/clinic/get-patient-queue', {
      doctorClinicId: clinicID ? clinicID : doctorClinicID,
    });

    return response;
  };

  const getPatientQueueChecked = async ({clinicID}) => {
    const response = await apiInstance.post(
      '/clinic/get-patient-queue-checked',
      {doctorClinicId: clinicID ? clinicID : doctorClinicID},
    );
    console.log(response, 'res hissss');

    return response;
  };

  const sendNextPatient = async (patientID, func, clinicID) => {
    const response = await apiInstance
      .post('/clinic/send-next-patient', {
        doctorClinicId: clinicID ? clinicID : doctorClinicID,
        patientID,
      })
      .then(res => {
        func();
      })
      .catch(e => {
        console.log('ee1', e?.response?.data);
      });

    return response;
  };

  const deletePatientFromQueue = async (clinicID, patientID) => {
    const response = await apiInstance.post(
      '/clinic/delete-from-patient-queue',
      {
        doctorClinicId: clinicID ? clinicID : doctorClinicID,
        patientId: patientID,
      },
    );

    return response;
  };
  const addVitalsApi = async ({
    doctorClinicId,
    patientId,
    bloodPressure,
    heartRate,
    temperature,
    spo2,
    sugarLevel,
    weight,
    height,
  }) => {
    const response = await apiInstance.post('/doctor/add-Vitals', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      bloodPressure: bloodPressure,
      heartRate: heartRate,
      temperature: temperature,
      spo2: spo2,
      sugarLevel: sugarLevel,
      weight: weight,
      height: height,
    });
    return response;
  };
  const getPendingPayments = async ({doctorClinicId}) => {
    const response = await apiInstance.post(
      'patient/get-pending-payments-patients',
      {
        doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      },
    );

    console.log(response, 'pending payments');
    return response;
  };
  const addLongTermCondition = async ({doctorClinicId, patientId, data}) => {
    const response = await apiInstance.post('/doctor/add-long-term-condition', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      data: data,
    });
    return response;
  };
  const addPreviousService = async ({doctorClinicId, patientId, data}) => {
    const response = await apiInstance.post('/doctor/add-previous-service', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      data: data,
    });
    return response;
  };

  const addDisability = async ({doctorClinicId, patientId, data}) => {
    const response = await apiInstance.post('/doctor/add-disability', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      data: data,
    });
    return response;
  };

  const addSymptom = async ({doctorClinicId, patientId, data}) => {
    const response = await apiInstance.post('/doctor/add-symptom', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      data: data,
    });
    return response;
  };
  const addDiagnosis = async ({doctorClinicId, patientId, data}) => {
    const response = await apiInstance.post('/doctor/add-diagnosis', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      data: data,
    });
    return response;
  };
  const addDrugAllergy = async ({doctorClinicId, patientId, data}) => {
    const response = await apiInstance.post('/doctor/add-drug-allergy', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      data: data,
    });
    return response;
  };
  const addPreviousMedication = async ({doctorClinicId, patientId, data}) => {
    const response = await apiInstance.post('/doctor/add-previous-medication', {
      doctorClinicId: doctorClinicId ? doctorClinicId : doctorClinicID,
      patientId: patientId,
      data: data,
    });
    return response;
  };

  const appointManage = async data => {
    const response = await apiInstance.post(
      '/profile/update-appointments',
      data,
    );

    return response;
  };
  const getMedicalInfo = async ({clinicID, patientId}) => {
    const response = await apiInstance.post(
      '/clinic/get-patient-medical-information',
      {
        doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
        patientId: patientId,
      },
    );
    return response;
  };
  const getOPDetailas = async ({clinicID, patientId}) => {
    const response = await apiInstance.post(
      '/clinic/get-patient-medical-information',
      {
        doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
        patientId: patientId,
      },
    );
    return response;
  };
  const editCheckedPatient = async ({
    clinicID,
    patientId,
    additionalCharges,
    waiveAmount,
    isAppointment,
    appointmentIsOpd,
    appointmentAppliedFees,
    appointmentStartDateTime,
    appointmentEndDateTime,
  }) => {
    let body = {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      patientId: patientId,
      additionalCharges: additionalCharges,
      waiveAmount: waiveAmount,
      isAppointment: isAppointment,
      appointmentIsOpd: appointmentIsOpd,
      appointmentAppliedFees: appointmentAppliedFees,
      appointmentStartDateTime: appointmentStartDateTime,
      appointmentEndDateTime: appointmentEndDateTime,
    };
    console.log('body', body);
    const response = await apiInstance.post(
      '/clinic/edit-checked-patient',
      body,
    );
    return response;
  };
  const getAdditionalFees = async clinicID => {
    // console.log(clinicID, doctorClinicID, 'id');
    const response = await apiInstance.post('/clinic/get-additional-fees', {
      doctorClinicId: clinicID ? clinicID : doctorClinicID,
    });
    return response;
  };

  const editPatientQueuFees = async body => {
    const response = await apiInstance.post(
      '/clinic/edit-patient-queue-fees',
      body,
    );

    return response;
  };

  const refresh = async () => {
    // console.log('old', 'refresh', accessToken, 'sags', refreshToken);

    if (accessToken && refreshToken) {
      // console.log('refresh');
      const response = await apiInstance.post('/auth/refresh-token', {
        refreshToken,
      });

      return response;
    } else {
      throw new Error('Out of session');
    }
  };

  const logIn = async ({userName, password, deviceToken, version}) => {
    const response = await apiInstance.post('/auth/login', {
      userName,
      password,
      deviceToken: deviceToken ?? (fcmToken ? fcmToken : 'aa'),
      version: 'v2.0.2',
    });
    console.log(response?.data, 'response login');

    validation({
      response: response?.data,
      onResCode200: async () => {
        dispatch(setLoader(true));
        const resolvedCellNumber =
          response?.data?.body?.cellNumber ??
          response?.data?.body?.clinicData?.cellNumber ??
          response?.data?.body?.clinicData?.secondPhoneNumber;
        if (resolvedCellNumber) {
          const digitsOnly = resolvedCellNumber.toString().replace(/[^\d]/g, '');
          const normalized = digitsOnly.startsWith('92')
            ? digitsOnly.slice(2)
            : digitsOnly.startsWith('0')
            ? digitsOnly.slice(1)
            : digitsOnly;
          dispatch(setNumber(normalized));
        }
        dispatch(setClinic(response?.data?.body?.clinicData));
        dispatch(setLoggedIn(true));
        dispatch(setRefreshToken(response?.data?.body?.refreshToken));
        dispatch(setRole(response?.data?.body?.role));
        dispatch(setUserName(response?.data?.body?.userName));
        dispatch(setAccessToken(response?.data?.body?.accessToken));
        dispatch(setSettingsData(response?.data?.body?.settingsData));
        dispatch(setLoader(false));
        AsyncStorage.setItem(
          'clinicData',
          JSON.stringify(response?.data?.body?.clinicData),
        );
        AsyncStorage.setItem(
          'settingsData',
          JSON.stringify(response?.data?.body?.settingsData),
        );
        AsyncStorage.setItem(
          'accessToken',
          JSON.stringify(response?.data?.body?.accessToken),
        );
        AsyncStorage.setItem(
          'role',
          JSON.stringify(response?.data?.body?.role),
        );
        AsyncStorage.setItem(
          'userName',
          JSON.stringify(response?.data?.body?.userName),
        );
        AsyncStorage.setItem(
          'refreshToken',
          JSON.stringify(response?.data?.body?.refreshToken),
        );
        AsyncStorage.setItem('isLoggedIn', JSON.stringify(true));
      },
      onResCode404: () => {
        Alert.alert(response?.data?.headers?.msg);
      },
      onResCode401: () => {
        Alert.alert(response?.data?.headers?.msg);
      },
      onResCode500: () => {
        Alert.alert(response?.data?.headers?.msg);
      },
    });
    return response;
  };

  const registerDoctor = async ({
    password,
    title,
    fullName,
    gender,
    dateOfBirth,
    clinicName,
    clinicAddress,
    clinicState,
    clinicCity,
    speciality,
    feeAmount,
    secondaryCountryCode,
    secondaryCellNumber,
  }) => {
    const response = await apiInstance.post(
      '/auth/register-doctor',
      {
        password,
        title,
        fullName,
        gender,
        dateOfBirth,
        clinicName,
        clinicAddress,
        clinicState,
        clinicCity,
        speciality,
        feeAmount,
        secondaryCountryCode,
        secondaryCellNumber,
      },
      {
        headers: {
          Authorization: `Bearer ${VotpToken}`,
        },
      },
    );
    return response;
  };
  const addMergeSubscription = async ({
    packageId,
    smsPackageId,
    paymentMethod,
  }) => {
    const response = await apiInstance.post('/doctor/add-merge-subscription', {
      packageId,
      smsPackageId,
      paymentMode: paymentMethod,
    });
    return response;
  };
  const registerPA = async ({
    password,
    title,
    fullName,
    dateOfBirth,
    secondaryCountryCode,
    secondaryCellNumber,
    gender,
  }) => {
    const response = await apiInstance.post(
      '/auth/register-pa',
      {
        password,
        title,
        fullName,
        dateOfBirth,
        secondaryCountryCode,
        secondaryCellNumber,
        gender,
      },
      {
        headers: {
          Authorization: `Bearer ${VotpToken}`,
        },
      },
    );
    return response;
  };

  const deletePA = async () => {
    const response = await apiInstance.post('/doctor/delete-pa', {
      doctorClinicId: doctorClinicID,
    });
    sessionTimeOut(response);
    dispatch(setPADetails({paExist: false, cellNumber: null, fullName: null}));
    return response;
  };

  const registerPAByDoctor = async ({countryCode, cellNumber}) => {
    console.log({
      doctorClinicId: doctorClinicID,
      countryCode,
      cellNumber,
    });
    const response = await apiInstance.post('/doctor/register-pa', {
      doctorClinicId: doctorClinicID,
      countryCode,
      cellNumber,
    });

    return response;
  };

  const replacePAByDoctor = async ({countryCode, cellNumber}) => {
    const response = await apiInstance.post('/doctor/replace-pa', {
      doctorClinicId: doctorClinicID,
      countryCode,
      cellNumber,
    });

    return response;
  };

  const getDoctorDashboard = async () => {
    const response = await apiInstance.post('/Doctor/get-doctor-dashboard', {
      doctorClinicId: doctorClinicID,
    });
    return response;
  };

  const getPackages = async () => {
    const response = await apiInstance.post('/doctor/get-packages');

    return response;
  };

  const getSMSPackages = async () => {
    const response = await apiInstance.post('/doctor/get-sms-packages');

    return response;
  };

  const getSMSSubscription = async ({pageNumber, pageSize, isPaid}) => {
    const response = await apiInstance.post('/doctor/get-sms-subscriptions', {
      pageNumber,
      pageSize,
      isPaid,
    });

    return response;
  };

  const getSubscription = async ({pageNumber, pageSize, isPaid}) => {
    const response = await apiInstance.post('/doctor/get-subscriptions', {
      pageNumber,
      pageSize,
      filter: {doctorClinicId: doctorClinicID, isPaid: isPaid},
    });

    return response;
  };
  const getTest = async () => {
    const response = await apiInstance.post('/doctor/get-test', {});
    return response;
  };
  const getClinicDashboard = async () => {
    const response = await apiInstance.post('/doctor/get-clinic-dashboard', {
      doctorClinicId: doctorClinicID,
    });

    return response;
  };

  const requestNextPatientDoctor = async ({patientID}) => {
    // console.log(patientID, 'uddsd', doctorClinicID);
    let body = {
      doctorClinicId: doctorClinicID,
      patientId: patientID,
    };
    const response = await apiInstance.post(
      '/doctor/request-next-patient',
      body,
    );

    return response;
  };
  const editRequestPatient = async ({
    patientID,
    additionalCharges,
    waiveAmount,
    followUpAppointment,
  }) => {
    let body = {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      patientID: patientID,
      additionalCharges: additionalCharges,
      waiveAmount: waiveAmount,
      followUpAppointment: followUpAppointment,
    };
    // console.log('body', body);
    const response = await apiInstance.post(
      '/doctor/edit-request-patient',
      body,
    );

    return response;
  };
  const getAppointmentsSlot = async ({clinicID, date, timezone}) => {
    const response = await apiInstance.post(
      '/appointment/get-appointment-slots',
      {
        doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
        date: date,
        timezone: 'Asia/Karachi',
      },
    );
    console.log(
      {
        doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
        date: date,
        timezone: 'Asia/Karachi',
      },
      'payload',
    );
    sessionTimeOut(response);
    return response;
  };
  const getAppointments = async ({startDateTime, endDateTime, clinicID}) => {
    const response = await apiInstance.post('/appointment/get-appointments', {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      startDateTime,
      endDateTime,
    });

    return response;
  };
  const addAdditionalFees = async ({description, amount, clinicID}) => {
    console.log(amount, description, 'aaaa');
    if (doctorClinicID) {
      const response = await apiInstance.post('/doctor/add-additional-fees', {
        serviceName: description,
        serviceFees: amount,
        doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      });

      return response;
    }
  };
  const updateAdditionalFees = async ({additionalFeeID, amount}) => {
    const response = await apiInstance.post('/doctor/update-additional-fees', {
      serviceId: additionalFeeID,
      serviceFees: amount,
    });
    // console.log(response, 'hello');

    return response;
  };
  const deleteAdditionalFees = async ({additionalFeeID}) => {
    const response = await apiInstance.post('doctor/delete-additional-fees', {
      serviceId: additionalFeeID,
    });

    return response;
  };
  const waivePatientFee = async ({patientID, waiveAmount}) => {
    const response = await apiInstance.post('/doctor/waive-patient-fee', {
      doctorClinicId: doctorClinicID,
      patientID,
      waiveAmount,
    });

    return response;
  };

  const addSubscription = async ({PackageId, PaymentMode}) => {
    console.log(PackageId, PaymentMode);
    const response = await apiInstance.post('/doctor/add-subscription', {
      PackageId,
      PaymentMode,
    });
    console.log(response, 'responsessssadd');
    return response;
  };
  //  doctor/add-merge-subscription

  const addSMSSubscription = async ({PackageId, PaymentMode}) => {
    console.log(PackageId, PaymentMode, 'aoaooa');
    const response = await apiInstance.post('/doctor/add-sms-subscription', {
      PackageId,
      PaymentMode: PaymentMode,
    });
    console.log(response, 'responsessssbbbb');
    return response;
  };

  const deleteSMSSubscription = async ({subscriptionID}) => {
    const response = await apiInstance.post('/doctor/delete-sms-subscription', {
      subscriptionID,
    });

    return response;
  };

  const deleteSubscription = async ({subscriptionID}) => {
    const response = await apiInstance.post('/doctor/delete-subscription', {
      subscriptionID,
    });

    return response;
  };

  const getUnPaidSubscription = async () => {
    const response = await apiInstance.post('/doctor/get-unpaid-subscriptions');

    return response;
  };

  const getPaidSubscription = async () => {
    const response = await apiInstance.post('/doctor/get-paid-subscriptions');
    console.log(response, 'fdinalll');
    return response;
  };

  const getStatistics = async ({timeRange, timezone}) => {
    const response = await apiInstance.post('/doctor/get-statistics', {
      timeRange,
      timezone,
      // startDate,
      // endDate,
    });

    return response;
  };

  const getGraphs = async ({graphType}) => {
    const response = await apiInstance.post('/doctor/get-graphs', {
      graphType,
    });

    return response;
  };
  const editPatientDetails = async ({
    clinicID,
    patientID,
    patientName,
    gender,
    dateOfBirth,
  }) => {
    const response = await apiInstance.post('patient/edit-patient-details', {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      patientID,
      patientName,
      gender,
      dateOfBirth,
    });

    return response;
  };
  const addPatient = async ({
    clinicID,
    countryCode,
    cellNumber,
    patientName,
    gender,
    dateOfBirth,
  }) => {
    const response = await apiInstance.post('/patient/register-patient', {
      doctorClinicId: clinicID || doctorClinicID,
      countryCode,
      cellNumber,
      patientName,
      gender,
      dateOfBirth,
    });

    return response;
  };

  const registerAddPatient = async ({
    clinicID,
    countryCode,
    cellNumber,
    patientName,
    gender,
    dateOfBirth,
    appliedFees,
    isOpd,
  }) => {
    const response = await apiInstance.post(
      '/patient/register-and-add-patient',
      {
        doctorClinicId: clinicID || doctorClinicID,
        countryCode,
        cellNumber,
        patientName,
        gender,
        dateOfBirth,
        appliedFees,
        isOpd,
      },
    );

    return response;
  };
  const registerAddAppointment = async ({
    clinicID,
    countryCode,
    cellNumber,
    patientName,
    gender,
    age,
    appliedFees,
    isOpd,
    appointmentStartDateTime,
    appointmentEndDateTime,
  }) => {
    const response = await apiInstance.post(
      '/appointment/register-and-add-appointment',
      {
        doctorClinicId: clinicID || doctorClinicID,
        countryCode,
        cellNumber,
        patientName,
        gender,
        age,
        appliedFees,
        isOpd,
        appointmentStartDateTime,
        appointmentEndDateTime,
      },
    );

    return response;
  };
  const addAppointment = async ({
    clinicID,
    patientID,
    isOpd,
    appliedFees,
    appointmentStartDateTime,
    appointmentEndDateTime,
  }) => {
    const response = await apiInstance.post('/appointment/add-appointment', {
      doctorClinicId: clinicID || doctorClinicID,
      patientID,
      isOpd,
      appliedFees,
      appointmentStartDateTime,
      appointmentEndDateTime,
    });

    return response;
  };
  const moveAppointmentToQueue = async ({clinicID, appointmentID}) => {
    console.log(
      {
        doctorClinicId: clinicID || doctorClinicID,
        appointmentID,
      },
      'payload',
    );
    const response = await apiInstance.post('/appointment/move-to-queue', {
      doctorClinicId: clinicID || doctorClinicID,
      appointmentID,
    });
    return response;
  };
  const sendAppointmentReminder = async ({clinicID, appointmentID}) => {
    const response = await apiInstance.post(
      '/appointment/send-appointment-reminder-sms',
      {
        doctorClinicId: clinicID || doctorClinicID,
        appointmentID,
      },
    );
    return response;
  };
  const deleteAppointment = async ({clinicID, appointmentID}) => {
    // console.log(
    //   {
    //     doctorClinicId: clinicID || doctorClinicID,
    //     appointmentID: appointmentID,
    //   },
    //   'payload',
    // );
    const response = await apiInstance.post('/appointment/delete-appointment', {
      doctorClinicId: clinicID || doctorClinicID,
      appointmentID: appointmentID,
    });
    return response;
  };

  const editAppointment = async ({
    clinicID,
    appointmentID,
    isOpd,
    appliedFees,
    appointmentStartDateTime,
    appointmentEndDateTime,
  }) => {
    const response = await apiInstance.post('/appointment/edit-appointment', {
      doctorClinicId: clinicID || doctorClinicID,
      appointmentID,
      isOpd,
      appliedFees,
      appointmentStartDateTime,
      appointmentEndDateTime,
    });

    return response;
  };
  const getPatients = async ({
    clinicID,
    pageNumber,
    pageSize,
    search = '',
    filter,
  }) => {
    const response = await apiInstance.post('/patient/get-patients', {
      pageNumber,
      pageSize,
      search,
      filter: {doctorClinicId: clinicID ? clinicID : doctorClinicID},
    });

    return response;
  };

  const getPaymentHistory = async ({cellNumber, patientId}) => {
    const response = await apiInstance.post(
      '/patient/get-patient-payment-history',
      {
        doctorClinicId: doctorClinicID,
        cellNumber,
        patientId,
      },
    );

    return response;
  };

  const doctorsendNextPatient = async ({patientId, clinicID}) => {
    // console.log(clinicID, doctorClinicID, 'clinic id');
    const response = await apiInstance.post(
      '/doctor/request-send-next-patient',
      {
        doctorClinicId: clinicID ? clinicID : doctorClinicID,
        patientId,
      },
    );

    return response;
  };

  const getSaleReceipt = async ({subscriptionID}) => {
    const response = await apiInstance.post('/doctor/get-sale-receipt', {
      subscriptionID: subscriptionID,
      timezone: 'Asia/Karachi',
    });

    return response;
  };

  const getPA = async () => {
    const response = await apiInstance.post('/doctor/get-pa', {
      doctorClinicId: doctorClinicID,
    });
    console.log(response?.data, 'response');
    validation({
      response: response?.data,
      onResCode200: () => {
        const paDetails = response?.data?.body;

        dispatch(setPADetails(paDetails));
      },
      onResCode401: () => {
        console.log('401', res);
        Alert.alert(response?.data?.headers?.msg);
      },
    });

    return response;
  };

  const getProfile = async () => {
    const response = await apiInstance.post('/profile/get-profile');
    return response;
  };

  const getCities = async clinicState => {
    const response = await apiInstance.post(
      '/auth/get-cities',
      {
        clinicState,
      },
      {
        headers: {
          Authorization: `Bearer ${VotpToken}`,
        },
      },
    );
    // sessionTimeOut(response);
    return response;
  };
  const sendOtpEmail = async ({email, token}) => {
    const response = await apiInstance.post(
      '/auth/generate-otp-update-email',
      {
        email: email,
      },
      // {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //   },
      // },
    );

    return response;
  };

  const updateEmail = async ({token}) => {
    const response = await apiInstance.post(
      '/profile/update-Email',
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response;
  };

  const updateSecondaryCellNumber = async ({secondaryCellNumber}) => {
    const response = await apiInstance.post('/profile/update-secondary-cell', {
      secondaryCountryCode: '+92',
      secondaryCellNumber: secondaryCellNumber,
    });

    return response;
  };

  const profileImg = async ({userImage}) => {
    const response = await apiInstance.post('/profile/update-profile-image', {
      userImage: userImage,
    });

    return response;
  };

  const editRequestPatientNew = async ({
    clinicID,
    patientId,
    additionalCharges,
    waiveAmount,
    isAppointment,
    appointmentIsOpd,
    appointmentAppliedFees,
    appointmentStartDateTime,
    appointmentEndDateTime,
    collectedAmount,
  }) => {
    let body = {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      patientId: patientId,
      additionalCharges: additionalCharges,
      waiveAmount: waiveAmount,
      isAppointment: isAppointment,
      appointmentIsOpd: appointmentIsOpd,
      appointmentAppliedFees: appointmentAppliedFees,
      appointmentStartDateTime: appointmentStartDateTime,
      appointmentEndDateTime: appointmentEndDateTime,
      collectedAmount: collectedAmount,
    };

    const response = await apiInstance.post(
      '/doctor/edit-request-patient',
      body,
    );
    return response;
  };
  const updatePassword = async ({password}) => {
    const response = await apiInstance.post('/profile/update-password', {
      password: password,
    });

    return response;
  };
  const updateFollowUpVisits = async ({followUpVisit}) => {
    const response = await apiInstance.post(
      '/profile/update-follow-up-visits',
      {
        followUpVisit: followUpVisit,
      },
    );

    return response;
  };
  const getMedicines = async ({
    pageNumber,
    pageSize,
    // totalPages,
    // totalRowsCount,
    sortField,
    sortDirection,
    search,
    clinicId,
  }) => {
    const response = await apiInstance.post('/doctor/get-medicine', {
      pageSize,
      totalPages: 0,
      totalRowsCount: 0,
      sortField,
      sortDirection,
      search,
      pageNumber,
      filter: {doctorClinicId: doctorClinicID ? doctorClinicID : clinicId},
    });
    console.log(
      {
        pageSize,
        totalPages: 0,
        totalRowsCount: 0,
        sortField,
        sortDirection,
        search,
        pageNumber,
        filter: {doctorClinicId: doctorClinicID ? doctorClinicID : clinicId},
      },
      'abchb',
      accessToken,
    );
    return response;
  };
  const getNotifications = async () => {
    const response = await apiInstance.post('/clinic/get-notifications', {
      doctorClinicId: doctorClinicID,
    });

    return response;
  };

  const clinicEditFee = async ({feeAmount}) => {
    const response = await apiInstance.post('/profile/update-clinic-fees', {
      feeAmount,
    });
    return response;
  };
  const submitQuery = async ({subject, message}) => {
    const response = await apiInstance.post('/profile/add-query', {
      subject,
      FeedBack: message,
    });

    return response;
  };
  const addClinicTime = async ({clinicID, days, timeFrom, timeTo}) => {
    console.log({
      doctorClinicId: doctorClinicID || clinicID,
      days,
      timeFrom,
      timeTo,
      timezone: 'Asia/Karachi',
    });
    const response = await apiInstance.post('/profile/add-doctor-times', {
      doctorClinicId: doctorClinicID || clinicID,
      days,
      timeFrom,
      timeTo,
      timezone: 'Asia/Karachi',
    });
    return response;
  };
  const editClinicTime = async ({
    clinicID,
    clinicTimeID,
    timeFrom,
    timeTo,
    updateAll,
  }) => {
    const response = await apiInstance.post('/profile/update-doctor-time', {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      doctorTimeId: clinicTimeID,
      timeFrom,
      timeTo,
      updateAll,
      timezone: 'Asia/Karachi',
    });
    return response;
  };
  const deleteClinicTime = async ({clinicID, clinicTimeID}) => {
    const response = await apiInstance.post('/profile/delete-doctor-time', {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      doctorTimeId: clinicTimeID,
    });
    return response;
  };
  const getClinicTime = async ({clinicID}) => {
    const response = await apiInstance.post('/profile/get-doctor-times', {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
    });
    return response;
  };
  const addMedicines = async ({
    medicineName,
    medicineType,
    dosageUnitQuantity,
  }) => {

    const response=await apiInstance.post('/medicine/add-medicine',{
      medicineName:medicineName,
      medicineType:medicineType,
      dosageUnitQuantity:dosageUnitQuantity,
      medicineGenericName:''
      
    })

    return response
  };
  const updateMedicines = async ({
    medicineId,
    medicineName,
    medicineType,
    dosageUnitQuantity,
  }) => {

    const response=await apiInstance.post('/medicine/update-medicine',{
      medicineId:medicineId,
      medicineName:medicineName,
      medicineType:medicineType,
      dosageUnitQuantity:dosageUnitQuantity
    })

    return response
  };
  const getMedicineType =async()=>{
    const response=await apiInstance.post('/medicine/get-medicine-type')

    return response
  }

  const getDoctorMedicine =async({pageNumber,pageSize,totalRowsCount,search})=>{
    const response =await apiInstance.post('/medicine/get-medicine',{
      pageNumber:pageNumber,
      pageSize:pageSize,
      totalRowsCount:totalRowsCount,
      search:search
    })
    return response
  }
  const deleteMedicine =async({medicineId})=>{
    const response=await apiInstance.post('/medicine/delete-medicine',{medicineId})
  return response
  }
  const getReports = async ({timezone, timeRange}) => {
    const response = await apiInstance.post('/doctor/get-report', {
      // startDate,
      // endDate,
      timezone,
      timeRange,
    });
    console.log(
      {
        // startDate,
        // endDate,
        timezone,
        timeRange,
      },
      'data',
    );
    return response;
  };
  const smsControls = async ({
    smsIsAuto,
    smsIsInvoice,
    smsIsPrescription,
    smsIsCreationOfAppointment,
    smsIsRescheduleOfAppointment,
    smsIsCancellationOfAppointment,
    smsIsAppointmentReminder,
    smsAppointmentReminderTime,
    smsIsIncludeDoctorNumber,
    smsIsIncludePaNumber,
  }) => {
    const response = await apiInstance.post('/profile/update-sms-controls', {
      smsIsAuto,
      smsIsInvoice,
      smsIsPrescription,
      smsIsCreationOfAppointment,
      smsIsRescheduleOfAppointment,
      smsIsCancellationOfAppointment,
      smsIsAppointmentReminder,
      smsAppointmentReminderTime,
      smsIsIncludeDoctorNumber,
      smsIsIncludePaNumber,
    });
    return response;
  };

  const getOPDetails = async ({clinicID, opdId}) => {
    const response = await apiInstance.post('/clinic/get-opd-detail', {
      doctorClinicId: doctorClinicID ? doctorClinicID : clinicID,
      opdId: opdId,
    });
    return response;
  };

  const addPayments = async ({patientId, collectedAmount}) => {
    const response = await apiInstance.post('/clinic/add-payment', {
      doctorClinicId: doctorClinicID,
      patientId,
      collectedAmount,
    });

    return response;
  };

  return {
    generateOtp,
    verifyOtp,
    refresh,
    logIn,
    registerDoctor,
    registerPA,
    deletePA,
    addPatient,
    getPackages,
    getSMSPackages,
    getSMSSubscription,
    getSubscription,
    registerAddPatient,
    getSession,
    startSession,
    addPatientQueue,
    getPatientQueue,
    sendNextPatient,
    getPatientQueueChecked,
    deletePatientFromQueue,
    endSession,
    registerPAByDoctor,
    replacePAByDoctor,
    getDoctorDashboard,
    getClinicDashboard,
    requestNextPatientDoctor,
    waivePatientFee,
    addSubscription,
    addSMSSubscription,
    deleteSubscription,
    deleteSMSSubscription,
    getUnPaidSubscription,
    getPaidSubscription,
    getStatistics,
    getGraphs,
    getPatients,
    getPaymentHistory,
    getPA,
    appointManage,
    getCities,
    getNotifications,
    clinicEditFee,
    doctorsendNextPatient,
    deleteAdditionalFees,
    updateAdditionalFees,
    addAdditionalFees,
    getAppointments,
    editRequestPatient,
    getAdditionalFees,
    generateOtpForgot,
    editPatientQueuFees,
    editPatientDetails,
    updateSecondaryCellNumber,
    updatePassword,
    updateFollowUpVisits,
    submitQuery,
    getReports,
    getSaleReceipt,
    logout,
    forgotPass,
    editCheckedPatient,
    getAppointmentsSlot,
    smsControls,
    sessionTimeOut,
    addAppointment,
    registerAddAppointment,
    editAppointment,
    deleteAppointment,
    getClinicTime,
    addClinicTime,
    editClinicTime,
    deleteClinicTime,
    moveAppointmentToQueue,
    sendAppointmentReminder,
    editRequestPatientNew,
    addMergeSubscription,
    addVitalsApi,
    addLongTermCondition,
    addPreviousService,
    addDiagnosis,
    addDrugAllergy,
    addPreviousMedication,
    getMedicines,
    getTest,
    addPrescription,
    addLabTest,
    getOPDetails,
    addPayments,
    profileImg,
    addSymptom,
    addDisability,
    getMedicalInfo,
    getProfile,
    sendOtpEmail,
    updateEmail,
    addDoctorNote,
    getPendingPayments,
    addMedicines,
    updateMedicines,
    deleteMedicine,
    getMedicineType,
    getDoctorMedicine
  };
};
