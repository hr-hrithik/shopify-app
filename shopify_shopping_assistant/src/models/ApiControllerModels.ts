export interface MakeRequestModel {
  request_type: string;
  request_url: string;
  request_headers?: object;
  request_params?: object;
  request_payload?: object;
}

export interface APIResponse {
  status: string;
  status_code: number;
  data?: object | null;
  message?: string | null;
}
