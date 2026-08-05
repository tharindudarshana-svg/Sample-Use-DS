import { useNavigate } from 'react-router-dom';
import {
  EntgraKpiTile,
  EntgraKpiGrid,
  EntgraCard,
  EntgraProgressBar,
} from '@entgra-ui/mantine';
import {
  IconActivity,
  IconBell,
  IconClipboardList,
  IconReportAnalytics,
  IconBox,
  IconDeviceDesktop,
} from '@tabler/icons-react';
import { AppShell } from '../AppShell';
import { machines, alerts, operatorsInProgress, type MachineStatus } from '../data';

const STATUS_DOT: Record<MachineStatus, string> = {
  Running: '#15803D',
  Idle: '#B45309',
  Stopped: '#B91C1C',
  Maintenance: '#1D4ED8',
  Offline: '#4B5563',
};

export default function DashboardPage() {
  const navigate = useNavigate();

  const statusCounts: Record<string, number> = {};
  for (const m of machines) statusCounts[m.status] = (statusCounts[m.status] ?? 0) + 1;
  const runningCount = statusCounts.Running ?? 0;

  const criticalAlerts = alerts.filter((a) => a.level === 'Critical').slice(0, 5);

  const kpis = [
    { label: 'Active machines', value: `${runningCount}/${machines.length}`, delta: '+6.2%', deltaTone: 'positive' as const, icon: IconActivity, accent: 'blue' as const },
    { label: 'Open alerts', value: String(alerts.length), delta: '-5%', deltaTone: 'negative' as const, icon: IconBell, accent: 'red' as const },
    { label: 'Workorders in progress', value: String(operatorsInProgress), delta: '+8.4%', deltaTone: 'positive' as const, icon: IconClipboardList, accent: 'green' as const },
    { label: 'Bill / QA rejects', value: '324', delta: '-15%', deltaTone: 'negative' as const, icon: IconReportAnalytics, accent: 'red' as const },
  ];

  const quickLinks = [
    { label: 'Operator Workorders', desc: 'Assign and track shift runs', icon: IconClipboardList, onClick: () => navigate('/') },
    { label: 'Production Plans', desc: 'Scheduled runs by machine', icon: IconBox, onClick: () => navigate('/production-plans') },
    { label: 'Device Types', desc: 'Manage enrollment templates', icon: IconDeviceDesktop, onClick: () => navigate('/') },
    { label: 'Reports', desc: 'Generate operational reports', icon: IconReportAnalytics, onClick: () => navigate('/') },
  ];

  return (
    <AppShell
      breadcrumbSection="Home"
      title="Good afternoon, Admin"
      description="Here's what's happening across INM plant right now."
    >
      <div style={{ marginTop: 4 }}>
        <EntgraKpiGrid layout="grid" stretch>
          {kpis.map((k) => (
            <EntgraKpiTile key={k.label} label={k.label} value={k.value} delta={k.delta} deltaTone={k.deltaTone} icon={k.icon} accent={k.accent} />
          ))}
        </EntgraKpiGrid>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, margin: '24px 0' }}>
          <EntgraCard
            title="Machine status"
            actions={
              <span style={{ fontSize: 13, color: '#1D4ED8', cursor: 'pointer', fontWeight: 500 }} onClick={() => navigate('/machines')}>
                View all →
              </span>
            }
          >
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {(['Running', 'Idle', 'Stopped', 'Maintenance', 'Offline'] as const).map((status) => (
                <div key={status} style={{ flex: 1, minWidth: 110, background: '#F6F7F8', borderRadius: 10, padding: 14, textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
                    <span style={{ width: 9, height: 9, borderRadius: '50%', background: STATUS_DOT[status] }} />
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: '#1F2430' }}>{statusCounts[status] ?? 0}</div>
                  <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{status}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18 }}>
              <EntgraProgressBar label="Overall equipment effectiveness" value={78} tone="accent" />
            </div>
          </EntgraCard>

          <EntgraCard
            title="Recent critical alerts"
            actions={
              <span style={{ fontSize: 13, color: '#1D4ED8', cursor: 'pointer', fontWeight: 500 }} onClick={() => navigate('/machines')}>
                See all →
              </span>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {criticalAlerts.map((a) => (
                <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: '1px solid #F6F7F8' }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#B91C1C', flexShrink: 0 }} />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1F2430' }}>{a.device}</div>
                    <div style={{ fontSize: 12, color: '#6B7280', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.event}</div>
                  </div>
                  <div style={{ fontSize: 11, color: '#9AA1AD', flexShrink: 0 }}>{a.time.slice(11)}</div>
                </div>
              ))}
            </div>
          </EntgraCard>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {quickLinks.map((q) => {
            const Icon = q.icon;
            return (
              <div
                key={q.label}
                onClick={q.onClick}
                style={{
                  background: '#fff',
                  border: '1px solid #ECEEF1',
                  borderRadius: 14,
                  padding: 18,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#F6F7F8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={16} color="#4B5563" />
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1F2430' }}>{q.label}</div>
                <div style={{ fontSize: 12, color: '#6B7280' }}>{q.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
