"use client";
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';

type PdfChartProps = {
  label: string;
  data: any[];
};

// Cores Oficiais CJR
const PALETA = ['#001830', '#004b96', '#57A3FF', '#8abfff', '#002f5e'];

export function PdfChart({ label, data }: PdfChartProps) {
  if (!data || data.length === 0) return null;

  // Encontrar a coluna exata ignorando pontuações e espaços
  const normalize = (s: string) => s.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, '');
  const normalizedLabel = normalize(label);
  const exactColumn = Object.keys(data[0] || {}).find(col => normalize(col) === normalizedLabel) || label;

  // Se a pergunta for "De 1 a 10"
  if (label.startsWith("De 1 a 10")) {
    const frequencias: Record<number, number> = {};
    for (let i = 1; i <= 10; i++) frequencias[i] = 0; // Inicializar notas

    data.forEach(row => {
      const val = row[exactColumn];
      const nota = typeof val === 'string' ? parseInt(val, 10) : val;
      if (nota >= 1 && nota <= 10) {
        frequencias[nota] = (frequencias[nota] || 0) + 1;
      }
    });

    const chartData = Object.keys(frequencias).map(nota => ({
      name: nota,
      quantidade: frequencias[Number(nota)]
    }));

    return (
      <div className="w-full h-[170px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#004b96" stopOpacity={1}/>
                <stop offset="100%" stopColor="#001830" stopOpacity={1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
            <XAxis dataKey="name" tick={{ fill: '#001830', fontSize: 12 }} axisLine={{ stroke: '#004b96' }} tickLine={false} />
            <YAxis tick={{ fill: '#001830', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip cursor={{ fill: '#F5F5F5' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Bar dataKey="quantidade" fill="url(#colorBarGradient)" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="url(#colorBarGradient)" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  // Perguntas categóricas
  const perguntasCategoricas = [
    "Você sente que consegue equilibrar CJR, faculdade e vida pessoal?",
    "Com que frequência você participa dos eventos?",
    "Como você avalia a quantidade de eventos presenciais promovidos pela CJR?",
    "Você já pensou em sair da CJR no último mês?"
  ];

  if (perguntasCategoricas.map(normalize).includes(normalizedLabel)) {
    const frequencias: Record<string, number> = {};
    data.forEach(row => {
      const resp = row[exactColumn];
      if (resp) {
        frequencias[resp] = (frequencias[resp] || 0) + 1;
      }
    });

    const chartData = Object.keys(frequencias).map(chave => ({
      name: chave,
      value: frequencias[chave]
    })).sort((a, b) => b.value - a.value);

    if (chartData.length <= 4) {
      return (
        <div className="w-full h-[200px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <Pie
                data={chartData}
                cx="50%"
                cy="45%"
                labelLine={false}
                outerRadius={65}
                innerRadius={30}
                dataKey="value"
                stroke="#F5F5F5"
                strokeWidth={2}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PALETA[index % PALETA.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#001830', fontWeight: '500', paddingTop: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      );
    } else {
      // Gráfico de barras horizontais
      return (
        <div className="w-full h-[170px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={chartData} margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBarHoriz" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#001830" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#004b96" stopOpacity={1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e0e0e0" />
              <XAxis type="number" tick={{ fill: '#001830', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <YAxis dataKey="name" type="category" width={120} tick={{ fill: '#001830', fontSize: 11 }} axisLine={{ stroke: '#004b96' }} tickLine={false} />
              <Tooltip cursor={{ fill: '#F5F5F5' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="value" fill="url(#colorBarHoriz)" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill="url(#colorBarHoriz)" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      );
    }
  }

  return null;
}
