import { Button } from "../../components/Button/Button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

type StatCardProps = {
  title: string;
  value: number;
};

function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border flex flex-col gap-2">
      <span className="text-gray-500 text-sm">{title}</span>
      <strong className="text-3xl">{value}</strong>
    </div>
  );
}

const devicesStatusData = [
  { name: "Online", value: 18 },
  { name: "Offline", value: 6 },
];

const activityData = [
  { name: "Seg", acessos: 40 },
  { name: "Ter", acessos: 55 },
  { name: "Qua", acessos: 48 },
  { name: "Qui", acessos: 70 },
  { name: "Sex", acessos: 65 },
];

export function Home() {
  const stats: StatCardProps[] = [
    { title: "Dispositivos Cadastrados", value: 24 },
    { title: "Dispositivos Online", value: 18 },
    { title: "Dispositivos Offline", value: 6 },
    { title: "Alertas Ativos", value: 2 },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Button>Atualizar Dados</Button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item, index) => (
          <StatCard key={index} title={item.title} value={item.value} />
        ))}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Linhas */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">Acessos na Semana</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="acessos" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Barras */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">
            Status dos Dispositivos
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={devicesStatusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lista de Atualizações */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">Últimas Atualizações</h2>

        <ul className="flex flex-col gap-3 text-sm">
          <li className="flex justify-between">
            <span>Sensor Temperatura - Sala 3</span>
            <span className="text-green-600">Online</span>
          </li>

          <li className="flex justify-between">
            <span>Dispositivo Android X23</span>
            <span className="text-red-600">Offline</span>
          </li>

          <li className="flex justify-between">
            <span>Gateway Central</span>
            <span className="text-green-600">Online</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
