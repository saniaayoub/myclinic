import {useEffect, useState} from 'react';
import {useApi} from '../api';
import getErrorMessage from '../utils/getErrorMessage';
import {useDispatch, useSelector} from 'react-redux';
import {setLoader} from '../redux/actions';
import {Alert} from 'react-native';
import getDoctorClinicId from '../utils/getDoctorClinicId';
const useGetPatients = clinicID => {
  // console.log(clinicID)
  const {userName, clinicDetails, notificationData, settingsData} = useSelector(
    state => state.auth,
  );
  const Id = clinicDetails[0]?.doctorClinicId;
  const api = useApi();

  const pageSize = 10;
  const dispatch = useDispatch();
  const [type, setType] = useState('');
  const [patients, setPatients] = useState(null);
  const [loading, setLoading] = useState(false);
  const [listloading, setListLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [totalRecords, setTotalRecords] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [endReached, setEndReached] = useState(true);
  const [searchValue, setSearchValue] = useState('');
  const [linkData, setLinked] = useState(null);
  const isEnd = pageNumber < totalPages;

  const fetch = (refetch = false, pg = pageNumber) => {
    setLoading(true);
    if (refetch) {
      setPatients(null);
    }
    setError(null);
    if (pg === 1 || pageNumber === 1) {
      setRefreshing(true);
    }
    console.log(
      {
        filter: {doctorClinicId: Id},
        pageNumber: pg ? pg : pageNumber,
        pageSize,
        search: searchValue ? searchValue : '',
      },
      'form',
    );

    api
      .getPatients({
        filter: {doctorClinicId: Id},
        pageNumber: pg ? pg : pageNumber,
        pageSize,
        search: searchValue ? searchValue : '',
      })
      .then(res => {
        console.log(res?.data);
        const {totalRecordCount, patients} = res.data.body?.data;
        const currentPage = res?.data?.body?.pagination?.pageNumber;
        const total = res?.data?.body?.pagination?.totalPages;

        setLinked(res.data);
        setTotalRecords(totalRecordCount);
        setTotalPages(total);

        setPageNumber(currentPage);
        setPatients(prev => [...(refetch ? [] : prev || []), ...patients]);
      })
      .catch(error => {
        console.log(error);
        setError(getErrorMessage(error));
        if (error?.response?.data?.header?.code === 422) {
          Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
        }
        api?.sessionTimeOut(error);
      })
      .finally(() => {
        setRefreshing(false);
        setLoading(false);
      });
  };

  const reset = () => {
    setTotalRecords(null);
    setTotalPages(null);
    setPageNumber(0);
    setPatients(null);
    setSearchValue('');
  };

  useEffect(() => {
    setPageNumber(1);
    setTotalPages(1);
    fetch(true, 1);
    // if (!searchValue) {
    //   console.log(searchValue, '');
    //   setType('');
    // }
    // eslint-disable-next-line
  }, [searchValue]);

  const search = setSearchValue;

  return {
    patients,
    loading,
    error,
    totalRecords,
    totalPages,
    pageNumber,
    searchValue,
    isEnd,
    linkData,
    loading,
    endReached,
    refreshing,
    type,
    setType,
    setPageNumber,
    fetch,
    search,
    reset,
    setLoading,
    setEndReached,
    setTotalPages,
  };
};

export default useGetPatients;
