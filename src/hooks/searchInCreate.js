import {useEffect, useState} from 'react';
import {useApi} from '../api';
import getErrorMessage from '../utils/getErrorMessage';
import {Alert} from 'react-native';

const useGetPatientsSearch = ({clinicID, cellNumber}) => {
  const api = useApi();

  const pageSize = 1000;

  const [patients, setPatients] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [totalRecords, setTotalRecords] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(0);

  const [searchValue, setSearchValue] = useState('');
  const [linkData, setLinked] = useState(null);
  const isEnd = pageNumber < totalPages;

  const fetch = (refetch = false) => {
    setLoading(true);
    // console.log(clinicID,'CID')
    // if (refetch) {
    //   setPatients(null);
    // }
    console.log(cellNumber, cellNumber.length, 'i am');

    setError(null);
    api
      .getPatients({
        // filter:{doctorClinicId:clinicID},
        pageNumber: refetch ? 1 : pageNumber + 1,
        pageSize,
        search: cellNumber,
        // search: cellNumber.length === 10 ? cellNumber : null,
      })
      .then(res => {
        const {totalRecords, totalPages, currentPage, patients} =
          res?.data?.body?.data;
        // console.log(totalRecords, totalPages, currentPage, patients);

        if (res?.data?.body?.data) {
          setLinked(res?.data);
          setTotalRecords(totalRecords);
          setTotalPages(totalPages);

          setPageNumber(currentPage);

          if (patients[0]?.patientsData.length) {
            setPatients(patients);
          }
        }
      })
      .catch(error => {
        console.log(error);
        if (error?.response?.data?.header?.code === 422) {
          Alert.alert(error?.response?.data?.body?.errors[0]?.msg);
        }
        api?.sessionTimeOut(error);
        // console.log(error)
        // setError(getErrorMessage(error));
      })
      .finally(() => {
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

  //   useEffect(() => {
  //     fetch(true);
  //     // eslint-disable-next-line
  //   }, [cellNumber]);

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
    fetch,
    search,
    reset,
  };
};

export default useGetPatientsSearch;
