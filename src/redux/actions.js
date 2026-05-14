import {createSlice} from '@reduxjs/toolkit';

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
  clinicFee: '',
  // Add other initial state properties as needed
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    setRefreshToken: (state, action) => {
      state.refreshToken = action.payload;
    },
    setRole: (state, action) => {
      state.role = action.payload;
    },
    setOtpToken: (state, action) => {
      state.otpToken = action.payload;
    },
    setLoggedIn: (state, action) => {
      state.loggedIn = action.payload;
    },
    setOtp: (state, action) => {
      state.otp = action.payload;
    },
    setPrescriptionObject: (state, action) => {
      state.prescription = action.payload;
    },
    setOnBoardingRole: (state, action) => {
      state.onBoardingRole = action.payload;
    },
    verifyOtpToken: (state, action) => {
      state.VotpToken = action.payload;
    },
    setClinic: (state, action) => {
      state.clinicDetails = action.payload;
    },
    setLabTestObj: (state, action) => {
      state.labObject = action.payload;
    },
    setLabTestList: (state, action) => {
      state.labTestList = action.payload;
    },
    setMedicines: (state, action) => {
      state.medicines = action.payload;
    },
    setRadiologyList: (state, action) => {
      state.radiologyTestList = action.payload;
    },
    setRadiologyTestObj: (state, action) => {
      state.radiologyObject = action.payload;
    },
    setSettingsData: (state, action) => {
      state.settingsData = action.payload;
    },
    setUserName: (state, action) => {
      state.userName = action.payload;
    },
    setAppointData: (state, action) => {
      state.appointData = action.payload;
    },
    reset: state => {
      return initialState; // Reset to initial state
    },
    setCamPermission: (state, action) => {
      state.camPermission = action.payload;
    },
    setPADetails: (state, action) => {
      state.paDetails = action.payload;
    },
    setNotiFunction: (state, action) => {
      state.notiFunc = action.payload;
    },
    setSession: (state, action) => {
      state.session = action.payload;
    },
    setClinicDashboardData: (state, action) => {
      state.dashboardData = action.payload;
    },
    setFCM: (state, action) => {
      state.fcmToken = action.payload;
    },
    setRouteFlag: (state, action) => {
      state.routeFlag = action.payload;
    },
    setStates: (state, action) => {
      state.states = action.payload;
    },
    setPatients: (state, action) => {
      state.patientsList = action.payload;
    },
    setTotalPatients: (state, action) => {
      state.totalPatients = action.payload;
    },
    setStats: (state, action) => {
      state.statistics = action.payload;
    },
    setPDFReport: (state, action) => {
      state.pdfReport = action.payload;
    },
    updateClinicIsFCM: (state, action) => {
      const {clinicID, isFcm} = action.payload;
      // Update logic for clinicID and isFcm
    },
    setAppointmentFlag: (state, action) => {
      state.appointFlag = action.payload;
    },
    setIntroductory: (state, action) => {
      state.introFlag = action.payload;
    },
    setAppointmentFlagExist: (state, action) => {
      state.appointflagexist = action.payload;
    },
    setFollowUpObject: (state, action) => {
      state.followupObject = action.payload;
    },
    setFollowupControl: (state, action) => {
      state.followupControl = action.payload;
    },
    setForConditions: (state, action) => {
      state.forConditions = action.payload;
    },
    setFlagNoti: (state, action) => {
      state.flagNoti = action.payload;
    },
    updateClinicFee: (state, action) => {
      state.clinicFee = action.payload;
    },
    setSendNextData: (state, action) => {
      state.sendNextData = action.payload;
    },
    setIndex: (state, action) => {
      state.index = action.payload;
    },
    setRBSheetRef: (state, action) => {
      state.rbsheetRef = action.payload;
    },
    setNotificationData: (state, action) => {
      state.notificationData = action.payload;
    },
    setLoader: (state, action) => {
      state.loader = action.payload;
    },
    setNumber: (state, action) => {
      state.number = action.payload;
    },
    notiFlag: (state, action) => {
      state.notiFlag = action.payload;
    },
    setPin: (state, action) => {
      state.pin = action.payload;
    },
    otpFlag: (state, action) => {
      state.otpFlag = action.payload;
    },
    setFaceId: (state, action) => {
      state.faceID = action.payload;
    },
    setFlag: (state, action) => {
      state.flag = action.payload;
    },

    setRescheduleSuccessFlag: (state, action) => {
      state.rescheduleSuccesFlag = action.payload;
    },
    setVitals: (state, action) => {
      state.vitals = action.payload;
    },
    setLogout: (state, action) => {
      state.introFlag = false;
      state.accessToken = '';
      state.clinicDetails = [];
      state.settingsData = {};
    },
    getSMSubscription: (state, action) => {
      state.getsmsSubscription = action.payload;
    },
    getSubscriptions: (state, action) => {
      state.getSubscription = action.payload;
    },
  },
});

export const {
  setAccessToken,
  setRefreshToken,
  setRole,
  setOtpToken,
  setLoggedIn,
  setOtp,
  setPrescriptionObject,
  setOnBoardingRole,
  verifyOtpToken,
  setClinic,
  setLabTestObj,
  setLabTestList,
  setMedicines,
  setRadiologyList,
  setRadiologyTestObj,
  setSettingsData,
  setUserName,
  setAppointData,
  reset,
  setCamPermission,
  setPADetails,
  setNotiFunction,
  setSession,
  setClinicDashboardData,
  setFCM,
  setRouteFlag,
  setStates,
  setPatients,
  setTotalPatients,
  setStats,
  setPDFReport,
  updateClinicIsFCM,
  setAppointmentFlag,
  setIntroductory,
  setAppointmentFlagExist,
  setFollowUpObject,
  setFollowupControl,
  setForConditions,
  setFlagNoti,
  updateClinicFee,
  setSendNextData,
  setIndex,
  setRBSheetRef,
  setNotificationData,
  setLoader,
  setNumber,
  notiFlag,
  setPin,
  otpFlag,
  setFaceId,
  setFlag,
  getSMSubscription,
  getSubscription,
  setRescheduleSuccessFlag,
  setVitals,
  setLogout,
  getSubscriptions,
} = authSlice.actions;

export default authSlice.reducer;
