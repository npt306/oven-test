export interface SuccessResponse<T = any> {
  status: 'success';
  statusCode: number;
  message: string;
  data: T;
}

export interface ErrorResponse {
  status: 'error';
  statusCode: number;
  message: string;
  error: string;
}