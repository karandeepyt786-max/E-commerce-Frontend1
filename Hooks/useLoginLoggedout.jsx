import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { UserData, Userstatus } from "../Redux/User";
import { AdminData, AdminStatus } from "../Redux/Admin";

const useLoginLoggedout = (url, forCheck) => {
  const dispatch = useDispatch();

  const [Result, setResult] = useState({});
  const [Loading, setLoading] = useState(true);
  const [Errors, setErrors] = useState(null);
  const [Email, setEmail] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function GetResult(fetchUrl) {
      try {
        const response = await axios.post(fetchUrl, {}, { withCredentials: true });
        const resposeuserdata = response?.data?.data;
        const userStatus = response?.status;
        const userEmail = resposeuserdata?.emailAddress || "";

        if (isMounted) {
          setResult(resposeuserdata || {});
          setEmail(userEmail);

          if (forCheck === "User") {
            dispatch(UserData({ Details: resposeuserdata }));
            dispatch(Userstatus({ status: userStatus }));
          }
          if (forCheck === "Admin") {
            dispatch(AdminData({ Details: resposeuserdata }));
            dispatch(AdminStatus({ status: userStatus }));
          }
        }
      } catch (err) {
        if (isMounted) {
          setErrors(err);
          if (forCheck === "User") {
            dispatch(Userstatus({ status: null }));
          }
          if (forCheck === "Admin") {
            dispatch(AdminStatus({ status: null }));
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (url) {
      GetResult(url);
    } else {
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [url, forCheck, dispatch]);

  return { Loading, Errors, Result, Email };
};

export default useLoginLoggedout;
