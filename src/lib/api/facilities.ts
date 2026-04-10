import { cleanParams } from "../utils/format";
import { apiClient } from "@/lib/api/api-client";
import { Facility, FacilityFormData, ListParams, PaginatedResponse } from "@/lib/types";

export const getFacilities = (params?: ListParams) => 
  apiClient.get<Facility[]>("/api/facilities", {
    params: cleanParams(params),
  });


export const getFacilityById = (id: number) => {
  return apiClient.get<Facility>(`/api/facilities/${id}`);
};

export const createFacility = (data: FacilityFormData) =>
  apiClient.post<Facility>("/api/facilities", data);

export const getFacility = (id: number) =>
  apiClient.get<Facility>(`/api/facilities/${id}`);

export const updateFacility = (id: number, data: FacilityFormData) =>
  apiClient.patch<Facility>(`/api/facilities/${id}`, data);

export const deleteFacility = (id: number) =>
  apiClient.delete<void>(`/api/facilities/${id}`);
