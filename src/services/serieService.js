import { AfficherLescarte } from "../ui/cards.js";
import api from "./api.js";

  
export async function getAll(){
  const response = await api.get("/series");

  return response.data;
}

export async function getById(id) {
  const response = await api.get(`/series/${id}`);
  return response.data;

  
  
}

export async function create(seris) {
  const response = await api.post("/series",seris);
  return response.data;
}

export async function remove(id){
  const response = await api.delete(`/series/${id}`);
   
  return response.data
  
}

export async function update(id, data) {

  const response = await api.put(`/series/${id}`,
      data
  )
  console.log(data);
  
  return response.data
  
}

