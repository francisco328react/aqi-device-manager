import { useForm } from 'react-hook-form'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '../Button/Button'
import { Input } from '../Input/Input'

const deviceSchema = z.object({
    name: z.string().min(10, "Nome deve ter no minimo 3 caracteres"),
    model: z.string().min(2, "Model obrigatório"),
    status: z.enum(["online", "offline"]),
})

export type DeviceFormData = z.infer<typeof deviceSchema>

type Props = {
    defaultValues?: DeviceFormData;
    onSubmit: (data: DeviceFormData) => void;
    loading?: boolean;
}

export function DeviceForm({ defaultValues, onSubmit, loading }: Props) {
    const { register, handleSubmit, formState: { errors }, } = useForm<DeviceFormData>({
        resolver: zodResolver(deviceSchema),
        defaultValues,
    })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
            <div>
                <Input label='Nome' {...register("name")}/>
                {errors.name && (
                    <p className='text-red-500 text-xs'>{errors.name.message}</p>
                )}
            </div>

            <div>
                <Input label='Modelo' {...register("model")} />
                {errors.model && (
                    <p className='text-red-500 text-xs'>{errors.model.message}</p>
                )}
            </div>

            <div>
                <label className='text-sm font-medium'>Status</label>
                <select 
                    {...register("status")}
                    className='border rounded-xl px-3 py-2 w-full'
                >
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                </select>
            </div>

            <div className='flex justify-end gap-2'>
                <Button type='submit' disabled={loading}>
                    {loading ? "Salvando" : "salvar"}
                </Button>
            </div>
        </form>
    )
}