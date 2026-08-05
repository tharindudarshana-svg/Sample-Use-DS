// Barrel export for @entgra-ui/mantine.
// One named export per component/hook, grouped by section. Hand-maintained —
// see CONVENTIONS.md "Registering the component" for how to add a new line.

export { EntgraThemeProvider } from './theme/EntgraThemeProvider';
export * from './theme/tokens';

// Actions
export { EntgraButton, EntgraIconButton } from './components/EntgraButton';
export { EntgraSplitButton, EntgraButtonGroup, EntgraFab } from './components/EntgraButtonPatterns';

// Data entry
export { EntgraFormField } from './components/EntgraFormField';
export { EntgraCheckbox, EntgraRadioGroup, EntgraSwitch } from './components/EntgraSelectionControls';
export {
  EntgraCurrencyInput,
  EntgraNumberStepper,
  EntgraLookupInput,
  EntgraTagInput,
  EntgraRatingInput,
  EntgraSliderInput,
  EntgraFileUpload,
} from './components/EntgraAdvancedInputs';
export { EntgraFormLayout, EntgraFormSection } from './components/EntgraFormLayout';

// Status & identity
export { EntgraBadge } from './components/EntgraBadge';
export { EntgraAvatar, EntgraAvatarGroup } from './components/EntgraAvatar';
export { EntgraPriorityFlag, EntgraRibbon } from './components/EntgraPriorityAndRibbons';

// Feedback
export { EntgraProgressBar, EntgraProgressRing, EntgraSpinner } from './components/EntgraProgress';
export { EntgraAlert } from './components/EntgraAlert';
export { EntgraToast, EntgraToastProvider, useEntgraToast } from './components/EntgraToast';
export { EntgraEmptyState } from './components/EntgraEmptyState';
export {
  EntgraSkeletonLine,
  EntgraSkeletonBlock,
  EntgraSkeletonCircle,
  EntgraSkeletonRow,
  EntgraSkeletonCard,
} from './components/EntgraSkeleton';
export { EntgraConfirmDialog } from './components/EntgraConfirmDialog';
export { EntgraDrawer } from './components/EntgraDrawer';
export { EntgraPopover } from './components/EntgraPopover';
export { EntgraErrorPage } from './components/EntgraErrorPage';

// Navigation
export { EntgraTabs, EntgraSegmentedControl } from './components/EntgraTabs';
export { EntgraGlobalHeader, EntgraPageHeader } from './components/EntgraAppHeader';
export { EntgraBreadCrumb, EntgraActionBreadCrumb } from './components/EntgraBreadCrumb';
export { EntgraSidebar } from './components/EntgraSidebar';
export { EntgraLogin } from './components/EntgraLogin';
export { EntgraOtpVerification } from './components/EntgraOtpVerification';
export { EntgraModuleSwitcher } from './components/EntgraModuleSwitcher';
export { EntgraMegaMenu } from './components/EntgraMegaMenu';
export { EntgraTreeMenu } from './components/EntgraTreeMenu';
export { EntgraVerticalTabs } from './components/EntgraVerticalTabs';
export { EntgraStepper } from './components/EntgraStepper';
export { EntgraPagination, EntgraSimplePagination, EntgraLoadMore } from './components/EntgraPagination';
export { EntgraContextMenu } from './components/EntgraContextMenu';
export { EntgraCommandPalette } from './components/EntgraCommandPalette';
export { EntgraLink } from './components/EntgraLink';

// Filtering & search
export { EntgraChip, EntgraTag } from './components/EntgraChip';
export { EntgraFilterField } from './components/EntgraFilterField';
export { EntgraFilterSummaryBar } from './components/EntgraFilterSummaryBar';
export { EntgraAdvancedFilterBuilder } from './components/EntgraAdvancedFilterBuilder';
export { EntgraTableFilterBar } from './components/EntgraTableFilterBar';
export { EntgraAdvanceSearch } from './components/EntgraAdvanceSearch';
export { EntgraOrganizeBar } from './components/EntgraOrganizeBar';
export { EntgraFacetedSidebar } from './components/EntgraFacetedSidebar';

// Overlays
export { EntgraDropdownMenu } from './components/EntgraDropdownMenu';
export { EntgraTooltip } from './components/EntgraTooltip';
export { EntgraModal } from './components/EntgraModal';
export { EntgraLifeCycleManagement } from './components/EntgraLifeCycleManagement';

// Containers
export { EntgraCard } from './components/EntgraCard';
export { EntgraKpiTile, EntgraKpiGrid } from './components/EntgraKpiTile';

// Data display
export { EntgraAppTable } from './components/EntgraAppTable';
export { EntgraChartCard } from './components/EntgraChartCard';
export { EntgraGeoMap } from './components/EntgraGeoMap';
export { EntgraEditableGrid } from './components/EntgraEditableGrid';
export { EntgraTreeGrid } from './components/EntgraTreeGrid';
export { EntgraList } from './components/EntgraList';
export { EntgraKanbanBoard } from './components/EntgraKanbanBoard';
export { EntgraCalendar } from './components/EntgraCalendar';
export { EntgraTimeline } from './components/EntgraTimeline';
export { EntgraDetailView } from './components/EntgraDetailView';

// Disclosure
export { EntgraAccordion } from './components/EntgraAccordion';

// Layout
export { EntgraMasterDetail } from './components/EntgraMasterDetail';
export { EntgraSplitView } from './components/EntgraSplitView';
export { EntgraStickyActionBar } from './components/EntgraStickyActionBar';
export { EntgraBulkActionBar } from './components/EntgraBulkActionBar';

// Dashboard patterns
export { EntgraDashboardWidget, EntgraDashboardGrid } from './components/EntgraDashboardGrid';
export { EntgraGaugeChart, EntgraFunnelChart } from './components/EntgraGaugeChart';
export { EntgraDatamodeSelector } from './components/EntgraDatamodeSelector';
export { EntgraPeriodComparison } from './components/EntgraPeriodComparison';
export { EntgraLeaderboard } from './components/EntgraLeaderboard';
export { EntgraHeatmap } from './components/EntgraHeatmap';
export { EntgraBulletChart } from './components/EntgraBulletChart';
export { EntgraLiveIndicator, EntgraDataFreshness } from './components/EntgraLiveIndicator';
export { EntgraApprovalTracker } from './components/EntgraApprovalTracker';
export { EntgraCommentThread } from './components/EntgraCommentThread';
export { EntgraNotificationInbox } from './components/EntgraNotificationInbox';
export { EntgraImportExportDialog } from './components/EntgraImportExportDialog';
export { EntgraCompanySelector, EntgraCurrencySelector } from './components/EntgraOrgSelectors';
export { EntgraRoleMatrix } from './components/EntgraRoleMatrix';
export { EntgraSettingsPanel } from './components/EntgraSettingsPanel';
export { EntgraOnboardingTour } from './components/EntgraOnboardingTour';

// Utility
export {
  EntgraThemeLocaleSwitcher,
  EntgraSessionTimeoutModal,
  EntgraKeyboardShortcutsSheet,
  EntgraHelpWidget,
} from './components/EntgraUtilitySystem';
export { useEntgraKeyboardShortcuts, EntgraSoundToggle, EntgraShortcutReference } from './components/EntgraKeyboardAndSound';
