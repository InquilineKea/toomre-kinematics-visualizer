export interface StarData {
  id: string;
  name?: string;
  u: number;
  v: number;
  w: number;
  type: 'local' | 'pleiades' | 'nyx' | 'omega_centauri' | 'halo_streams' | 'cygnus' | 'auriga' | 'radcliffe' | 'cygnus_rift' | 'named_stars';
}

export interface ChartDataPoint {
  v: number; // X-axis
  perpSpeed: number; // Y-axis: sqrt(U^2 + W^2)
  type: 'local' | 'pleiades' | 'nyx' | 'omega_centauri' | 'halo_streams' | 'cygnus' | 'auriga' | 'radcliffe' | 'cygnus_rift' | 'named_stars';
  name?: string;
  original: StarData;
}

export enum DataStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface VelocityCircle {
  radius: number;
  label: string;
}
