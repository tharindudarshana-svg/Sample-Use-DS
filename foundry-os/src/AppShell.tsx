import type { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  EntgraSidebar,
  EntgraGlobalHeader,
  EntgraPageHeader,
} from '@entgra-ui/mantine';
import {
  IconHome2,
  IconActivity,
  IconClipboardList,
  IconBox,
  IconDeviceDesktop,
  IconUsers,
  IconSettings,
  IconReportAnalytics,
} from '@tabler/icons-react';

const ROUTE_TO_ID: Record<string, string> = {
  '/': 'dashboard',
  '/machines': 'machines',
  '/production-plans': 'productionPlans',
};

interface AppShellProps {
  breadcrumbSection: string;
  breadcrumbPage?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}

export function AppShell({ breadcrumbSection, breadcrumbPage, title, description, actions, children }: AppShellProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const activeId = ROUTE_TO_ID[location.pathname] ?? 'dashboard';

  const go = (path: string) => () => navigate(path);

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%', overflow: 'hidden' }}>
      <EntgraSidebar
        brandName="Foundry OS"
        brandTagline="Digital Factory"
        activeId={activeId}
        items={[
          { id: 'dashboard', label: 'Dashboard', icon: IconHome2, onClick: go('/') },
          { id: 'machines', label: 'Machines Live', icon: IconActivity, onClick: go('/machines') },
          {
            id: 'operationsGroup',
            label: 'Operations',
            icon: IconClipboardList,
            children: [
              { id: 'workorders', label: 'Operator Workorders' },
              { id: 'alerts', label: 'Alerts' },
            ],
          },
          {
            id: 'factoryAssetsGroup',
            label: 'Factory Assets',
            icon: IconBox,
            children: [{ id: 'productionPlans', label: 'Production Plans', onClick: go('/production-plans') }],
          },
          {
            id: 'devicesGroup',
            label: 'Devices',
            icon: IconDeviceDesktop,
            children: [
              { id: 'deviceGroups', label: 'Device Groups' },
              { id: 'deviceTypes', label: 'Device Types' },
            ],
          },
          {
            id: 'insightsGroup',
            label: 'Insights',
            icon: IconReportAnalytics,
            children: [
              { id: 'reports', label: 'Reports' },
              { id: 'configurations', label: 'Configurations' },
            ],
          },
        ]}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100%' }}>
        <EntgraGlobalHeader
          brandName="Foundry OS"
          breadcrumbItems={[
            { label: breadcrumbSection },
            ...(breadcrumbPage ? [{ label: breadcrumbPage }] : []),
          ]}
          user={{ name: 'Admin User', email: 'admin@foundryos.com', initials: 'A' }}
          showSearch
          searchPlaceholder="Navigate me to..."
          showCreate
          createLabel="Create"
          showNotifications
          hasUnreadNotifications
          showSettings={false}
          showLanguage
          menuItems={[
            { id: 'account', label: 'Account settings', icon: IconSettings },
            { id: 'logout', label: 'Log out', tone: 'danger', dividerBefore: true, icon: IconUsers },
          ]}
        />

        <div style={{ flex: 1, overflowY: 'auto', padding: '28px 32px 60px' }}>
          <EntgraPageHeader title={title} description={description} actions={actions} />
          {children}
        </div>
      </div>
    </div>
  );
}

export default AppShell;
