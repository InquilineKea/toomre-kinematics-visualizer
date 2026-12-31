import React, { useMemo } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceDot,
  ReferenceLine,
  LabelList,
  Customized
} from 'recharts';
import { StarData, ChartDataPoint, VelocityCircle } from '../types';

interface ToomreChartProps {
  localStars: StarData[];
  pleiadesStars: StarData[];
  nyxStars: StarData[];
  omegaStars: StarData[];
  haloStreamStars: StarData[];
  cygnusStars: StarData[];
  aurigaStars: StarData[];
  radcliffeStars: StarData[];
  cygnusRiftStars: StarData[];
  namedStars: StarData[];
  viewMode?: 'galactic' | 'disk' | 'solar';
}

const VELOCITY_CIRCLES: VelocityCircle[] = [
  { radius: 50, label: '50 km/s' },
  { radius: 100, label: '100 km/s' },
  { radius: 150, label: '150 km/s' },
  { radius: 200, label: '200 km/s' },
  { radius: 300, label: '300 km/s' },
];

const processData = (stars: StarData[]): ChartDataPoint[] => {
  return stars.map(s => ({
    v: s.v, // X-axis
    perpSpeed: Math.sqrt(s.u * s.u + s.w * s.w), // Y-axis
    type: s.type,
    name: s.name,
    original: s
  }));
};

interface DispersionPoint {
  v: number;
  perpSpeed: number;
  meanV: number;
  meanPerp: number;
  type: 'dispersion_boundary';
  clusterType: string;
}

// Calculate 1.5-sigma dispersion ellipse for a group of stars
const calculateDispersionEllipse = (data: ChartDataPoint[], sigma: number = 1.5): DispersionPoint[] => {
  if (data.length < 4) return []; // Need statistical significance

  const clusterType = data[0].type;
  const vs = data.map(d => d.v);
  const perps = data.map(d => d.perpSpeed);

  const meanV = vs.reduce((a, b) => a + b, 0) / vs.length;
  const meanPerp = perps.reduce((a, b) => a + b, 0) / perps.length;

  // Calculate Standard Deviations
  const varV = vs.reduce((sq, n) => sq + Math.pow(n - meanV, 2), 0) / (vs.length - 1);
  const varPerp = perps.reduce((sq, n) => sq + Math.pow(n - meanPerp, 2), 0) / (perps.length - 1);
  
  const stdV = Math.sqrt(varV);
  const stdPerp = Math.sqrt(varPerp);
  
  const points: DispersionPoint[] = [];
  // Generate ellipse points
  for (let i = 0; i <= 360; i += 10) {
    const rad = (i * Math.PI) / 180;
    points.push({
      v: meanV + sigma * stdV * Math.cos(rad),
      perpSpeed: meanPerp + sigma * stdPerp * Math.sin(rad),
      meanV,
      meanPerp,
      type: 'dispersion_boundary',
      clusterType
    });
  }
  return points;
};

// Generate Galactic Escape Velocity Curve (approx 550 km/s relative to Galactic Center)
const generateEscapeCurve = () => {
  const vLsr = 232;
  const vEsc = 550;
  const data = [];
  // Scan V range
  for (let v = -800; v <= 400; v += 5) {
     const valInside = (vEsc * vEsc) - Math.pow(v + vLsr, 2);
     if (valInside >= 0) {
       data.push({ v, perpSpeed: Math.sqrt(valInside) });
     }
  }
  return data;
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;

    // Handle Dispersion Boundary Tooltip
    if (data.type === 'dispersion_boundary') {
      const clusterName = data.clusterType.replace(/_/g, ' ').toUpperCase();
      return (
        <div className="bg-slate-900/95 border border-slate-500 p-3 rounded shadow-xl text-xs text-slate-200 z-50 backdrop-blur-sm">
          <p className="font-bold text-white mb-2 border-b border-slate-700 pb-1">{clusterName} (Mean Stats)</p>
          <div className="space-y-1 font-mono">
             <p><span className="text-slate-400">Mean V:</span> <span className="text-emerald-400">{data.meanV.toFixed(1)} km/s</span></p>
             <p><span className="text-slate-400">Mean √U²+W²:</span> <span className="text-emerald-400">{data.meanPerp.toFixed(1)} km/s</span></p>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 italic text-center">1.5σ Velocity Dispersion Boundary</p>
        </div>
      );
    }

    // Skip tooltip for background lines/contours if not caught above
    if (!data.type && (data as any).name?.includes('Ref')) return null;
    if (!data.type && (data as any).name?.includes('Escape')) return null;
    if (!data.type) return null;

    const typeLabel = data.type.replace('_', ' ').toUpperCase();
    return (
      <div className="bg-slate-800 border border-slate-600 p-3 rounded shadow-lg text-xs text-slate-200 z-50">
        <p className="font-bold text-slate-100 mb-1">{data.name || 'Unknown Star'}</p>
        <p className="text-blue-300">Group: {typeLabel}</p>
        <div className="mt-2 space-y-1 font-mono">
          <p>V (Rot): {data.v.toFixed(1)} km/s</p>
          <p>√U²+W²: {data.perpSpeed.toFixed(1)} km/s</p>
          <div className="border-t border-slate-700 pt-1 mt-1 opacity-75">
            <p>U: {data.original.u.toFixed(1)}</p>
            <p>W: {data.original.w.toFixed(1)}</p>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// Generate points for circles
const generateCircleData = (radius: number, points = 100) => {
  const data = [];
  for (let i = 0; i <= points; i++) {
    const v = -radius + (i * (2 * radius)) / points;
    const valInside = radius * radius - v * v;
    if (valInside >= 0) {
      data.push({ v, perpSpeed: Math.sqrt(valInside) });
    }
  }
  return data;
};

// Custom component to render a filled polygon (ellipse) - No Stroke, just Fill
const DispersionRegion = (props: any) => {
  const { xAxisMap, yAxisMap, data, color } = props;
  const xAxis = xAxisMap && xAxisMap[0];
  const yAxis = yAxisMap && yAxisMap[0];

  if (!xAxis || !yAxis || !data || !data.length) return null;

  const linePath = data.map((point: any, i: number) => {
    const x = xAxis.scale(point.v);
    const y = yAxis.scale(point.perpSpeed);
    return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
  }).join(' ') + ' Z';

  return (
    <path
      d={linePath}
      stroke="none"
      fill={color}
      fillOpacity={0.15}
      style={{ pointerEvents: 'none' }}
    />
  );
};

const ToomreChart: React.FC<ToomreChartProps> = ({ 
  localStars, 
  pleiadesStars, 
  nyxStars, 
  omegaStars, 
  haloStreamStars,
  cygnusStars,
  aurigaStars,
  radcliffeStars,
  cygnusRiftStars,
  namedStars,
  viewMode = 'galactic'
}) => {
  const localData = useMemo(() => processData(localStars), [localStars]);
  const pleiadesData = useMemo(() => processData(pleiadesStars), [pleiadesStars]);
  const nyxData = useMemo(() => processData(nyxStars), [nyxStars]);
  const omegaData = useMemo(() => processData(omegaStars), [omegaStars]);
  const haloData = useMemo(() => processData(haloStreamStars), [haloStreamStars]);
  const cygnusData = useMemo(() => processData(cygnusStars), [cygnusStars]);
  const aurigaData = useMemo(() => processData(aurigaStars), [aurigaStars]);
  const radcliffeData = useMemo(() => processData(radcliffeStars), [radcliffeStars]);
  const riftData = useMemo(() => processData(cygnusRiftStars), [cygnusRiftStars]);
  const namedData = useMemo(() => processData(namedStars), [namedStars]);

  // Calculate Dispersion Ellipses
  const localEllipse = useMemo(() => calculateDispersionEllipse(localData), [localData]);
  const pleiadesEllipse = useMemo(() => calculateDispersionEllipse(pleiadesData), [pleiadesData]);
  const nyxEllipse = useMemo(() => calculateDispersionEllipse(nyxData), [nyxData]);
  const omegaEllipse = useMemo(() => calculateDispersionEllipse(omegaData), [omegaData]);
  const haloEllipse = useMemo(() => calculateDispersionEllipse(haloData), [haloData]);
  const cygnusEllipse = useMemo(() => calculateDispersionEllipse(cygnusData), [cygnusData]);
  const aurigaEllipse = useMemo(() => calculateDispersionEllipse(aurigaData), [aurigaData]);
  const radcliffeEllipse = useMemo(() => calculateDispersionEllipse(radcliffeData), [radcliffeData]);
  const riftEllipse = useMemo(() => calculateDispersionEllipse(riftData), [riftData]);

  const escapeCurve = useMemo(() => generateEscapeCurve(), []);

  // Generate background circles data
  const circleSeries = useMemo(() => {
    return VELOCITY_CIRCLES.map(c => ({
      ...c,
      data: generateCircleData(c.radius)
    }));
  }, []);

  // Cluster Configuration for Rendering
  const clusters = useMemo(() => [
    { id: 'local', name: 'Local (<50pc)', data: localData, ellipse: localEllipse, color: '#38bdf8', shape: 'circle' },
    { id: 'pleiades', name: 'Pleiades', data: pleiadesData, ellipse: pleiadesEllipse, color: '#fbbf24', shape: 'triangle' },
    { id: 'cygnus', name: 'Cygnus X-1/OB3', data: cygnusData, ellipse: cygnusEllipse, color: '#f97316', shape: 'star' },
    { id: 'rift', name: 'Cygnus Rift', data: riftData, ellipse: riftEllipse, color: '#84cc16', shape: 'wye' },
    { id: 'auriga', name: 'Auriga Peninsula', data: aurigaData, ellipse: aurigaEllipse, color: '#2dd4bf', shape: 'diamond' },
    { id: 'radcliffe', name: 'Radcliffe Wave', data: radcliffeData, ellipse: radcliffeEllipse, color: '#ef4444', shape: 'square' },
    { id: 'nyx', name: 'Nyx Stream', data: nyxData, ellipse: nyxEllipse, color: '#f472b6', shape: 'cross' },
    { id: 'omega', name: 'Omega Centauri', data: omegaData, ellipse: omegaEllipse, color: '#a855f7', shape: 'star' },
    { id: 'halo', name: 'Halo Streams', data: haloData, ellipse: haloEllipse, color: '#22c55e', shape: 'wye' },
  ], [
    localData, localEllipse,
    pleiadesData, pleiadesEllipse,
    cygnusData, cygnusEllipse,
    riftData, riftEllipse,
    aurigaData, aurigaEllipse,
    radcliffeData, radcliffeEllipse,
    nyxData, nyxEllipse,
    omegaData, omegaEllipse,
    haloData, haloEllipse
  ]);

  // Define domains based on viewMode
  const domains = useMemo(() => {
    if (viewMode === 'solar') {
        return {
            x: [-80, 50],
            y: [0, 80]
        }
    }
    if (viewMode === 'disk') {
      return {
        x: [-350, 100],
        y: [0, 350]
      };
    }
    return {
      x: [-600, 200],
      y: [0, 550]
    };
  }, [viewMode]);

  return (
    <div className="w-full h-[600px] bg-slate-900 rounded-xl border border-slate-700 p-4 relative overflow-hidden transition-all duration-500">
      <div className="absolute top-4 right-4 z-10 text-slate-500 text-xs text-right pointer-events-none bg-slate-900/80 p-2 rounded border border-slate-800/50">
        <div className="font-bold text-slate-300">Toomre Diagram</div>
        <div>X: Rotational Velocity (V)</div>
        <div>Y: Total Perpendicular Velocity (√U²+W²)</div>
        {viewMode === 'disk' && <div className="text-amber-500 font-semibold mt-1">Disk Focus</div>}
        {viewMode === 'solar' && <div className="text-sky-400 font-semibold mt-1">Solar Neighborhood Zoom</div>}
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
          
          <XAxis 
            type="number" 
            dataKey="v" 
            name="V velocity" 
            unit=" km/s" 
            domain={domains.x} 
            allowDataOverflow={true}
            stroke="#94a3b8"
            label={{ value: "V (km/s) relative to LSR", position: 'insideBottom', offset: -10, fill: "#94a3b8" }}
          />
          <YAxis 
            type="number" 
            dataKey="perpSpeed" 
            name="Perpendicular Speed" 
            unit=" km/s" 
            domain={domains.y}
            allowDataOverflow={true}
            stroke="#94a3b8"
            label={{ value: "√(U² + W²) (km/s)", angle: -90, position: 'insideLeft', fill: "#94a3b8" }}
          />
          
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          <Legend wrapperStyle={{ color: '#e2e8f0', paddingTop: '10px' }} />

          {/* Escape Velocity Curve - Only show in galactic view */}
          {viewMode === 'galactic' && (
            <Scatter
              name="Escape Velocity"
              data={escapeCurve}
              line={{ stroke: '#ef4444', strokeWidth: 2, strokeDasharray: '10 5' }}
              shape={() => <></>}
              legendType="line"
              isAnimationActive={false}
            />
          )}

          {/* Velocity Circles */}
          {circleSeries.map((circle, idx) => (
             <Scatter
                key={`circle-${circle.radius}`}
                name={`Ref ${circle.label}`}
                data={circle.data}
                line={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '3 3' }}
                shape={() => <></>} // Hide dots for the circle lines
                legendType="none"
                isAnimationActive={false}
             />
          ))}

          {/* Reference Dot for LSR (0,0) */}
          <ReferenceDot x={0} y={0} r={4} fill="#e2e8f0" stroke="none" />
          <ReferenceLine x={0} stroke="#475569" strokeDasharray="3 3" />

          {/* Render Clusters: Fill (Customized), Stroke (Scatter-Line), Points (Scatter) */}
          {clusters.map((cluster) => (
            <React.Fragment key={cluster.id}>
              {/* Fill */}
              <Customized component={<DispersionRegion data={cluster.ellipse} color={cluster.color} />} />
              
              {/* Stroke & Interactive Boundary */}
              <Scatter
                name={`${cluster.name} Boundary`}
                data={cluster.ellipse}
                line={{ stroke: cluster.color, strokeWidth: 2, strokeDasharray: '5 5' }}
                shape={() => <></>}
                legendType="none"
                isAnimationActive={false}
              />
              
              {/* Stars */}
              <Scatter 
                name={cluster.name} 
                data={cluster.data} 
                fill={cluster.color} 
                shape={cluster.shape as any}
              >
                 {cluster.id === 'halo' && (
                    <LabelList 
                      dataKey="name" 
                      position="top" 
                      offset={5}
                      style={{ 
                        fill: cluster.color, 
                        fontSize: '9px', 
                        fontWeight: '600',
                        textShadow: '0px 2px 4px rgba(0,0,0,0.8)' 
                      }} 
                    />
                 )}
              </Scatter>
            </React.Fragment>
          ))}
          
          {/* Named Famous Stars */}
          <Scatter
            name="Famous Stars"
            data={namedData}
            fill="#ffffff"
            shape="cross"
          >
            <LabelList 
              dataKey="name" 
              position="top" 
              style={{ fill: '#ffffff', fontSize: '11px', fontWeight: 'bold' }} 
            />
          </Scatter>

        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ToomreChart;
