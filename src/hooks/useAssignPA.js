import {useFormik} from 'formik';
import {useState, useEffect} from 'react';
import * as Yup from 'yup';
import {OnlyAlphabetsAndSpacesRegex, PhoneRegex} from '../utils/regex';
import {useApi} from '../api';
import getErrorMessage from '../utils/getErrorMessage';
import {useSelector} from 'react-redux';
import {useSnackbar} from '../context/Snackbar.context';
import {useDispatch} from 'react-redux';
import {setLoader, setPADetails} from '../redux/actions';
import {Alert} from 'react-native';
import {validation} from '../api/customtest';

const useAssignPA = () => {
  const dispatch = useDispatch();
  const api = useApi();
  const {accessToken, paDetails} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // const snackbar = useSnackbar();
  useEffect(() => {
    getPA();
  }, [0]);

  const getPA = () => {
    // dispatch(setLoader(true));
    api
      .getPA()
      .then(res => {
        // console.log(res.data, 'che');
      })
      .catch(error => {
        if (accessToken) {
          api?.sessionTimeOut(error);
        }
        // console.log(error.response);
      })
      .finally(() => dispatch(setLoader(false)));
  };
  const form = useFormik({
    initialValues: {
      cellNumber: '',
    },
    isInitialValid: false,
    validateOnChange: true,
    validationSchema: Yup.object().shape({
      cellNumber: Yup.string().required('Cell number is required'),
    }),
    onSubmit: (values, {resetForm}) => {
      console.log(values);
      dispatch(setLoader(true));

      const body = {
        countryCode: '+92',
        ...values,
        cellNumber: values.cellNumber.substring(3, 16).split(' ').join(''),
      };
      if (paDetails?.paExist) {
        api
          .replacePAByDoctor(body)
          .then(res => {
            console.log(res.data, 'data');
            // snackbar.show("success", "Replaced PA successfully");
            getPA();
            validation({
              onResCode200: () => {
                console.log('success');
              },
              onResCode401: () => {
                console.log('401', res);
                Alert.alert(res?.data?.headers?.msg);
              },
            });
            resetForm();
          })
          .catch(error => {
            if (error?.response?.data?.header?.code === 422) {
              Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
            }
           else if (error?.response?.data?.headers?.code === 403) {
              Alert.alert(error?.response?.data?.headers?.msg);
            }
            console.log(error, 'err');
            const message = getErrorMessage(error);
            setError(message);
            // snackbar.show("error", message);
          })
          .finally(() => {
            dispatch(setLoader(false));
          });
      } else {
        // console.log(body, 'heheh');
        dispatch(setLoader(true));
        api
          .registerPAByDoctor({
            cellNumber: body.cellNumber,
            countryCode: body.countryCode,
          })
          .then(res => {
            console.log(res.data, 'assign pa');
            validation({
              response:res?.data,
              onResCode200: () => {
                console.log('success');
              },
              onResCode401: () => {
                console.log('401', res);
                Alert.alert(res?.data?.headers?.msg);
              },
              onResCode403:()=>{
                Alert.alert(res?.data?.headers?.msg);
              }
            });
            resetForm();
            // dispatch(setPADetails({paExist: true, cellNumber, fullName}));
            // snackbar.show("success", "Assigned PA successfully");
            getPA();
          })
          .catch(error => {
            console.log(error, 'error1');
            if (error?.response?.status == 403) {
              Alert.alert(error?.response?.data?.header?.msg);
            }
            const message = getErrorMessage(error);
            setError(message);
            // snackbar.show("error", message);
          })
          .finally(() => {
            dispatch(setLoader(false));
          });
      }
    },
  });

  const deletePA = success => {
    console.log('delete');

    dispatch(setLoader(true));
    api
      .deletePA()
      .then(res => {
        console.log('delete', res);
        getPA();
        success();
        // snackbar.show("success", "PA deleted successfully");
      })
      .catch(error => {
        // const message = getErrorMessage(error);
        // snackbar.show("error", message);
        console.log('err', error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  return {
    paDetails,
    loading,
    error,
    form,
    deletePA,
  };
};

export default useAssignPA;
