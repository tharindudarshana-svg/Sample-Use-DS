import { useMemo, useState } from 'react';
import {
  EntgraFilterField,
  EntgraAppTable,
  EntgraPagination,
  EntgraButton,
  EntgraModal,
  EntgraFormField,
  useEntgraToast,
} from '@entgra-ui/mantine';
import { IconPlus, IconArrowUp, IconArrowDown, IconPencil, IconTrash } from '@tabler/icons-react';
import { AppShell } from '../AppShell';
import { productionPlans as basePlans, type ProductionPlan } from '../data';

type SortKey = keyof ProductionPlan;

const PER_PAGE = 6;

export default function ProductionPlansPage() {
  const { addToast } = useEntgraToast();
  const [extraPlans, setExtraPlans] = useState<ProductionPlan[]>([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'scheduled', dir: 'desc' });
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ machine: '', mould: '', scheduled: '', shift: 'DAY' });

  const allPlans = [...basePlans, ...extraPlans];

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const rows = allPlans.filter((p) => !q || p.machine.includes(q) || p.sap.includes(q) || p.mould.toLowerCase().includes(q));
    return rows.slice().sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return sort.dir === 'asc' ? cmp : -cmp;
    });
  }, [allPlans, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const toggleSort = (key: SortKey) => {
    setSort((prev) => (prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }));
  };

  const sortHeader = (key: SortKey, label: string) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }} onClick={() => toggleSort(key)}>
      {label}
      {sort.key === key && (sort.dir === 'asc' ? <IconArrowUp size={11} /> : <IconArrowDown size={11} />)}
    </span>
  );

  const submitPlan = () => {
    if (!form.machine.trim()) return;
    setExtraPlans((prev) => [
      ...prev,
      {
        machine: form.machine.trim(),
        sap: '000000',
        mould: form.mould.trim() || '—',
        shift: form.shift as 'DAY' | 'NIGHT',
        scheduled: form.scheduled || new Date().toISOString().slice(0, 10),
        updated: new Date().toISOString().slice(0, 16).replace('T', ' '),
        hours: 12,
        speed: 0,
        cavity: 0,
      },
    ]);
    setModalOpen(false);
    setForm({ machine: '', mould: '', scheduled: '', shift: 'DAY' });
    addToast('success', 'Production plan scheduled');
  };

  return (
    <AppShell
      breadcrumbSection="Factory Assets"
      breadcrumbPage="Production Plans"
      title="Production Plans"
      description="Scheduled runs by machine, mould and shift."
      actions={
        <EntgraButton variant="primary" icon={IconPlus} onClick={() => setModalOpen(true)}>
          Add Production Plan
        </EntgraButton>
      }
    >
      <div style={{ background: '#fff', border: '1px solid #ECEEF1', borderRadius: 12, overflow: 'hidden', marginTop: 4 }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid #ECEEF1' }}>
          <div style={{ maxWidth: 360 }}>
            <EntgraFilterField
              type="search"
              bare
              placeholder="Search production plan..."
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
            />
          </div>
        </div>

        <EntgraAppTable<ProductionPlan>
          columns={[
            { key: 'machine', header: 'Machine', render: (p) => <strong>{p.machine}</strong> },
            { key: 'sap', header: sortHeader('sap', 'SAP Code'), mono: true },
            { key: 'mould', header: sortHeader('mould', 'Mould Code'), mono: true },
            { key: 'shift', header: sortHeader('shift', 'Shift') },
            { key: 'scheduled', header: sortHeader('scheduled', 'Scheduled Date') },
            { key: 'updated', header: sortHeader('updated', 'Updated') },
            { key: 'hours', header: sortHeader('hours', 'Planned Hrs'), align: 'right' },
            { key: 'speed', header: sortHeader('speed', 'Rated Speed'), align: 'right' },
            { key: 'cavity', header: sortHeader('cavity', 'Cavity'), align: 'right' },
            {
              key: 'actions',
              header: '',
              align: 'right',
              render: (p) => (
                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <IconPencil
                    size={15}
                    color="#1D4ED8"
                    style={{ cursor: 'pointer' }}
                    onClick={() => addToast('info', `Editing plan for ${p.machine}`)}
                  />
                  <IconTrash
                    size={15}
                    color="#B91C1C"
                    style={{ cursor: 'pointer' }}
                    onClick={() => addToast('success', `Deleted plan for ${p.machine}`)}
                  />
                </div>
              ),
            },
          ]}
          rows={paged}
          rowKey={(p) => `${p.machine}-${p.sap}-${p.scheduled}`}
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderTop: '1px solid #ECEEF1' }}>
          <div style={{ fontSize: 12.5, color: '#6B7280' }}>
            Showing {Math.min((currentPage - 1) * PER_PAGE + 1, filtered.length)}–{Math.min(currentPage * PER_PAGE, filtered.length)} of {filtered.length} plans
          </div>
          <EntgraPagination totalPages={totalPages} page={currentPage} onPageChange={setPage} hidePageSize />
        </div>
      </div>

      <EntgraModal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Production Plan"
        subtitle="Schedule a machine run for an upcoming shift."
        primaryAction={{ label: 'Schedule', onClick: submitPlan }}
        secondaryAction={{ label: 'Cancel', onClick: () => setModalOpen(false), variant: 'secondary' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <EntgraFormField label="Machine" placeholder="inm..." value={form.machine} onChange={(v) => setForm((f) => ({ ...f, machine: v }))} />
          <EntgraFormField label="Mould code" placeholder="MLD-..." value={form.mould} onChange={(v) => setForm((f) => ({ ...f, mould: v }))} />
          <EntgraFormField
            type="text"
            label="Scheduled date"
            placeholder="YYYY-MM-DD"
            value={form.scheduled}
            onChange={(v) => setForm((f) => ({ ...f, scheduled: v }))}
          />
          <EntgraFormField
            type="select"
            label="Shift"
            value={form.shift}
            onChange={(v) => setForm((f) => ({ ...f, shift: v }))}
            options={[
              { value: 'DAY', label: 'DAY' },
              { value: 'NIGHT', label: 'NIGHT' },
            ]}
          />
        </div>
      </EntgraModal>
    </AppShell>
  );
}
