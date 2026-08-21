import axios from "axios";

// Always send cookies to the API (needed for cross-origin Render/Vercel)
axios.defaults.withCredentials = true;

export const getAllHandler = async (url) => {
    const res = await axios.get(url, { withCredentials: true });
    return res.data;
};

export const getSingleHandler = async (url) => {
    const res = await axios.get(url, { withCredentials: true });
    return res?.data?.result;
};

export const postHandler = async ({ url, body }) => {
    return await axios.post(url, body, { withCredentials: true });
};

export const updateHandler = async ({ url, body }) => {
    const res = await axios.patch(url, body, { withCredentials: true });
    return res?.data?.result;
};

export const updateHandlerPut = async ({ url, body }) => {
    return await axios.put(url, body, { withCredentials: true });
};

export const deleteHandler = async (url) => {
    return await axios.delete(url, { withCredentials: true });
};
