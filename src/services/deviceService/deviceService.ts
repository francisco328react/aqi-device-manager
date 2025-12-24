import { api } from "../api";
import type { Device, DeviceAPI } from "../../pages/Devices/Devices";

function normalize(apiDevice: DeviceAPI): Device {
  return {
    id: String(apiDevice.id),
    name: apiDevice.name,
    model: apiDevice.model,
    status: apiDevice.status as "online" | "offline",
  };
}

export async function getDevices(): Promise<Device[]> {
  const { data } = await api.get<DeviceAPI[]>("/devices");
  return data.map(normalize);
}

export async function createDevice(device: Omit<Device, "id">): Promise<Device> {
  const { data } = await api.post<DeviceAPI>("/devices", device);
  return normalize(data);
}

export async function updateDevice(id: string, device: Omit<Device, "id">): Promise<Device> {
  const { data } = await api.put<DeviceAPI>(`/devices/${id}`, device);
  return normalize(data);
}

export async function deleteDevice(id: number) {
  await api.delete(`/devices/${id}`);
}
