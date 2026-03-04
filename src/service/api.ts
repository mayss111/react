import axios from "axios";
import type { AxiosResponse } from "axios";

const url: string = "http://localhost:3001/events";

export interface Event {
  id?: number;
  name: string;
  description: string;
  img: string;
  price: number;
  nbTickets: number;
  nbParticipants: number;
  like: boolean;
}

export const getallEvents = async (id?: number | string): Promise<AxiosResponse> => {
  if (id) return await axios.get(`${url}/${id}`);
  return await axios.get(url);
};

export const addEvent = async (event: Event): Promise<AxiosResponse> => {
  return await axios.post(url, event);
};

export const editEvent = async (id: number | string, event: Event): Promise<AxiosResponse> => {
  return await axios.put(`${url}/${id}`, event);
};

export const deleteEvent = async (id: number | string): Promise<AxiosResponse> => {
  return await axios.delete(`${url}/${id}`);
};