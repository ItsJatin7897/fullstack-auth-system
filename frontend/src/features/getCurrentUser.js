import api from "../utils/axios";

const getCurrentUser = async () => {
  try {
    const { data } = await api.get("/user/me");
    return data;
  } catch (error) {
    if (error.response?.status === 401) {
      return null;
    }

    console.error(error);
    return null;
  }
};

export default getCurrentUser;
