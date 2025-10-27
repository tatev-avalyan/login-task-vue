import Axios from 'axios';
import { API_URL } from 'configs/env-vars';
import storage from '../../common/utils/storage';

function authRequestInterceptor(config) {
  const token = storage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.headers.Accept = 'application/json';
  config.withCredentials = true;
  return config;
}

const axios = Axios.create({
  baseURL: API_URL,
});
 
axios.interceptors.request.use(authRequestInterceptor);

axios.interceptors.response.use(
    (response) => response.data,
    (error) => {
      const status = error?.response?.status || undefined;
  
      if (!status || status >= 500) {
        return null;
      }
  
      if (status === 401) {
        return null;
      }
  
      return Promise.reject(error);
    },
  );
  
  export default axios;