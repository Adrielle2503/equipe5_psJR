import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface DataRow {
  Aba: string;
  'Nome da Coluna': string;
  Tipo: 'str' | 'float';
  Descrição: string;
}

const mockData: DataRow[] = [
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Cod Produto', Tipo: 'str', Descrição: 'Código identificador do SKU (ex: LN 355ML, LN 330ML, LN 269ML)' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Desc Produto', Tipo: 'str', Descrição: 'Descrição completa do produto (ex: GOOSE ISLAND MIDWAY NAC LN 355ML CX C/12)' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'GEO/REG', Tipo: 'str', Descrição: 'Região geográfica de destino (ex: NENO, MG, SP, SUL, CO, RJ, Export)' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Demanda', Tipo: 'float', Descrição: 'Volume previsto de venda em hl por semana (WSNP)' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'PROD / 1W', Tipo: 'float', Descrição: 'Volume programado para produção no mês (hl)' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Real', Tipo: 'float', Descrição: 'Realizado de produção acumulado no mês (hl)' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'EI Semana / EI Mês', Tipo: 'float', Descrição: 'Estoque inicial do período (semana ou mês) em hl' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Transf. Malha', Tipo: 'float', Descrição: '> 0: volume recebido de outra unidade; < 0: volume exportado (hl)' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'EFM / EF Semana', Tipo: 'float', Descrição: 'Estoque final do mês ou da semana em hl' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Suf. f (d)', Tipo: 'float', Descrição: 'Suficiência final em dias = Estoque Final / Linear de Demanda' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Suf. ini (d)', Tipo: 'float', Descrição: 'Suficiência inicial em dias = Estoque Inicial / Linear de Demanda' },
  { Aba: 'Cenário BR LN', 'Nome da Coluna': 'Container Type', Tipo: 'str', Descrição: 'Tipo de embalagem (ex: LONG NECK 355ML, LONG NECK 330ML, LONG NECK 269ML)' },
  { Aba: 'Produções Propostas PCP', 'Nome da Coluna': 'SKU', Tipo: 'str', Descrição: 'Código do SKU a ser produzido na regional NE' },
  { Aba: 'Produções Propostas PCP', 'Nome da Coluna': 'Origem', Tipo: 'str', Descrição: 'Fábrica de origem (ex: F. CAMACARI – BA, F. PERNAMBUCO – PE)' },
  { Aba: 'Produções Propostas PCP', 'Nome da Coluna': 'Destino', Tipo: 'str', Descrição: 'CDR ou região de destino do produto (ex: CDR João Pessoa, CDR Camaçari)' },
  { Aba: 'Produções Propostas PCP', 'Nome da Coluna': 'Linha', Tipo: 'str', Descrição: 'Linha de envase utilizada (ex: PE541 ou AQ541)' },
  { Aba: 'Produções Propostas PCP', 'Nome da Coluna': '1W', Tipo: 'float', Descrição: 'Volume de produção proposto pelo PCP para a semana (hl)' },
  { Aba: 'Produções Propostas PCP', 'Nome da Coluna': 'REG NE', Tipo: 'str', Descrição: 'Regional Nordeste – agrupamento das sub-regiões de demanda' },
  { Aba: 'Produções Propostas PCP', 'Nome da Coluna': 'Desc Destino', Tipo: 'str', Descrição: 'Descrição do destino (MAPAPI, NE Norte, NE Sul, NO Araguaia, NO Centro)' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'Regional Origem', Tipo: 'str', Descrição: 'Regional da unidade produtora que envia o volume (ex: REG SE, REG NE)' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'Geo Destino', Tipo: 'str', Descrição: 'Geo de destino do produto transferido (ex: REG NE, NO Centro)' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'Cod Produto', Tipo: 'str', Descrição: 'Código do produto sendo transferido' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'Desc Produto', Tipo: 'str', Descrição: 'Descrição completa do produto transferido' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'W0 02/02/2026', Tipo: 'float', Descrição: 'Volume transferido na semana W0 (hl)' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'W1 09/02/2026', Tipo: 'float', Descrição: 'Volume transferido na semana W1 (hl)' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'W2 16/02/2026', Tipo: 'float', Descrição: 'Volume transferido na semana W2 (hl)' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'W3 23/02/2026', Tipo: 'float', Descrição: 'Volume transferido na semana W3 (hl)' },
  { Aba: 'Transferências Programadas', 'Nome da Coluna': 'Trânsito', Tipo: 'float', Descrição: 'Volume em trânsito aguardando recebimento no destino (hl)' },
  { Aba: 'Cenário pré/pós correção', 'Nome da Coluna': 'Desc Produto', Tipo: 'str', Descrição: 'Nome completo do SKU analisado (ex: MALZBIER BRAHMA LN355ML SIX PAC BAND C/4)' },
  { Aba: 'Cenário pré/pós correção', 'Nome da Coluna': 'GEO/REG', Tipo: 'str', Descrição: 'Região geográfica de referência da demanda' },
  { Aba: 'Cenário pré/pós correção', 'Nome da Coluna': 'Transf. Malha', Tipo: 'float', Descrição: 'Volume de transferência entre unidades para atender a demanda regional (hl)' },
  { Aba: 'Cenário pré/pós correção', 'Nome da Coluna': 'EFM', Tipo: 'float', Descrição: 'Estoque Final do Mês após cenário aplicado (hl)' },
  { Aba: 'Cenário pré/pós correção', 'Nome da Coluna': 'Suf. f (d)', Tipo: 'float', Descrição: 'Suficiência final em dias no cenário simulado' },
  { Aba: 'Cenário pré/pós correção', 'Nome da Coluna': 'LONG NECK (Total)', Tipo: 'float', Descrição: 'Volume total de Long Neck consolidado por região (hl)' },
  { Aba: 'MACO & Custo de Produção', 'Nome da Coluna': 'MACOs – Prod. Interna', Tipo: 'float', Descrição: 'Margem de Contribuição após custos variáveis para produção no NE (R$/HL)' },
  { Aba: 'MACO & Custo de Produção', 'Nome da Coluna': 'Custo de Produção', Tipo: 'float', Descrição: 'Custo unitário de produção por SKU na unidade NENO (R$/HL)' },
];

const DataVisualizer: React.FC = () => {
  const [selectedAba, setSelectedAba] = useState<string>('Cenário BR LN');

  // Get unique Abas for the select
  const uniqueAbas = useMemo(() => {
    const abas = mockData.map(row => row.Aba);
    return Array.from(new Set(abas));
  }, []);

  // Filter data by selected Aba
  const filteredData = useMemo(() => {
    return mockData.filter(row => row.Aba === selectedAba);
  }, [selectedAba]);

  // Prepare data for the chart: Count occurrences of each Tipo in filtered data
  const tipoCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredData.forEach(row => {
      counts[row.Tipo] = (counts[row.Tipo] || 0) + 1;
    });
    return Object.entries(counts).map(([tipo, count]) => ({ tipo, count }));
  }, [filteredData]);

  return (
    <div>
      <h1>Data Visualizer</h1>
      
      {/* Select for Aba */}
      <label htmlFor="aba-select">Selecione a Aba: </label>
      <select
        id="aba-select"
        value={selectedAba}
        onChange={(e) => setSelectedAba(e.target.value)}
      >
        {uniqueAbas.map(aba => (
          <option key={aba} value={aba}>{aba}</option>
        ))}
      </select>

      {/* Table */}
      <h2>Tabela de Dados</h2>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid black', padding: '8px' }}>Aba</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Nome da Coluna</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Tipo</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Descrição</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid black', padding: '8px' }}>{row.Aba}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{row['Nome da Coluna']}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{row.Tipo}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{row.Descrição}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Chart */}
      <h2>Gráfico de Contagem por Tipo</h2>
      <BarChart width={600} height={300} data={tipoCounts}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="tipo" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>
    </div>
  );
};

export default DataVisualizer;
