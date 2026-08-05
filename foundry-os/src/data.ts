// Sample data for the Foundry OS demo, ported from the Digital Factory
// Redesign prototype (machines, production plans, alerts, operators).

export type MachineStatus = 'Running' | 'Idle' | 'Stopped' | 'Maintenance' | 'Offline';

export interface Machine {
  id: string;
  sap: string;
  mould: string;
  shift: 'DAY' | 'NIGHT';
  status: MachineStatus;
  speed: number;
  rated: number;
  cavity: number;
  plant: string;
}

export const machines: Machine[] = [
  { id: 'inm40', sap: '404766', mould: 'MLD-CP33', shift: 'NIGHT', status: 'Running', speed: 150, rated: 150, cavity: 32, plant: 'INM' },
  { id: 'inm39', sap: '404262', mould: 'MLD-1L11', shift: 'NIGHT', status: 'Running', speed: 74, rated: 75, cavity: 4, plant: 'INM' },
  { id: 'inm38', sap: '407762', mould: 'MLD-1L21', shift: 'NIGHT', status: 'Idle', speed: 0, rated: 78, cavity: 4, plant: 'INM' },
  { id: 'inm37', sap: '403700', mould: 'MLD-GC13', shift: 'NIGHT', status: 'Running', speed: 148, rated: 150, cavity: 4, plant: 'INM' },
  { id: 'inm36', sap: '405039', mould: 'MLD-CT30', shift: 'NIGHT', status: 'Maintenance', speed: 0, rated: 130, cavity: 8, plant: 'INM' },
  { id: 'inm35', sap: '406210', mould: 'MLD-CT19', shift: 'DAY', status: 'Stopped', speed: 0, rated: 120, cavity: 6, plant: 'INM' },
  { id: 'inm34', sap: '404960', mould: 'MLD-CT25', shift: 'DAY', status: 'Running', speed: 118, rated: 120, cavity: 6, plant: 'INM' },
  { id: 'inm33', sap: '404765', mould: 'MLD-CP31', shift: 'DAY', status: 'Running', speed: 145, rated: 150, cavity: 8, plant: 'INM' },
  { id: 'inm32', sap: '404971', mould: 'MLD-CT19', shift: 'DAY', status: 'Idle', speed: 0, rated: 110, cavity: 6, plant: 'INM' },
  { id: 'inm31', sap: '403981', mould: 'MLD-CT18', shift: 'DAY', status: 'Running', speed: 132, rated: 135, cavity: 6, plant: 'INM' },
  { id: 'inm30', sap: '405512', mould: 'MLD-CT18', shift: 'DAY', status: 'Running', speed: 140, rated: 140, cavity: 8, plant: 'INM' },
  { id: 'inm29', sap: '406044', mould: 'MLD-GC09', shift: 'DAY', status: 'Offline', speed: 0, rated: 95, cavity: 4, plant: 'INM' },
  { id: 'inm28', sap: '402213', mould: 'MLD-GC09', shift: 'DAY', status: 'Running', speed: 96, rated: 95, cavity: 4, plant: 'INM' },
  { id: 'inm27', sap: '401877', mould: 'MLD-CP12', shift: 'DAY', status: 'Running', speed: 88, rated: 90, cavity: 6, plant: 'INM' },
  { id: 'inm26', sap: '403322', mould: 'MLD-CP12', shift: 'DAY', status: 'Idle', speed: 0, rated: 90, cavity: 6, plant: 'INM' },
  { id: 'inm25', sap: '404511', mould: 'MLD-1L05', shift: 'DAY', status: 'Running', speed: 112, rated: 115, cavity: 8, plant: 'INM' },
];

export interface ProductionPlan {
  machine: string;
  sap: string;
  mould: string;
  shift: 'DAY' | 'NIGHT';
  scheduled: string;
  updated: string;
  hours: number;
  speed: number;
  cavity: number;
}

export const productionPlans: ProductionPlan[] = [
  { machine: 'inm40', sap: '404766', mould: 'MLD-CP33', shift: 'NIGHT', scheduled: '2026-07-08', updated: '2026-07-07 07:43', hours: 13, speed: 150, cavity: 32 },
  { machine: 'inm39', sap: '404262', mould: 'MLD-1L11', shift: 'NIGHT', scheduled: '2026-07-08', updated: '2026-07-07 07:43', hours: 13, speed: 75, cavity: 4 },
  { machine: 'inm38', sap: '407762', mould: 'MLD-1L21', shift: 'NIGHT', scheduled: '2026-07-08', updated: '2026-07-07 07:43', hours: 13, speed: 78, cavity: 4 },
  { machine: 'inm37', sap: '403700', mould: 'MLD-GC13', shift: 'NIGHT', scheduled: '2026-07-08', updated: '2026-07-07 07:43', hours: 13, speed: 150, cavity: 4 },
  { machine: 'inm36', sap: '405039', mould: 'MLD-CT30', shift: 'NIGHT', scheduled: '2026-07-08', updated: '2026-07-07 07:43', hours: 13, speed: 130, cavity: 8 },
  { machine: 'inm35', sap: '406210', mould: 'MLD-CT19', shift: 'DAY', scheduled: '2026-07-07', updated: '2026-07-06 08:12', hours: 12, speed: 120, cavity: 6 },
  { machine: 'inm34', sap: '404960', mould: 'MLD-CT25', shift: 'DAY', scheduled: '2026-07-07', updated: '2026-07-06 08:12', hours: 12, speed: 120, cavity: 6 },
  { machine: 'inm33', sap: '404765', mould: 'MLD-CP31', shift: 'DAY', scheduled: '2026-07-07', updated: '2026-07-06 08:12', hours: 12, speed: 150, cavity: 8 },
  { machine: 'inm32', sap: '404971', mould: 'MLD-CT19', shift: 'DAY', scheduled: '2026-07-07', updated: '2026-07-06 08:12', hours: 12, speed: 110, cavity: 6 },
  { machine: 'inm31', sap: '403981', mould: 'MLD-CT18', shift: 'DAY', scheduled: '2026-07-07', updated: '2026-07-06 08:12', hours: 12, speed: 135, cavity: 6 },
  { machine: 'inm30', sap: '405512', mould: 'MLD-CT18', shift: 'DAY', scheduled: '2026-07-07', updated: '2026-07-06 08:12', hours: 12, speed: 140, cavity: 8 },
  { machine: 'inm29', sap: '406044', mould: 'MLD-GC09', shift: 'DAY', scheduled: '2026-07-07', updated: '2026-07-06 08:12', hours: 12, speed: 95, cavity: 4 },
];

export type AlertLevel = 'Critical' | 'High' | 'Medium';

export interface AlertRecord {
  id: number;
  device: string;
  time: string;
  level: AlertLevel;
  sensor: string;
  event: string;
}

export const alerts: AlertRecord[] = [
  { id: 1, device: 'inm23', time: '2026-07-07 11:57:07', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 45 minutes ago.' },
  { id: 2, device: 'inm33', time: '2026-07-07 11:57:09', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 42 minutes ago.' },
  { id: 3, device: 'inm32', time: '2026-07-07 11:57:10', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 40 minutes ago.' },
  { id: 4, device: 'inm31', time: '2026-07-07 11:57:12', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 39 minutes ago.' },
  { id: 5, device: 'inm30', time: '2026-07-07 11:57:13', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 38 minutes ago.' },
  { id: 6, device: 'inm35', time: '2026-07-07 11:57:20', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 33 minutes ago.' },
  { id: 7, device: 'inm34', time: '2026-07-07 13:06:02', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 5 minutes ago.' },
  { id: 8, device: 'inm26', time: '2026-07-07 11:57:32', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 15 minutes ago.' },
  { id: 9, device: 'inm29', time: '2026-07-07 11:57:32', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 15 minutes ago.' },
  { id: 10, device: 'inm27', time: '2026-07-07 11:57:34', level: 'Critical', sensor: 'System', event: 'Device Offline. Last event received 15 minutes ago.' },
  { id: 11, device: 'inm34', time: '2026-07-07 09:12:44', level: 'High', sensor: 'Temperature', event: 'Barrel temperature exceeded threshold (245°C).' },
  { id: 12, device: 'inm40', time: '2026-07-07 08:04:11', level: 'High', sensor: 'Pressure', event: 'Injection pressure spike detected.' },
  { id: 13, device: 'inm31', time: '2026-07-07 07:51:02', level: 'Medium', sensor: 'Cycle', event: 'Cycle time drift of 8% from baseline.' },
  { id: 14, device: 'inm28', time: '2026-07-07 06:30:00', level: 'Medium', sensor: 'Cycle', event: 'Minor cavity fill imbalance detected.' },
];

export const operatorsInProgress = 5;

export const statusTone: Record<MachineStatus, 'success' | 'warning' | 'danger' | 'info' | 'neutral'> = {
  Running: 'success',
  Idle: 'warning',
  Stopped: 'danger',
  Maintenance: 'info',
  Offline: 'neutral',
};

export const levelTone: Record<AlertLevel, 'danger' | 'warning' | 'info'> = {
  Critical: 'danger',
  High: 'warning',
  Medium: 'info',
};
