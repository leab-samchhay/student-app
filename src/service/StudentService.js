import apiClient from "../api/apiClient"

const END_POINT = "student";
export const StudentService = {
  
    getAll : async() => {
        return await apiClient.get(END_POINT);
    },

    getById : async (id) => {
        return await apiClient.get(`${END_POINT}/${id}`);
    },

    postData : async(data) => {
        return await apiClient.post(END_POINT,data);
    },

    putData : async (id,data) => {
        return await apiClient.put(`${END_POINT}/${id}`,data);
    },

    deleteData : async (id) => {
        return await apiClient.delete(`${END_POINT}/${id}`);
    }
}
