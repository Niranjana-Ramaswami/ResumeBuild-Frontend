import commonAPI from './commonAPI';
import { serviceURL } from './serviceURL'
// Add resume to the server(resumes) - POST - reqBody - Called by steps component
export const addResumeAPI = async (resumeData) => {
  return await commonAPI('POST', `${serviceURL}/resumes`, resumeData);
};

// Add resume to the server(history) - POST - reqBody - Called by preview component
export const addHistoryAPI = async (resumeData) => {
  return await commonAPI('POST', `${serviceURL}/history`, resumeData);
};


// get resume to the server(history) - GET -  Called by history  component
export const getHistoryAPI = async () => {
  return await commonAPI('GET', `${serviceURL}/history`, {});
};



export const deleteHistoryAPI = async (id) => {
  return await commonAPI('DELETE', `${serviceURL}/history/${id}`, {});
};

// get resume to the server(history) - GET -  Called by history  component
export const getAResumeHistoryAPI = async (id) => {
  return await commonAPI('GET', `${serviceURL}/history/${id}`, {});
};

export const updateResumeAPI=async(id,editData)=>{
  return await commonAPI('PUT',`${serviceURL}/history/${id}`,editData)
}