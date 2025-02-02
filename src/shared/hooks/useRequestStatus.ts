import { useState } from 'react';

export const enum RequestStatus {
	FETCHING = 'fetching',
	SUCCESS = 'success',
	FAIL = 'fail',
	IDLE = 'idle'
}

export const useRequestStatus = () => {
	const [status, setStatus] = useState<RequestStatus>(RequestStatus.IDLE);

	return {
		status,
		setStatus,
		isFetching: status === RequestStatus.FETCHING,
		isSuccess: status === RequestStatus.SUCCESS,
		isFail: status === RequestStatus.FAIL,
		isIdle: status === RequestStatus.IDLE,
		setFetching: () => setStatus(RequestStatus.FETCHING),
		setSuccess: () => setStatus(RequestStatus.SUCCESS),
		setFail: () => setStatus(RequestStatus.FAIL),
		setIdle: () => setStatus(RequestStatus.IDLE),
	};
};
