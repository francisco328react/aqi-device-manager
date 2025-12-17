import { api } from "../api";

import type { Device } from "../../pages/Devices/Devices";

export const getDevices = async () => {
    const { data } = await api.get<Device[]>("/devices")
    return data;
}

export const createDevice = async (device: Omit<Device, "id">) => {
    const { data } = await api.post<Device>("/devices", device)
    return data
}

export const updateDevice = async (id: number, device: Omit<Device, "id">) => {
    const { data } = await api.put<Device>(`/devices/${id}`, device)
    return data
}

export const deleteDevice = async (id: number) => {
    await api.delete(`/devices/${id}`)
}