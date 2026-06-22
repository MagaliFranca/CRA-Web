import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function StatusChart({ dados = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Status dos Trechos (%)</h3>

      <div className="flex justify-center">
        <PieChart width={220} height={220}>
          <Pie
            data={dados}
            dataKey="value"
            innerRadius={70}
            outerRadius={95}
            paddingAngle={2}
          >
            {dados.map((entrada) => (
              <Cell key={entrada.name} fill={entrada.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      <div className="flex flex-col gap-2 mt-2">
        {dados.map((entrada) => (
          <div key={entrada.name} className="flex items-center gap-2 text-sm text-gray-600">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: entrada.color }} />
            {entrada.name}
          </div>
        ))}
      </div>
    </div>
  );
}