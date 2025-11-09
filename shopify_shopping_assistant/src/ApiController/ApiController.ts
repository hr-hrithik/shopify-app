import { APIResponse, MakeRequestModel } from '@/models/ApiControllerModels';
import axios from 'axios';
import { ApiEndpoints } from './ApiConfig';
import {
  AdminChatAssistantResponse,
  CreateChatAssistantRequest,
  CreateChatSessionRequest,
  ModifyChatAssistantRequest,
} from '@/models/ChatModels';
import { UserInfoModel } from '@/models/UserInfoModels';
import { TOAST_MESSAGES } from '@/constants/UIConstants';

export class ApiController {
  static REQUEST_TYPES = {
    GET: 'GET',
    POST: 'POST',
    DELETE: 'DELETE',
  };

  static async makeRequest({
    request_type,
    request_url,
    request_headers,
    request_params,
    request_payload,
  }: MakeRequestModel): Promise<APIResponse> {
    return new Promise(async resolve => {
      const headers = {
        Authorization: '',
        ...(request_headers instanceof Object ? request_headers : {}),
      };

      let request_response = null;
      let request_response_json = null;
      let response: APIResponse = {
        status: 'ok',
        status_code: 200,
        data: null,
      };

      try {
        if (request_type === this.REQUEST_TYPES.GET) {
          axios
            .get(request_url, {
              params: request_params,
              headers: headers,
              method: request_type,
            })
            .then(request_response => {
              request_response_json = request_response?.data;

              if (request_response_json instanceof Object) {
                response.status = request_response_json?.status || 'error';
                response.status_code =
                  request_response_json?.status_code || 500;
                response.data = request_response_json?.data || null;
                response.message = request_response_json?.message;
              }
            })
            .catch(error => {
              request_response_json = error?.response?.data;
              if (request_response_json instanceof Object) {
                response.status = request_response_json?.status || 'error';
                response.status_code =
                  request_response_json?.status_code || 500;
                response.data = request_response_json?.data || null;
                response.message = request_response_json?.message;
              }
            })
            .finally(() => {
              resolve(response);
            });
        } else if (request_type === this.REQUEST_TYPES.POST) {
          axios
            .post(request_url, request_payload, {
              params: request_params,
              headers: headers,
              method: request_type,
            })
            .then(request_response => {
              request_response_json = request_response?.data;

              if (request_response_json instanceof Object) {
                response.status = request_response_json?.status || 'error';
                response.status_code =
                  request_response_json?.status_code || 500;
                response.data = request_response_json?.data || null;
                response.message = request_response_json?.message;
              }
            })
            .catch(error => {
              request_response_json = error?.response?.data;
              if (request_response_json instanceof Object) {
                response.status = request_response_json?.status || 'error';
                response.status_code =
                  request_response_json?.status_code || 500;
                response.data = request_response_json?.data || null;
                response.message = request_response_json?.message;
              }
            })
            .finally(() => {
              resolve(response);
            });
        } else if (request_type === this.REQUEST_TYPES.DELETE) {
          axios
            .delete(request_url, {
              params: request_params,
              headers: headers,
              method: request_type,
            })
            .then(request_response => {
              request_response_json = request_response?.data;

              if (request_response_json instanceof Object) {
                response.status = request_response_json?.status || 'error';
                response.status_code =
                  request_response_json?.status_code || 500;
                response.data = request_response_json?.data || null;
                response.message = request_response_json?.message;
              }
            })
            .catch(error => {
              request_response_json = error?.response?.data;
              if (request_response_json instanceof Object) {
                response.status = request_response_json?.status || 'error';
                response.status_code =
                  request_response_json?.status_code || 500;
                response.data = request_response_json?.data || null;
                response.message = request_response_json?.message;
              }
            })
            .finally(() => {
              resolve(response);
            });
        }
      } catch (error) {
        console.error(`Error in making API call :: `, error);
      }

      return response;
    });
  }

  static async queryProducts(searchQueryString: string) {
    const request_url = ApiEndpoints.queryProducts;
    const request_params = {
      q: searchQueryString,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.GET,
      request_params: request_params,
    });

    return response;
  }

  static async createChatSession(searchQueryString: CreateChatSessionRequest) {
    const request_url = ApiEndpoints.createChatSession;
    const request_payload = searchQueryString;

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.POST,
      request_payload: request_payload,
    });

    return response;
  }

  static async getChatSession(chatId: string) {
    const request_url = ApiEndpoints.getChatSession;
    const request_params = {
      ch_id: chatId,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.GET,
      request_params: request_params,
    });

    return response;
  }

  static async getUserChatSessions(userId: string) {
    const request_url = ApiEndpoints.getUserChatSessions;
    const request_params = {
      user_id: userId,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.GET,
      request_params: request_params,
    });

    return response;
  }

  static async getUserInfo(userId: string) {
    const request_url = ApiEndpoints.getUserInfo;
    const request_params = {
      user_id: userId,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.GET,
      request_params: request_params,
    });

    return response;
  }

  static async updateUserInfo(userInfo: UserInfoModel) {
    const request_url = ApiEndpoints.updateUserInfo;
    const request_payload = {
      ...userInfo,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.POST,
      request_payload: request_payload,
    });

    return response;
  }

  static async getChatAssistants() {
    const request_url = ApiEndpoints.getChatAssistants;

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.GET,
    });

    return response;
  }

  static async getAdminChatAssistants() {
    const request_url = ApiEndpoints.getAdminChatAssistants;

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.GET,
    });

    return response;
  }

  static async uploadFile(file: File, uploadType: string) {
    const request_url = ApiEndpoints.uploadFile;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_type', uploadType);

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.POST,
      request_payload: formData,
    });

    return response;
  }

  static async createAssistant(assistantInfo: CreateChatAssistantRequest) {
    const request_url = ApiEndpoints.createAssistant;
    const request_payload = {
      ...assistantInfo,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.POST,
      request_payload: request_payload,
    });

    return response;
  }

  static async modifyAssistant(assistantInfo: ModifyChatAssistantRequest) {
    const request_url = ApiEndpoints.modifyAssistant;
    const request_payload = {
      ...assistantInfo,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.POST,
      request_payload: request_payload,
    });

    return response;
  }

  static async getAdminChatAssistant(id: string) {
    const request_url = ApiEndpoints.getAdminChatAssistant;
    const request_params = {
      assistant_id: id,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.GET,
      request_params: request_params,
    });

    return response;
  }

  static async deleteAdminChatAssistant(id: string) {
    const request_url = ApiEndpoints.deleteAdminChatAssistant;
    const request_params = {
      assistant_id: id,
    };

    const response = await this.makeRequest({
      request_url: request_url,
      request_type: this.REQUEST_TYPES.DELETE,
      request_params: request_params,
    });

    return response;
  }
}
