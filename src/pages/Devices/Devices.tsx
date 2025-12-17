import { Toast } from "../../components/Toast/Toast";
import { useState, useEffect } from "react";
import { Button } from "../../components/Button/Button";
// import { Input } from "../../components/Input/Input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  getDevices,
  createDevice,
  updateDevice,
  deleteDevice,
} from "../../services/deviceService/deviceService";
import { Modal } from "../../components/Modal/Modal";
import { DeviceForm } from "../../components/DeviceForm/DeviceForm";
import { ConfirmModal } from "../../components/ConfirmModal/ConfirmModal";
import { TableSkeleton } from "../../components/TableSkeleton/TableSkeleton";
import { EmptyState } from "../../components/EmptyState/EmptyState";

export type Device = {
  id: string;
  name: string;
  model: string;
  status: "online" | "offline";
};

export type DeviceAPI = {
  id: number;
  name: string;
  model: string;
  status: string;
};

const deviceSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres").max(10),
  model: z.string().min(2, "Modelo obrigatório").max(10),
  status: z.enum(["online", "offline"]),
});

type DeviceFormData = z.infer<typeof deviceSchema>;

type ToastState = {
  message: string;
  type?: "success" | "error" | "info";
};

export function Devices() {
  const {
    // register,
    // handleSubmit,
    reset,
    setError,
  } = useForm<DeviceFormData>({
    resolver: zodResolver(deviceSchema),
  });

  const [devices, setDevices] = useState<Device[]>([]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [loading, setLoading] = useState(false);
  const [deviceToDelete, setDeviceToDelete] = useState<Device | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [loadingTable, setLoadingTable] = useState(true);

  useEffect(() => {
    async function loadDevices() {
      try {
        setLoadingTable(true);
        const data = await getDevices();
        setDevices(data);
      } catch {
        setToast({ message: "Erro ao carregar dispositivos", type: "error" });
      }
    }

    loadDevices();
  }, []);

  const handleOpenCreate = () => {
    console.log("CLIQUEI NO BOTÃO");
    setEditingDevice(null);
    reset({ name: "", model: "", status: "online" });
    setIsFormOpen(true);
  };

  const handleEdit = (device: Device) => {
    setEditingDevice(device);
    reset(device);
    setIsFormOpen(true);
  };

  // const handleDelete = async (id: string) => {
  //   try {
  //     await deleteDevice(Number(id));
  //     setDevices((prev) => prev.filter((d) => d.id !== id));
  //     setToast({ message: "Dispositivo removido com sucesso!", type: "success" });
  //   } catch {
  //     setToast({ message: "Erro ao excluir dispositivo", type: "error" });
  //   }
  // };

  const onSubmit = async (data: DeviceFormData) => {
    try {
      setLoading(true);

      if (editingDevice) {
        const updatedFromApi = await updateDevice(
          Number(editingDevice.id),
          data
        );

        const updatedDevice: Device = {
          ...updatedFromApi,
          id: String(updatedFromApi.id),
        };

        setDevices((prev) =>
          prev.map((d) => (d.id === editingDevice.id ? updatedDevice : d))
        );

        setToast({
          message: "Dispositivo atualizado com sucesso!",
          type: "success",
        });
      } else {
        const createdFromApi = await createDevice(data);

        const createdDevice: Device = {
          ...createdFromApi,
          id: String(createdFromApi.id),
        };

        setDevices((prev) => [...prev, createdDevice]);

        setToast({
          message: "Dispositivo criado com sucesso!",
          type: "success",
        });
      }

      setIsFormOpen(false);
    } catch (error: any) {
      const apiErros = error?.response?.data?.errors;;

      if(apiErros) {
        Object.entries(apiErros).forEach(([field, message]) => {
          setError(field as keyof DeviceFormData, {
            type: "server",
            message: String(message),
          });
        });
        return;
      }

      setToast({ message: "Erro ao salvar dispositivo", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deviceToDelete) return;

    try {
      setDeleting(true);
      await deleteDevice(Number(deviceToDelete.id));

      setDevices((prev) => prev.filter((d) => d.id !== deviceToDelete.id));

      setToast({
        message: "Dispositivo removido com sucesso!",
        type: "success",
      });
      setDeviceToDelete(null);
    } catch {
      setToast({ message: "Erro ao excluir dispositivo", type: "error" });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dispositivos</h1>
        <Button onClick={handleOpenCreate}>Novo Dispositivo</Button>
      </div>

      {/* Tabela */}
      {loadingTable ? (
        <TableSkeleton rows={5} columns={4} />
      ) : devices.length === 0 ? (
        <EmptyState 
          title="Nenhum dispositivo encontrado"
          description="VOcê ainda não cadastrou nenhum dispositivo. Comece criando o primeiro"
          actionText="Criar dispositivo"
          onAction={handleOpenCreate}
        />
      ) : (
        <div className="bg-white rounded-xl border shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Nome</th>
                <th className="p-3 text-left">Modelo</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Ações</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.id} className="border-t">
                  <td className="p-3">{device.name}</td>
                  <td className="p-3">{device.model}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        device.status === "online"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {device.status}
                    </span>
                  </td>
                  <td className="p-3 flex gap-2">
                    <Button onClick={() => handleEdit(device)}>Editar</Button>
                    <Button onClick={() => setDeviceToDelete(device)}>
                      Excluir
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Formulário */}

      <Modal open={isFormOpen} onClose={() => setIsFormOpen(false)}>
        <h2 className="text-xl font-bold mb-4">
          {editingDevice ? "Editar Dispositivo" : "Novo Dispositivo"}
        </h2>

        <DeviceForm
          defaultValues={
            editingDevice || { name: "", model: "", status: "online" }
          }
          onSubmit={onSubmit}
          loading={loading}
        />

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </Modal>

      <ConfirmModal
        open={!!deviceToDelete}
        title="Excluir dispositivo"
        description={`Deseja realmente excluir o dispositivo "${deviceToDelete?.name}"?`}
        confirmText="Excluir"
        loading={deleting}
        onCancel={() => setDeviceToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
