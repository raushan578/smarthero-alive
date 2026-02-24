import axios, { InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from './apiEndpoints';
   
export const bscAPI = axios.create({
	baseURL: API_BASE_URL,
});

export const googleMapsAPI = axios.create({
	baseURL: 'https://maps.googleapis.com/maps/api/',
});

export const interceptRequest = (requestConfig: InternalAxiosRequestConfig) => {

	// if (user?.access_token) {
	// 	requestConfig.headers.Authorization = `Bearer ${user?.access_token}`;
	// }

	try {
		if (requestConfig?.params) {
			// requestConfig.params['app_version'] = DeviceInfo.getVersion();
		} else {
			requestConfig.params = {
				// app_version: DeviceInfo.getVersion(),
			};
		}
	} catch {}

	return requestConfig;
};

bscAPI.interceptors.request.use(interceptRequest);

export const pincodeAPI = axios.create({
	baseURL: 'https://api.postalpincode.in/pincode/',
});
