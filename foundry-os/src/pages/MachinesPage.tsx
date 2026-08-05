import { useMemo, useState } from 'react';
import {
  EntgraFilterField,
  EntgraBadge,
  EntgraDrawer,
  EntgraButton,
  EntgraEmptyState,
} from '@entgra-ui/mantine';
import { IconBoxOff } from '@tabler/icons-react';
import { AppShell } from '../AppShell';
import { machines, statusTone, type Machine, type MachineStatus } from '../data';

const STATUS_FILTERS: (MachineStatus | 'All')[] = ['All', 'Running', 'Idle', 'Stopped', 'Maintenance', 'Offline'];

export default function MachinesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<MachineStatus | 'All'>('All');
  const [selected, setSelected] = useState<Machine | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return machines.filter(
      (m) =>
        (statusFilter === 'All' || m.status === statusFilter) &&
        (!q || m.id.includes(q) || m.sap.includes(q) || m.mould.toLowerCase().includes(q)),
    );
  }, [search, statusFilter]);

  return (
    <AppShell breadcrumbSection="Machines Live" title="Machines Live" description="Real-time status across every injection molding machine on the floor.">
      <div style={{ display: 'flex', gap: 10, margin: '18px 0', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ width: 280 }}>
          <EntgraFilterField type="search" bare placeholder="Search machine, SAP code, mould..." value={search} onChange={setSearch} />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {STATUS_FILTERS.map((f) => {
            const active = statusFilter === f;
            return (
              <div
                key={f}
                onClick={() => setStatusFilter(f)}
                style={{
                  padding: '9px 14px',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: 'pointer',
                  background: active ? '#1F2430' : '#fff',
                  color: active ? '#fff' : '#6B7280',
                  border: `1px solid ${active ? 'transparent' : '#ECEEF1'}`,
                }}
              >
                {f}
              </div>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EntgraEmptyState
          icon={IconBoxOff}
          title="No machines match this filter"
          description="Try clearing the search or choosing a different status."
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {filtered.map((m) => (
            <div
              key={m.id}
              onClick={() => setSelected(m)}
              style={{ background: '#fff', border: '1px solid #ECEEF1', borderRadius: 12, padding: 16, cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#1F2430' }}>{m.id}</div>
                <EntgraBadge tone={statusTone[m.status]}>{m.status}</EntgraBadge>
              </div>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 2 }}>
                SAP {m.sap} · {m.mould}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 5, background: '#ECEEF1', color: '#4B5563' }}>{m.shift}</span>
                <span style={{ fontSize: 11, color: '#9AA1AD' }}>{m.plant}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, paddingTop: 10, borderTop: '1px solid #F6F7F8' }}>
                <div>
                  <div style={{ fontSize: 10.5, color: '#9AA1AD', textTransform: 'uppercase', letterSpacing: '.04em' }}>Speed</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1F2430' }}>
                    {m.speed}/{m.rated}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5, color: '#9AA1AD', textTransform: 'uppercase', letterSpacing: '.04em' }}>Cavity</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1F2430' }}>{m.cavity}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <EntgraDrawer
        opened={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.id ?? ''}
        footer={
          <div style={{ display: 'flex', gap: 10, width: '100%' }}>
            <EntgraButton variant="secondary" fullWidth onClick={() => setSelected(null)}>
              View history
            </EntgraButton>
            <EntgraButton variant="primary" fullWidth onClick={() => setSelected(null)}>
              Assign workorder
            </EntgraButton>
          </div>
        }
      >
        {selected && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <EntgraBadge tone={statusTone[selected.status]}>{selected.status}</EntgraBadge>
              <span style={{ fontSize: 12, color: '#9AA1AD' }}>SAP {selected.sap}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 22 }}>
              <div style={{ background: '#F6F7F8', borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 11, color: '#9AA1AD', textTransform: 'uppercase', marginBottom: 4 }}>Mould code</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1F2430' }}>{selected.mould}</div>
              </div>
              <div style={{ background: '#F6F7F8', borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 11, color: '#9AA1AD', textTransform: 'uppercase', marginBottom: 4 }}>Shift</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1F2430' }}>{selected.shift}</div>
              </div>
              <div style={{ background: '#F6F7F8', borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 11, color: '#9AA1AD', textTransform: 'uppercase', marginBottom: 4 }}>Speed</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1F2430' }}>
                  {selected.speed} / {selected.rated}
                </div>
              </div>
              <div style={{ background: '#F6F7F8', borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 11, color: '#9AA1AD', textTransform: 'uppercase', marginBottom: 4 }}>Cavity count</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1F2430' }}>{selected.cavity}</div>
              </div>
            </div>
            <div style={{ marginBottom: 6, fontSize: 13, fontWeight: 600, color: '#1F2430' }}>Cycle efficiency</div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ height: 8, borderRadius: 99, background: '#ECEEF1', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${Math.round((selected.speed / (selected.rated || 1)) * 100)}%`,
                    height: '100%',
                    background: '#1D4ED8',
                    borderRadius: 99,
                  }}
                />
              </div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1F2430', marginBottom: 10 }}>Recent activity</div>
            {[
              { text: 'Cycle completed successfully', time: '2 min ago' },
              { text: 'Shift handover recorded', time: '1 hr ago' },
              { text: 'Mould change confirmed', time: '3 hr ago' },
              { text: 'Preventive maintenance closed', time: 'Yesterday' },
            ].map((ac) => (
              <div key={ac.text} style={{ display: 'flex', gap: 10, padding: '9px 0', borderBottom: '1px solid #F6F7F8' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#C4C9D1', marginTop: 6, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 12.5, color: '#374151' }}>{ac.text}</div>
                  <div style={{ fontSize: 11, color: '#9AA1AD' }}>{ac.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </EntgraDrawer>
    </AppShell>
  );
}
