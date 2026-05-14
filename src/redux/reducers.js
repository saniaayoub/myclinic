import {
  SET_ACCESS_TOKEN,
  SET_REFRESH_TOKEN,
  SET_ROLE,
  SET_OTP_TOKEN,
  REGISTER_OTP_TOKEN,
  SET_CLINIC,
  VERIFY_OTP_TOKEN,
  SET_ONBOARDING_ROLE,
  SET_USER_NAME,
  SET_LOGGED_IN,
  SET_OTP,
  RESET,
  SET_PA_DETAILS,
  SET_FCM_TOKEN,
  SET_STATES,
  UPDATE_CLINIC_ISFCM,
  UPDATE_CLINIC_FEE,
  SET_SEND_NEXT,
  SET_INDEX,
  SET_RBSHEET_REF,
  SET_NOTIFICATION_DATA,
  SET_LOADER,
  SET_NUMBER,
  SET_PIN,
  SET_FACEID,
  SET_FLAG,
  SET_OTP_FLAG,
  NOTI_FLAG,
  APPOINTMENT_FLAG,
  SET_FOR_CONDITIONS,
  SET_APPOINTMENT_FLAG_EXIST,
  SET_FLAG_NOTI,
  GET_SMS_SUBSCRIPTION,
  GET_SUBSCRIPTION,
  SET_NOTI_FUNC,
  SET_FOLLOWUP_OBJECT,
  SET_SETTINGS_DATA,
  SET_INTRO_FLAG,
  SET_ROUTE_FLAG,
  SET_PRESCRIPTION_OBJECT,
  SET_FORMAT_OBJECT,
  SET_LAB_TEST,
  SET_RADIOLOGY_TEST,
  VITALS,
  SET_RESCHEDULE_SUCCESS_FLAG,
  SET_SESSION,
  SET_DASHBOARD_DATA,
  SET_CAM_PERMISSION,
  SET_APPOINT_DATA,
  SET_LAB_TEST_LIST,
  SET_RADIO_TEST_LIST,
  SET_MEDICINES,
  LOGOUT,
  SET_STATS,
  SET_PATIENTS_DATA,
  SET_TOTAL_PATIENTS,
  SET_PDF_REPORT,
} from './actions';
import {REHYDRATE} from 'redux-persist';

const initialState = {
  accessToken: '',
  refreshToken: '',
  loader: false,
  session: false,
  dashboardData: {},
  totalPatients: 0,
  patientsList: [],
  statistics: {},
  pdfReport: '',
  role: '',
  userName: '',
  otp: null,
  otpToken: '',
  VotpToken: '',
  regOtpToken: '',
  clinicDetails: [],
  appointData: null,
  medicines: [],
  labTestList: [],
  radioList: [],
  paDetails: null,
  onBoardingRole: '',
  loggedIn: false,
  fcmToken: null,
  states: [],
  sendNextData: null,
  index: 0,
  rbsheetRef: null,
  notificationData: null,
  number: null,
  pin: '',
  faceID: false,
  flag: false,
  otpFlag: false,
  notiFlag: 'granted',
  appointFlag: false,
  forConditions: false,
  appointflagexist: false,
  flagNoti: 'check',
  getsmsSubscription: [],
  notiFunc: '',
  getSubscription: [],
  followupObject: null,
  followupControl: null,
  settingsData: {},
  introFlag: true,
  routeFlag: false,
  prescription: {},
  formattedObj: {},
  labObject: {},
  radiologyObject: {},
  vitals: {},
  rescheduleSuccesFlag: {},
  hasCameraPermission: 'denied',
};

function userReducer(state = initialState, action) {
  switch (action.type) {
    case REHYDRATE:
      console.log('Rehydrated State:', action.payload);
      return {
        ...state,
        ...action.payload, // Merge persisted state
      };

    case LOGOUT:
      return {...initialState, introFlag: false};
    case GET_SMS_SUBSCRIPTION:
      return {...state, getsmsSubscription: action.payload};
    case VITALS:
      return {...state, vitals: action.payload};
    case GET_SUBSCRIPTION:
      return {...state, getSubscription: action.payload};
    case SET_ACCESS_TOKEN:
      console.log(action.payload, 'sett ');
      return {...state, accessToken: action.payload};
    case SET_REFRESH_TOKEN:
      return {...state, refreshToken: action.payload};
    case SET_ROLE:
      return {...state, role: action.payload};
    case SET_ONBOARDING_ROLE:
      return {...state, onBoardingRole: action.payload};
    case SET_OTP:
      return {...state, otp: action.payload};
    case SET_OTP_TOKEN:
      return {...state, otpToken: action.payload};

    case VERIFY_OTP_TOKEN:
      return {...state, VotpToken: action.payload};
    case REGISTER_OTP_TOKEN:
      return {...state, regOtpToken: action.payload};
    case SET_CLINIC:
      return {...state, clinicDetails: action.payload};
    case SET_SETTINGS_DATA:
      return {...state, settingsData: action.payload};
    case SET_LOGGED_IN:
      return {...state, loggedIn: action.payload};
    case SET_USER_NAME:
      return {...state, userName: action.payload};
    case SET_CAM_PERMISSION:
      return {...state, hasCameraPermission: action.payload};
    case RESET:
      return {...initialState, fcmToken: state.fcmToken};
    case SET_PA_DETAILS:
      return {...state, paDetails: action.payload};
    case SET_FCM_TOKEN:
      return {...state, fcmToken: action.payload};
    case SET_SEND_NEXT:
      return {...state, sendNextData: action.payload};
    case SET_STATS:
      return {...state, statistics: action.payload};
    case SET_PDF_REPORT:
      return {...state, pdfReport: action.payload};
    case SET_PATIENTS_DATA:
      return {...state, patientsList: action.payload};
    case SET_TOTAL_PATIENTS:
      return {...state, totalPatients: action.payload};
    case SET_INDEX:
      return {...state, index: action.payload};
    case SET_LOADER:
      return {...state, loader: action.payload};
    case SET_INTRO_FLAG:
      return {...state, introFlag: action.payload};

    case SET_LAB_TEST_LIST:
      return {...state, labTestList: action.payload};

    case SET_RADIO_TEST_LIST:
      return {...state, radioList: action.payload};
    case SET_MEDICINES:
      return {...state, medicines: action.payload};
    // Home
    case SET_SESSION:
      return {...state, session: action.payload};
    case SET_DASHBOARD_DATA:
      return {...state, dashboardData: action.payload};
    case SET_NUMBER:
      return {...state, number: action.payload};
    case SET_ROUTE_FLAG:
      return {...state, routeFlag: action.payload};
    case SET_PIN:
      return {...state, pin: action.payload};
    case SET_FORMAT_OBJECT:
      return {...state, formattedObj: action.payload};
    case SET_RBSHEET_REF:
      return {...state, rbsheetRef: action.payload};
    case SET_NOTIFICATION_DATA:
      return {...state, notificationData: action.payload};
    case SET_FLAG:
      console.log('flage', action.payload);
      return {...state, flag: action.payload};
    case SET_APPOINTMENT_FLAG_EXIST:
      return {...state, appointflagexist: action.payload};
    case SET_FOLLOWUP_OBJECT:
      return {...state, followupObject: action.payload};
    case SET_FLAG_NOTI:
      return {...state, flagNoti: action.payload};
    case SET_OTP_FLAG:
      console.log('flage', action.payload);
      return {...state, otpFlag: action.payload};
    case NOTI_FLAG:
      return {...state, notiFlag: action.payload};
    case SET_NOTI_FUNC:
      return {...state, notiFunc: action.payload};
    case SET_STATES:
      return {...state, states: action.payload};
    case SET_APPOINT_DATA:
      return {...state, appointData: action.payload};
    case SET_PRESCRIPTION_OBJECT:
      return {...state, prescription: action.payload};
    case SET_LAB_TEST:
      return {...state, labObject: action.payload};
    case SET_RADIOLOGY_TEST:
      return {...state, radiologyObject: action.payload};
    case SET_FACEID:
      return {...state, faceID: action.payload};
    case SET_FOR_CONDITIONS:
      return {...state, forConditions: action.payload};
    case UPDATE_CLINIC_ISFCM:
      const {loggedIn} = state;
      if (loggedIn) {
        const {clinicID, isFcm} = action.payload;
        const newClinicDetails = [...state.clinicDetails];
        const idx = newClinicDetails.findIndex(
          clinic => +clinic.clinicID === +clinicID,
        );
        if (idx !== -1) {
          newClinicDetails[idx].isFcm = !!state.fcmToken && isFcm === 'true';
        }
        return {...state, clinicDetails: newClinicDetails};
      }
      return state;
    case APPOINTMENT_FLAG:
      return {...state, appointFlag: action.payload};
    case UPDATE_CLINIC_FEE:
      const feeAmount = action.payload;
      const newClinicDetails = [...state.clinicDetails];
      newClinicDetails[0].clinicFees = +feeAmount;
      return {...state, clinicDetails: newClinicDetails};
    case SET_RESCHEDULE_SUCCESS_FLAG:
      return {...state, rescheduleSuccesFlag: action.payload};
    default:
      return state;
  }
}

export default userReducer;
