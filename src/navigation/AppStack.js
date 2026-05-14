import {useNavigation} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import React, {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import DoctorTerms from '../components/Terms&Conditions/doctor';
import PATerms from '../components/Terms&Conditions/pa';
import PrivacyPolicy from '../components/Terms&Conditions/privacyPolicy';
import AddAppointments from '../screens/App/Appointments/AddAppointments';
import UpComingAppointments from '../screens/App/Appointments/CalendarView';
import Schedule from '../screens/App/Appointments/Schedule';
import AssignRole from '../screens/App/AssignRole';
import Diagnosis from '../screens/App/Diagnosis/Diagnosis';
import ConfirmVitals from '../screens/App/Diagnosis/Vitals/ConfirmVitals';
import FollowUps from '../screens/App/Followups';
import Help from '../screens/App/Help';
import SendQuery from '../screens/App/Help/sendquery';
import HomeScreen1 from '../screens/App/HomeScreen1/index1.js';
import ManageClinic from '../screens/App/ManageClinic';
import AddFee from '../screens/App/ManageClinic/AdditionalFee';
import EditPatient from '../screens/App/ManageClinic/EditPatient';
import PAManageClinic from '../screens/App/ManageClinic/PA';
import CreatePatient from '../screens/App/ManageClinic/createPatient';
import CurrentPatient from '../screens/App/ManageClinic/currentPatient';
import SelfFilled from '../screens/App/ManageClinic/selfFilled';
import Notifications from '../screens/App/Notification';
import CurrentCard from '../screens/App/PatientDetailing/MainView';
import PatientsData from '../screens/App/Patients';
import MoreDetailing from '../screens/App/Patients/MoreDetailing';
import PatientVisitHistory from '../screens/App/Patients/PatientVisitHistory';
import UpcomingAppointment from '../screens/App/Patients/UpcomingAppointment';
import PatientsHistory from '../screens/App/Patients/patientHistory';
import PatientsSummary from '../screens/App/Patients/patientSummary';
import FinalPrescription from '../screens/App/Prescription/FinalPrescription';
import Prescription from '../screens/App/Prescription/Prescription';
import Queue from '../screens/App/Queue';
import EditPatient1 from '../screens/App/Queue/EditPatient';
import Settings from '../screens/App/Settings';
import Profile from '../screens/App/Settings/Profile';
import SettingFee from '../screens/App/Settings/settingfee';
import SmsBundles from '../screens/App/Sms';
import PackageHistory from '../screens/App/Sms/SmsPkgHistory';
import Statistics from '../screens/App/Statistics';
import PdfSheet from '../screens/App/Statistics/pdfView';
import PaymentConfirmation from '../screens/App/Subscription/PaymentConfirmation';
import Subscription from '../screens/App/Subscription/index';
import ClinicInfo from '../screens/Auth/ClinicInfo';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import Login from '../screens/Auth/Login';
import UpdateVersion from '../screens/Auth/Login/updateVersion';
import PersonalInfo from '../screens/Auth/PersonalInfo';
import SignupStep2 from '../screens/Auth/SIgnupStep2';
import SignupStep1 from '../screens/Auth/SignupStep1';
import OnBoardPassword from '../screens/Auth/onBoardPassword';
import PaymentWebView from '../screens/Hannan/Screen/Bundles/PaymentWebView';
import SubscriptionHistory from '../screens/Hannan/Screen/Bundles/SubscriptionHistory';
import SubscriptionPlan from '../screens/Hannan/Screen/Bundles/SubscriptionPlan';
import BtSheet from '../screens/Hannan/Screen/FollowUpSchedule/BtSheet';
import ClinicTime from '../screens/Hannan/Screen/Settings/Clinic/ClinicTime';
import Setting from '../screens/Hannan/Screen/Settings/Setting';
import TodayAppointmentScreen from '../screens/owais/todayAppointment';
import {TopNavigationAccessoriesShowcase} from './topDesign';
import ScheduleAppointment from '../screens/Starter/ScheduleAppointment';
import WhatTest from '../screens/App/WhatsappTest';
import Invoice from '../screens/Starter/Invoice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PreviousHistory from '../screens/App/PatientDetailing/previosHistory';
import PrevPatVisitHis from '../screens/App/PatientDetailing/prevPatVisitHis';
import MyMedicines from '../screens/App/MyMedicines';
import PendingPayments from '../screens/App/Patients/unpaid';

const Stack = createStackNavigator();

const AuthStack = () => {
  const {introFlag} = useSelector(state => state.auth);
  const navigation = useNavigation();
  // const [exist, setExist] = useState('');

  // useEffect(() => {
  //   findExist();
  // }, []);
  // const findExist = async () => {
  //   let e = await AsyncStorage.getItem('exist');
  //   console.log(e, 'ifff');
  //   setExist(e);
  // };
  // console.log(introFlag, 'fom');
  const stackScreens = [
    {
      name: 'Login',
      component: Login,
      options: {header: () => null},
    },
    {
      name: 'drterms',
      component: DoctorTerms,
      options: {
        header: () => (
          <TopNavigationAccessoriesShowcase
            func={() => navigation.goBack()}
            show={true}
            title={'Terms & Conditions'}
          />
        ),
      },
    },
    {
      name: 'privacyPolicy',
      component: PrivacyPolicy,
      options: {
        header: () => (
          <TopNavigationAccessoriesShowcase
            func={() => navigation.goBack()}
            show={true}
            title={'Privacy Policy'}
          />
        ),
      },
    },
    {
      name: 'paterms',
      component: PATerms,
      options: {
        header: () => (
          <TopNavigationAccessoriesShowcase
            func={() => navigation.goBack()}
            show={true}
            title={'Privacy Policy'}
          />
        ),
      },
    },
    {
      name: 'UpdateVersion',
      component: UpdateVersion,
      options: {header: () => null},
    },
    {name: 'onBoard1', component: SignupStep1, options: {header: () => null}},
    {
      name: 'forgotPass',
      component: ForgotPassword,
      options: {header: () => null},
    },
    {name: 'otp', component: SignupStep2, options: {header: () => null}},
    {
      name: 'onBoardPass',
      component: OnBoardPassword,
      options: {header: () => null},
    },
    {name: 'clinicInfo', component: ClinicInfo, options: {header: () => null}},
    {
      name: 'personalInfo',
      component: PersonalInfo,
      options: {header: () => null},
    },
    {
      name: 'ScheduleAppointment',
      component: ScheduleAppointment,
      options: {header: () => null},
    },
    {name: 'Whatsapp', component: WhatTest, options: {header: () => null}},
    {name: 'Invoice', component: Invoice, options: {header: () => null}},
    // Additional screens can be added here
  ];

  const [authScreens, setAuthScreens] = useState([...stackScreens]);

  useEffect(() => {
    console.log(introFlag, 'here');
    if (introFlag === false) {
      const temp = authScreens?.filter(e => e?.name !== 'ScheduleAppointment');
      setAuthScreens(temp);
    }
  }, [introFlag]);

  return (
    <Stack.Navigator
      initialRouteName={introFlag ? 'ScheduleAppointment' : 'Login'}>
      {authScreens.map((screen, index) => (
        <Stack.Screen
          key={index}
          name={screen.name}
          component={screen.component}
          options={screen.options}
        />
      ))}
    </Stack.Navigator>
  );
};
const UpdatedDesign = createStackNavigator();
const UpdatedDesignStack = () => {
  return (
    <UpdatedDesign.Navigator>
      {/* <UpdatedDesign.Screen name='addmedicine' component={AddMedicine} /> */}
    </UpdatedDesign.Navigator>
  );
};

const Stack1 = createStackNavigator();

const HannanUI = () => {
  const navigation = useNavigation();

  return (
    <Stack1.Navigator>
      <Stack1.Screen
        name="Setting"
        component={Setting}
        options={{
          header: () => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Settings'}
            />
          ),
        }}
      />

      {/* <Stack1.Screen
        name="ClinicTime"
        component={ClinicTime}
        // options={{ header: () => null }}
        options={{
          header: () => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Clinic Time'}
            />
          ),
        }}
      /> */}

      <Stack1.Screen
        name="Subscription"
        component={SubscriptionPlan}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Subscription'}
            />
          ),
        }}
      />
      <Stack1.Screen
        name="SMSStack"
        component={SmsStack}
        options={{
          header: () => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'SMS'}
            />
          ),
        }}
      />

      {/* <Stack1.Screen
        name="SMSBundles"
        component={SmsBundles}
        options={{
          header: () => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'SMS'}
            />
          ),
        }}
      />

      <Stack1.Screen
        name="PackageHistory"
        component={PackageHistory}
        options={{
          header: () => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'SMS Package History'}
            />
          ),
        }}
      /> */}

      <Stack1.Screen
        name="SubscriptionHistory"
        component={SubscriptionHistory}
        options={{
          header: () => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Subscription History'}
            />
          ),
        }}
      />
      <Stack1.Screen
        name="BtSheet"
        component={BtSheet}
        options={{header: () => null}}
      />
    </Stack1.Navigator>
  );
};

const Queuee = createStackNavigator();
const QueueStack = () => {
  return (
    <Queuee.Navigator screenOptions={{header: () => null}}>
      <Queuee.Screen
        name="Queue1"
        component={Queue}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.openDrawer();
              }}
              show={true}
              hamburger={true}
              title={'Queue'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="CreateP"
        component={CreatePatient}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                console.log('herere');
                navigation.goBack();
              }}
              show={true}
              title={'Create Patient'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="EditPatient1"
        component={EditPatient}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Edit Patient'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="EditPatient"
        component={EditPatient}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Edit Patient'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="currentPatient"
        component={CurrentCard}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Edit Patient'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="PreviousHistory"
        component={PreviousHistory}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Previous History'}
            />
          ),
        }}
      />

      <Queuee.Screen
        name="PrevPatientVisitHistory"
        component={PrevPatVisitHis}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Patient Visit History'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="diagnosis"
        component={Diagnosis}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Diagnosis'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="AddFee"
        component={AddFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={false}
              title={'Additional Service(s)'}
            />
          ),
        }}
      />

      <Queuee.Screen
        name="FeeSettings"
        component={SettingFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Fees'}
            />
          ),
        }}
      />

      <Queuee.Screen
        name="TodaysAppointmnet"
        component={TodayAppointmentScreen}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Todays Appointment'}
            />
          ),
        }}
      />

      <Queuee.Screen
        name="confirmvitals"
        component={ConfirmVitals}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Vitals'}
            />
          ),
        }}
      />

      <Queuee.Screen
        name="Prescription"
        component={Prescription}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Prescription'}
            />
          ),
        }}
      />
      <Queuee.Screen
        name="finalprescription"
        component={FinalPrescription}
        options={{header: () => null}}
      />
    </Queuee.Navigator>
  );
};
const Dashboard = createStackNavigator();
const DashboardStack = () => {
  const navigation = useNavigation();
  // const { role } = screenProps; // Access the role prop here

  const {role} = useSelector(state => state.auth);

  return (
    <Dashboard.Navigator screenOptions={{header: () => null}}>
      {role === 'Doctor' ? (
        <>
          <Dashboard.Screen name="Home" component={HomeStack} />
          {/* <Dashboard.Screen name="Queue" component={Queue} /> */}
          {/* <Dashboard.Screen name='QueueStack' component={QueueStack}/> */}
          <Dashboard.Screen name="ManageClinicStack" component={QueueStack} />
          {/* <Dashboard.Screen name="Appointments" component={Appointments} /> */}

          <Dashboard.Screen
            name="SmsStack"
            component={SmsStack}
            options={{header: () => null}}
          />

          <Dashboard.Screen
            name="TodaysAppointmnet"
            component={TodayAppointmentScreen}
            options={{
              header: ({navigation}) => (
                <TopNavigationAccessoriesShowcase
                  func={() => navigation.goBack()}
                  show={true}
                  title={'Todays Appointment'}
                />
              ),
            }}
          />

          <Dashboard.Screen
            name="SubscriptionPlan"
            component={SubscriptionPlan}
            options={{
              header: () => (
                <TopNavigationAccessoriesShowcase
                  func={() => navigation.goBack()}
                  show={true}
                  title={'Subscription'}
                />
              ),
            }}
          />

          <Dashboard.Screen
            name="SubscriptionHistory"
            component={SubscriptionHistory}
            options={{
              header: () => (
                <TopNavigationAccessoriesShowcase
                  func={() => navigation.goBack()}
                  show={true}
                  title={'Subscription History'}
                />
              ),
            }}
          />

          {/* <Dashboard.Screen
            name="PackageHistory"
            component={PackageHistory}
            options={{
              header: () => (
                <TopNavigationAccessoriesShowcase
                  func={() => navigation.goBack()}
                  show={true}
                  title={'SMS Package History'}
                />
              ),
            }}
          /> */}

          <Dashboard.Screen
            name="StatisticsStack"
            component={StatsStack}
            options={{header: () => null}}
          />
          <Dashboard.Screen name="PatientStack" component={PatientStack} />
          <Dashboard.Screen
            name="AssignRole"
            component={AssignRole}
            options={{
              header: () => (
                <TopNavigationAccessoriesShowcase
                  func={() => navigation.goBack()}
                  show={true}
                  title={'Assign Role'}
                />
              ),
            }}
          />
          <Dashboard.Screen
            name="FollowUps"
            component={FollowUps}
            options={{
              header: () => (
                <TopNavigationAccessoriesShowcase
                  func={() => navigation.goBack()}
                  show={true}
                  title={'Upcomming Appointments'}
                />
              ),
            }}
          />
        </>
      ) : (
        <>
          <Dashboard.Screen
            name="ManageClinicStack"
            component={ManageClinicStack}
          />
        </>
      )}
    </Dashboard.Navigator>
  );
};

const HomeStackNav = createStackNavigator();
const HomeStack = () => {
  // const navigation = useNavigation();

  return (
    <HomeStackNav.Navigator>
      <HomeStackNav.Screen
        name="HomeScreen"
        component={HomeScreen1}
        options={{
          header: () => null,
        }}
      />

      <HomeStackNav.Screen
        name="Notifications"
        component={Notifications}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Notifications'}
            />
          ),
        }}
      />

      <HomeStackNav.Screen
        name="AddFee"
        component={AddFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Add Service(s)'}
            />
          ),
        }}
      />
    </HomeStackNav.Navigator>
  );
};

const Stats = createStackNavigator();

const StatsStack = () => {
  return (
    <Stats.Navigator>
      <Stats.Screen
        name="Statistics"
        component={Statistics}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.openDrawer();
              }}
              show={true}
              hamburger={true}
              title={'Statistics'}
            />
          ),
        }}
      />
      <Stats.Screen
        name="PDFView"
        component={PdfSheet}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Report'}
            />
          ),
        }}
      />
    </Stats.Navigator>
  );
};

const Sms = createStackNavigator();
const SmsStack = () => {
  return (
    <Sms.Navigator>
      <Sms.Screen
        name="Smsbundles"
        component={SmsBundles}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'SMS'}
            />
          ),
        }}
      />

      <Sms.Screen
        name="PackageHistory"
        component={PackageHistory}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'SMS Package History'}
            />
          ),
        }}
      />
    </Sms.Navigator>
  );
};

const Appointment = createStackNavigator();

const Appointments = () => {
  return (
    <Appointment.Navigator>
      <Appointment.Screen
        name="Appointment"
        component={UpComingAppointments}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.openDrawer();
              }}
              show={true}
              hamburger={true}
              title={'Upcomming Appointments'}
            />
          ),
        }}
      />
      <Appointment.Screen
        name="addAppointments"
        component={AddAppointments}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Add Appointments'}
            />
          ),
        }}
      />
      <Appointment.Screen
        name="Schedule"
        component={Schedule}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Schedule'}
            />
          ),
        }}
      />

      <Appointment.Screen
        name="AddFee"
        component={AddFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Additional Service(s)'}
            />
          ),
        }}
      />
      <Appointment.Screen
        name="FeeSettings"
        component={SettingFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Fees'}
            />
          ),
        }}
      />
      {/* <Appointment.Screen
        name="PDFView"
        component={PdfSheet}
        options={{
          header: ({ navigation }) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Report'}
            />
          ),
        }}
      /> */}
    </Appointment.Navigator>
  );
};

const MCStack = createStackNavigator();
const ManageClinicStack = () => {
  // const navigation = useNavigation();
  const {role, flag} = useSelector(state => state.auth);
  console.log(role);
  return (
    <MCStack.Navigator>
      {role == 'Doctor' ? (
        <MCStack.Screen
          name="manageClinic"
          component={ManageClinic}
          options={{
            header: ({navigation}) => (
              <TopNavigationAccessoriesShowcase
                func={() => {
                  console.log('herer');
                  navigation.goBack();
                }}
                show={true}
                title={'Manage Clinic'}
              />
            ),
          }}
        />
      ) : (
        <>
          <MCStack.Screen
            name="PAManageClinic"
            component={PAManageClinic}
            options={{
              header: () => null,
            }}
          />

          <MCStack.Screen
            name="Notifications"
            component={Notifications}
            options={{
              header: ({navigation}) => (
                <TopNavigationAccessoriesShowcase
                  func={() => navigation.goBack()}
                  show={true}
                  title={'Notifications'}
                />
              ),
            }}
          />
        </>
      )}
      <MCStack.Screen
        name="Queue"
        component={Queue}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Queue'}
            />
          ),
        }}
      />
      <MCStack.Screen
        name="CurrentPatient"
        component={CurrentPatient}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Current Patient'}
            />
          ),
        }}
      />
      <MCStack.Screen
        name="EditPatient"
        component={EditPatient}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Edit Patient'}
            />
          ),
        }}
      />
      {/* <MCStack.Screen
        name="EditPatient"
        component={EditPatient}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Edit Patient 1'}
            />
          ),
        }}
      /> */}
      <MCStack.Screen
        name="PatientAuto"
        component={SelfFilled}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Walk-in Patient'}
            />
          ),
        }}
      />
      <MCStack.Screen
        name="currentCard"
        component={CurrentCard}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={
                flag === 'editable'
                  ? 'Update Patient'
                  : flag === 'non-editable'
                  ? 'View Patient'
                  : 'Current Patient'
              }
            />
          ),
        }}
      />

      <MCStack.Screen
        name="PreviousHistory"
        component={PreviousHistory}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Previous History'}
            />
          ),
        }}
      />

      <MCStack.Screen
        name="PrevPatientVisitHistory"
        component={PrevPatVisitHis}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Patient Visit History'}
            />
          ),
        }}
      />

      <MCStack.Screen
        name="AddFee"
        component={AddFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              // func={() => navigation.goBack()}
              // show={true}
              title={'Additional Service(sa)'}
            />
          ),
        }}
      />
      <MCStack.Screen
        name="FeeSettings"
        component={SettingFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Fees'}
            />
          ),
        }}
      />
    </MCStack.Navigator>
  );
};

const PStack = createStackNavigator();
const PatientStack = ({route}) => {
  // const navigation = useNavigation();

  return (
    <PStack.Navigator>
      <PStack.Screen
        name="PatientsData"
        component={PatientsData}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.openDrawer();
              }}
              show={true}
              hamburger={true}
              title={'Patients'}
            />
          ),
        }}
      />
 <PStack.Screen
        name="PatientsPending"
        component={PendingPayments}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.openDrawer();
              }}
              show={true}
              hamburger={true}
              title={'Pending Payments'}
            />
          ),
        }}
      />
      <PStack.Screen
        name="PatientsHistory"
        component={PatientsHistory}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Patient History'}
            />
          ),
        }}
      />

      <PStack.Screen
        name="PatientVisitHistory"
        component={PatientVisitHistory}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Patient History'}
            />
          ),
        }}
      />

      <PStack.Screen
        name="prescription"
        component={Prescription}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Prescription'}
            />
          ),
        }}
      />

      <PStack.Screen
        name="finalprescription"
        component={FinalPrescription}
        options={{
          header: ({navigation}) => null,
        }}
      />

      <PStack.Screen
        name="UpcomingAppointment"
        component={UpcomingAppointment}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Upcoming Appointment'}
            />
          ),
        }}
      />
      <PStack.Screen
        name="addAppointments"
        component={AddAppointments}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Add Appointments'}
            />
          ),
        }}
      />
      <PStack.Screen
        name="MoreDetail"
        component={MoreDetailing}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Visit Details'}
            />
          ),
        }}
      />
      <PStack.Screen
        name="PatientsSummary"
        component={PatientsSummary}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => {
                navigation.goBack();
              }}
              show={true}
              title={'Patients Summary'}
            />
          ),
        }}
      />
      <PStack.Screen
        name="InvoiceView"
        component={PdfSheet}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Invoice'}
            />
          ),
        }}
      />

      <PStack.Screen
        name="AddFee"
        component={AddFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Additional Service(sss)'}
            />
          ),
        }}
      />
    </PStack.Navigator>
  );
};

const SubStack = createStackNavigator();
const SubscriptionStack = () => {
  // const navigation = useNavigation();

  return (
    <SubStack.Navigator initialRouteName={'SubscriptionPlan'}>
      <SubStack.Screen
        name="Subscription"
        component={Subscription}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Subscription'}
            />
          ),
        }}
      />

      <SubStack.Screen
        name="SubscriptionHistory"
        component={SubscriptionHistory}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Subscription History'}
            />
          ),
        }}
      />

      <SubStack.Screen
        name="SubscriptionWebb"
        component={PaymentWebView}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Payment Checkout'}
            />
          ),
        }}
      />

      <SubStack.Screen
        name="SubscriptionPlan"
        component={SubscriptionPlan}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Subscription'}
            />
          ),
        }}
      />
      <SubStack.Screen
        name="PaymentConfirmation"
        component={PaymentConfirmation}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Payment Confirmation'}
            />
          ),
        }}
      />
      <SubStack.Screen
        name="HistoryPDF"
        component={PdfSheet}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Sale Receipt'}
            />
          ),
        }}
      />
    </SubStack.Navigator>
  );
};

const ProfileStack = createStackNavigator();
const ProfileScreens = () => {
  // const navigation = useNavigation();

  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name="Profile"
        component={Profile}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Personal Profile'}
            />
          ),
        }}
      />
    </ProfileStack.Navigator>
  );
};

const SetStack = createStackNavigator();

const SettingStack = () => {
  return (
    <SetStack.Navigator>
      <SetStack.Screen
        name="Setting"
        component={Settings}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Settings'}
            />
          ),
        }}
      />
      <SetStack.Screen
        name="ProfileScreens"
        component={ProfileScreens}
        options={{
          header: ({navigation}) => null,
        }}
      />
      <SetStack.Screen
        name="AssignRole"
        component={AssignRole}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Assign Role'}
            />
          ),
        }}
      />
      <SetStack.Screen
        name="SettingClinicTime"
        component={ClinicTime}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Clinic Time'}
            />
          ),
        }}
      />
      <SetStack.Screen
        name="SMSStack"
        component={SmsStack}
        options={{header: () => null}}
      />
      <SetStack.Screen
        name="Walk-in"
        component={SelfFilled}
        options={{header: () => null}}
      />
      <SetStack.Screen
        name="SettingFee"
        component={SettingFee}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Service(s)'}
            />
          ),
        }}
      />
      <SetStack.Screen
        name="MyMedicines"
        component={MyMedicines}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'My Medicine(s)'}
            />
          ),
        }}
      />
    </SetStack.Navigator>
  );
};

const HStack = createStackNavigator();

const HelpStack = () => {
  return (
    <HStack.Navigator>
      <HStack.Screen
        name="HelpScreen"
        component={Help}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Help'}
            />
          ),
        }}
      />

      <HStack.Screen
        name="SendQuery"
        component={SendQuery}
        options={{
          header: ({navigation}) => (
            <TopNavigationAccessoriesShowcase
              func={() => navigation.goBack()}
              show={true}
              title={'Submit Query'}
            />
          ),
        }}
      />
    </HStack.Navigator>
  );
};

export {
  Appointments,
  AuthStack,
  DashboardStack,
  HannanUI,
  HelpStack,
  PatientStack,
  QueueStack,
  SettingStack,
  SmsStack,
  SubscriptionStack,
  UpdatedDesignStack,
  StatsStack,
};
