// Hand-maintained ambient declaration file for @entgra-ui/mantine.
// package.json#types points at the copy of this file in dist/ (see
// scripts/postbuild-types.mjs). Every published component has a block here —
// see CONVENTIONS.md "Adding a new component" for the pattern.

import type * as React from 'react';

export type { EntgraThemeProviderProps } from './theme/types';
declare const EntgraThemeProvider: React.FC<import('./theme/types').EntgraThemeProviderProps>;

// Design tokens (accentPresets, ashNeutrals, defaultAccent, etc.) — `theme/tokens.ts`
// has real runtime exports, not type-only ones, so postbuild-types.mjs leaves its
// compiled dist/theme/tokens.js alone; it also always copies the original .ts
// alongside it (see that script) purely so this re-export can resolve types here.
export * from './theme/tokens';

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

export type EntgraButtonVariant = import('./components/EntgraButton/types').EntgraButtonVariant;
export type EntgraButtonSize = import('./components/EntgraButton/types').EntgraButtonSize;
export type EntgraButtonProps = import('./components/EntgraButton/types').EntgraButtonProps;
export type EntgraIconButtonProps = import('./components/EntgraButton/types').EntgraIconButtonProps;
declare const EntgraButton: React.FC<EntgraButtonProps>;
declare const EntgraIconButton: React.FC<EntgraIconButtonProps>;

export type EntgraSplitButtonProps = import('./components/EntgraButtonPatterns/types').EntgraSplitButtonProps;
export type EntgraSplitButtonAction = import('./components/EntgraButtonPatterns/types').EntgraSplitButtonAction;
export type EntgraButtonGroupProps = import('./components/EntgraButtonPatterns/types').EntgraButtonGroupProps;
export type EntgraButtonGroupOption = import('./components/EntgraButtonPatterns/types').EntgraButtonGroupOption;
export type EntgraFabProps = import('./components/EntgraButtonPatterns/types').EntgraFabProps;
export type EntgraFabPosition = import('./components/EntgraButtonPatterns/types').EntgraFabPosition;
declare const EntgraSplitButton: React.FC<EntgraSplitButtonProps>;
declare const EntgraButtonGroup: React.FC<EntgraButtonGroupProps>;
declare const EntgraFab: React.FC<EntgraFabProps>;

// ---------------------------------------------------------------------------
// Data entry
// ---------------------------------------------------------------------------

export type EntgraFormFieldType = import('./components/EntgraFormField/types').EntgraFormFieldType;
export type EntgraFormFieldProps = import('./components/EntgraFormField/types').EntgraFormFieldProps;
declare const EntgraFormField: React.FC<EntgraFormFieldProps>;

export type EntgraCheckboxProps = import('./components/EntgraSelectionControls/types').EntgraCheckboxProps;
export type EntgraRadioOption = import('./components/EntgraSelectionControls/types').EntgraRadioOption;
export type EntgraRadioGroupProps = import('./components/EntgraSelectionControls/types').EntgraRadioGroupProps;
export type EntgraSwitchProps = import('./components/EntgraSelectionControls/types').EntgraSwitchProps;
declare const EntgraCheckbox: React.FC<EntgraCheckboxProps>;
declare const EntgraRadioGroup: React.FC<EntgraRadioGroupProps>;
declare const EntgraSwitch: React.FC<EntgraSwitchProps>;

export type EntgraCurrencyInputProps = import('./components/EntgraAdvancedInputs/types').EntgraCurrencyInputProps;
export type EntgraNumberStepperProps = import('./components/EntgraAdvancedInputs/types').EntgraNumberStepperProps;
export type EntgraLookupInputProps = import('./components/EntgraAdvancedInputs/types').EntgraLookupInputProps;
export type EntgraLookupOption = import('./components/EntgraAdvancedInputs/types').EntgraLookupOption;
export type EntgraTagInputProps = import('./components/EntgraAdvancedInputs/types').EntgraTagInputProps;
export type EntgraRatingInputProps = import('./components/EntgraAdvancedInputs/types').EntgraRatingInputProps;
export type EntgraSliderInputProps = import('./components/EntgraAdvancedInputs/types').EntgraSliderInputProps;
export type EntgraFileUploadProps = import('./components/EntgraAdvancedInputs/types').EntgraFileUploadProps;
declare const EntgraCurrencyInput: React.FC<EntgraCurrencyInputProps>;
declare const EntgraNumberStepper: React.FC<EntgraNumberStepperProps>;
declare const EntgraLookupInput: React.FC<EntgraLookupInputProps>;
declare const EntgraTagInput: React.FC<EntgraTagInputProps>;
declare const EntgraRatingInput: React.FC<EntgraRatingInputProps>;
declare const EntgraSliderInput: React.FC<EntgraSliderInputProps>;
declare const EntgraFileUpload: React.FC<EntgraFileUploadProps>;

export type EntgraFormSectionProps = import('./components/EntgraFormLayout/types').EntgraFormSectionProps;
export type EntgraFormLayoutProps = import('./components/EntgraFormLayout/types').EntgraFormLayoutProps;
export type EntgraFormLayoutAction = import('./components/EntgraFormLayout/types').EntgraFormLayoutAction;
declare const EntgraFormSection: React.FC<EntgraFormSectionProps>;
declare const EntgraFormLayout: React.FC<EntgraFormLayoutProps>;

// ---------------------------------------------------------------------------
// Status & identity
// ---------------------------------------------------------------------------

export type EntgraBadgeVariant = import('./components/EntgraBadge/types').EntgraBadgeVariant;
export type EntgraBadgeTone = import('./components/EntgraBadge/types').EntgraBadgeTone;
export type EntgraBadgeProps = import('./components/EntgraBadge/types').EntgraBadgeProps;
declare const EntgraBadge: React.FC<EntgraBadgeProps>;

export type EntgraAvatarSize = import('./components/EntgraAvatar/types').EntgraAvatarSize;
export type EntgraPresence = import('./components/EntgraAvatar/types').EntgraPresence;
export type EntgraAvatarProps = import('./components/EntgraAvatar/types').EntgraAvatarProps;
export type EntgraAvatarGroupItem = import('./components/EntgraAvatar/types').EntgraAvatarGroupItem;
export type EntgraAvatarGroupProps = import('./components/EntgraAvatar/types').EntgraAvatarGroupProps;
declare const EntgraAvatar: React.FC<EntgraAvatarProps>;
declare const EntgraAvatarGroup: React.FC<EntgraAvatarGroupProps>;

export type EntgraPriorityFlagProps = import('./components/EntgraPriorityAndRibbons/types').EntgraPriorityFlagProps;
declare const EntgraPriorityFlag: React.FC<EntgraPriorityFlagProps>;
export type EntgraRibbonProps = import('./components/EntgraPriorityAndRibbons/types').EntgraRibbonProps;
declare const EntgraRibbon: React.FC<EntgraRibbonProps>;

// ---------------------------------------------------------------------------
// Feedback
// ---------------------------------------------------------------------------

export type EntgraProgressTone = import('./components/EntgraProgress/types').EntgraProgressTone;
export type EntgraProgressBarProps = import('./components/EntgraProgress/types').EntgraProgressBarProps;
export type EntgraProgressRingProps = import('./components/EntgraProgress/types').EntgraProgressRingProps;
export type EntgraSpinnerProps = import('./components/EntgraProgress/types').EntgraSpinnerProps;
declare const EntgraProgressBar: React.FC<EntgraProgressBarProps>;
declare const EntgraProgressRing: React.FC<EntgraProgressRingProps>;
declare const EntgraSpinner: React.FC<EntgraSpinnerProps>;

export type EntgraAlertProps = import('./components/EntgraAlert/types').EntgraAlertProps;
export type EntgraAlertTone = import('./components/EntgraAlert/types').EntgraAlertTone;
declare const EntgraAlert: React.FC<EntgraAlertProps>;

export type EntgraToastProps = import('./components/EntgraToast/types').EntgraToastProps;
export type EntgraToastProviderProps = import('./components/EntgraToast/types').EntgraToastProviderProps;
export type EntgraToastContextValue = import('./components/EntgraToast/types').EntgraToastContextValue;
export type EntgraToastTone = import('./components/EntgraToast/types').EntgraToastTone;
export type EntgraToastRecord = import('./components/EntgraToast/types').EntgraToastRecord;
declare const EntgraToast: React.FC<EntgraToastProps>;
declare const EntgraToastProvider: React.FC<EntgraToastProviderProps>;
declare function useEntgraToast(): EntgraToastContextValue;

export type EntgraEmptyStateProps = import('./components/EntgraEmptyState/types').EntgraEmptyStateProps;
export type EntgraEmptyStateTone = import('./components/EntgraEmptyState/types').EntgraEmptyStateTone;
declare const EntgraEmptyState: React.FC<EntgraEmptyStateProps>;

export type EntgraSkeletonLineProps = import('./components/EntgraSkeleton/types').EntgraSkeletonLineProps;
export type EntgraSkeletonBlockProps = import('./components/EntgraSkeleton/types').EntgraSkeletonBlockProps;
export type EntgraSkeletonCircleProps = import('./components/EntgraSkeleton/types').EntgraSkeletonCircleProps;
export type EntgraSkeletonRowProps = import('./components/EntgraSkeleton/types').EntgraSkeletonRowProps;
export type EntgraSkeletonCardProps = import('./components/EntgraSkeleton/types').EntgraSkeletonCardProps;
declare const EntgraSkeletonLine: React.FC<EntgraSkeletonLineProps>;
declare const EntgraSkeletonBlock: React.FC<EntgraSkeletonBlockProps>;
declare const EntgraSkeletonCircle: React.FC<EntgraSkeletonCircleProps>;
declare const EntgraSkeletonRow: React.FC<EntgraSkeletonRowProps>;
declare const EntgraSkeletonCard: React.FC<EntgraSkeletonCardProps>;

export type EntgraConfirmDialogProps = import('./components/EntgraConfirmDialog/types').EntgraConfirmDialogProps;
export type EntgraConfirmDialogTone = import('./components/EntgraConfirmDialog/types').EntgraConfirmDialogTone;
declare const EntgraConfirmDialog: React.FC<EntgraConfirmDialogProps>;

export type EntgraDrawerProps = import('./components/EntgraDrawer/types').EntgraDrawerProps;
export type EntgraDrawerPosition = import('./components/EntgraDrawer/types').EntgraDrawerPosition;
export type EntgraDrawerSize = import('./components/EntgraDrawer/types').EntgraDrawerSize;
declare const EntgraDrawer: React.FC<EntgraDrawerProps>;

export type EntgraPopoverProps = import('./components/EntgraPopover/types').EntgraPopoverProps;
export type EntgraPopoverPosition = import('./components/EntgraPopover/types').EntgraPopoverPosition;
declare const EntgraPopover: React.FC<EntgraPopoverProps>;

export type EntgraErrorPageProps = import('./components/EntgraErrorPage/types').EntgraErrorPageProps;
export type EntgraErrorPageTone = import('./components/EntgraErrorPage/types').EntgraErrorPageTone;
declare const EntgraErrorPage: React.FC<EntgraErrorPageProps>;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export type EntgraTabsProps = import('./components/EntgraTabs/types').EntgraTabsProps;
export type EntgraTabItem = import('./components/EntgraTabs/types').EntgraTabItem;
export type EntgraSegmentedControlProps = import('./components/EntgraTabs/types').EntgraSegmentedControlProps;
export type EntgraSegmentedControlItem = import('./components/EntgraTabs/types').EntgraSegmentedControlItem;
declare const EntgraTabs: React.FC<EntgraTabsProps>;
declare const EntgraSegmentedControl: React.FC<EntgraSegmentedControlProps>;

export type EntgraGlobalHeaderProps = import('./components/EntgraAppHeader/types').EntgraGlobalHeaderProps;
export type EntgraPageHeaderProps = import('./components/EntgraAppHeader/types').EntgraPageHeaderProps;
export type EntgraHeaderUser = import('./components/EntgraAppHeader/types').EntgraHeaderUser;
export type EntgraHeaderMenuItem = import('./components/EntgraAppHeader/types').EntgraHeaderMenuItem;
declare const EntgraGlobalHeader: React.FC<EntgraGlobalHeaderProps>;
declare const EntgraPageHeader: React.FC<EntgraPageHeaderProps>;

export type EntgraBreadCrumbProps = import('./components/EntgraBreadCrumb/types').EntgraBreadCrumbProps;
export type EntgraActionBreadCrumbProps = import('./components/EntgraBreadCrumb/types').EntgraActionBreadCrumbProps;
export type EntgraBreadcrumbItem = import('./components/EntgraBreadCrumb/types').EntgraBreadcrumbItem;
declare const EntgraBreadCrumb: React.FC<EntgraBreadCrumbProps>;
declare const EntgraActionBreadCrumb: React.FC<EntgraActionBreadCrumbProps>;

export type EntgraSidebarProps = import('./components/EntgraSidebar/types').EntgraSidebarProps;
export type EntgraSidebarItem = import('./components/EntgraSidebar/types').EntgraSidebarItem;
export type EntgraSidebarChildItem = import('./components/EntgraSidebar/types').EntgraSidebarChildItem;
declare const EntgraSidebar: React.FC<EntgraSidebarProps>;

export type EntgraLoginProps = import('./components/EntgraLogin/types').EntgraLoginProps;
export type EntgraLoginSubmitValues = import('./components/EntgraLogin/types').EntgraLoginSubmitValues;
declare const EntgraLogin: React.FC<EntgraLoginProps>;

export type EntgraOtpVerificationProps = import('./components/EntgraOtpVerification/types').EntgraOtpVerificationProps;
declare const EntgraOtpVerification: React.FC<EntgraOtpVerificationProps>;

export type EntgraModuleSwitcherProps = import('./components/EntgraModuleSwitcher/types').EntgraModuleSwitcherProps;
export type EntgraModuleSwitcherModule = import('./components/EntgraModuleSwitcher/types').EntgraModuleSwitcherModule;
declare const EntgraModuleSwitcher: React.FC<EntgraModuleSwitcherProps>;

export type EntgraMegaMenuProps = import('./components/EntgraMegaMenu/types').EntgraMegaMenuProps;
export type EntgraMegaMenuColumn = import('./components/EntgraMegaMenu/types').EntgraMegaMenuColumn;
export type EntgraMegaMenuLink = import('./components/EntgraMegaMenu/types').EntgraMegaMenuLink;
export type EntgraMegaMenuHelpPanel = import('./components/EntgraMegaMenu/types').EntgraMegaMenuHelpPanel;
declare const EntgraMegaMenu: React.FC<EntgraMegaMenuProps>;

export type EntgraTreeMenuProps = import('./components/EntgraTreeMenu/types').EntgraTreeMenuProps;
export type EntgraTreeNode = import('./components/EntgraTreeMenu/types').EntgraTreeNode;
declare const EntgraTreeMenu: React.FC<EntgraTreeMenuProps>;

export type EntgraVerticalTabsProps = import('./components/EntgraVerticalTabs/types').EntgraVerticalTabsProps;
export type EntgraVerticalTabsItem = import('./components/EntgraVerticalTabs/types').EntgraVerticalTabsItem;
declare const EntgraVerticalTabs: React.FC<EntgraVerticalTabsProps>;

export type EntgraStepperProps = import('./components/EntgraStepper/types').EntgraStepperProps;
export type EntgraStepperStep = import('./components/EntgraStepper/types').EntgraStepperStep;
declare const EntgraStepper: React.FC<EntgraStepperProps>;

export type EntgraPaginationProps = import('./components/EntgraPagination/types').EntgraPaginationProps;
export type EntgraSimplePaginationProps = import('./components/EntgraPagination/types').EntgraSimplePaginationProps;
export type EntgraLoadMoreProps = import('./components/EntgraPagination/types').EntgraLoadMoreProps;
declare const EntgraPagination: React.FC<EntgraPaginationProps>;
declare const EntgraSimplePagination: React.FC<EntgraSimplePaginationProps>;
declare const EntgraLoadMore: React.FC<EntgraLoadMoreProps>;

export type EntgraContextMenuProps = import('./components/EntgraContextMenu/types').EntgraContextMenuProps;
export type EntgraContextMenuAction = import('./components/EntgraContextMenu/types').EntgraContextMenuAction;
export type EntgraContextMenuEntry = import('./components/EntgraContextMenu/types').EntgraContextMenuEntry;
declare const EntgraContextMenu: React.FC<EntgraContextMenuProps>;

export type EntgraCommandPaletteProps = import('./components/EntgraCommandPalette/types').EntgraCommandPaletteProps;
export type EntgraCommandItem = import('./components/EntgraCommandPalette/types').EntgraCommandItem;
declare const EntgraCommandPalette: React.FC<EntgraCommandPaletteProps>;

export type EntgraLinkProps = import('./components/EntgraLink/types').EntgraLinkProps;
declare const EntgraLink: React.FC<EntgraLinkProps>;

// ---------------------------------------------------------------------------
// Filtering & search
// ---------------------------------------------------------------------------

export type EntgraChipProps = import('./components/EntgraChip/types').EntgraChipProps;
export type EntgraTagProps = import('./components/EntgraChip/types').EntgraTagProps;
declare const EntgraChip: React.FC<EntgraChipProps>;
declare const EntgraTag: React.FC<EntgraTagProps>;

export type EntgraFilterFieldType = import('./components/EntgraFilterField/types').EntgraFilterFieldType;
export type EntgraFilterFieldProps = import('./components/EntgraFilterField/types').EntgraFilterFieldProps;
declare const EntgraFilterField: React.FC<EntgraFilterFieldProps>;

export type EntgraFilterSummaryChip = import('./components/EntgraFilterSummaryBar/types').EntgraFilterSummaryChip;
export type EntgraFilterSummaryBarProps = import('./components/EntgraFilterSummaryBar/types').EntgraFilterSummaryBarProps;
declare const EntgraFilterSummaryBar: React.FC<EntgraFilterSummaryBarProps>;

export type EntgraFilterMatch = import('./components/EntgraAdvancedFilterBuilder/types').EntgraFilterMatch;
export type EntgraFilterCondition = import('./components/EntgraAdvancedFilterBuilder/types').EntgraFilterCondition;
export type EntgraAdvancedFilterBuilderProps = import('./components/EntgraAdvancedFilterBuilder/types').EntgraAdvancedFilterBuilderProps;
declare const EntgraAdvancedFilterBuilder: React.FC<EntgraAdvancedFilterBuilderProps>;

export type EntgraSortOption = import('./components/EntgraTableFilterBar/types').EntgraSortOption;
export type EntgraSavedView = import('./components/EntgraTableFilterBar/types').EntgraSavedView;
export type EntgraSavedChip = import('./components/EntgraTableFilterBar/types').EntgraSavedChip;
export type EntgraTableFilterBarProps = import('./components/EntgraTableFilterBar/types').EntgraTableFilterBarProps;
declare const EntgraTableFilterBar: React.FC<EntgraTableFilterBarProps>;

export type EntgraAdvanceSearchResult = import('./components/EntgraAdvanceSearch/types').EntgraAdvanceSearchResult;
export type EntgraAdvanceSearchRecent = import('./components/EntgraAdvanceSearch/types').EntgraAdvanceSearchRecent;
export type EntgraAdvanceSearchProps = import('./components/EntgraAdvanceSearch/types').EntgraAdvanceSearchProps;
declare const EntgraAdvanceSearch: React.FC<EntgraAdvanceSearchProps>;

export type EntgraOrganizeBarProps = import('./components/EntgraOrganizeBar/types').EntgraOrganizeBarProps;
declare const EntgraOrganizeBar: React.FC<EntgraOrganizeBarProps>;

export type EntgraFacetedSidebarProps = import('./components/EntgraFacetedSidebar/types').EntgraFacetedSidebarProps;
declare const EntgraFacetedSidebar: React.FC<EntgraFacetedSidebarProps>;

// ---------------------------------------------------------------------------
// Overlays
// ---------------------------------------------------------------------------

export type EntgraDropdownMenuProps = import('./components/EntgraDropdownMenu/types').EntgraDropdownMenuProps;
export type EntgraMenuItem = import('./components/EntgraDropdownMenu/types').EntgraMenuItem;
export type EntgraMenuEntry = import('./components/EntgraDropdownMenu/types').EntgraMenuEntry;
export type EntgraDropdownMenuPosition = import('./components/EntgraDropdownMenu/types').EntgraDropdownMenuPosition;
declare const EntgraDropdownMenu: React.FC<EntgraDropdownMenuProps>;

export type EntgraTooltipProps = import('./components/EntgraTooltip/types').EntgraTooltipProps;
export type EntgraTooltipPosition = import('./components/EntgraTooltip/types').EntgraTooltipPosition;
declare const EntgraTooltip: React.FC<EntgraTooltipProps>;

export type EntgraModalProps = import('./components/EntgraModal/types').EntgraModalProps;
export type EntgraModalAction = import('./components/EntgraModal/types').EntgraModalAction;
declare const EntgraModal: React.FC<EntgraModalProps>;

export type EntgraLifeCycleManagementProps = import('./components/EntgraLifeCycleManagement/types').EntgraLifeCycleManagementProps;
export type EntgraLifecycleState = import('./components/EntgraLifeCycleManagement/types').EntgraLifecycleState;
export type EntgraLifecycleHistoryEntry = import('./components/EntgraLifeCycleManagement/types').EntgraLifecycleHistoryEntry;
declare const EntgraLifeCycleManagement: React.FC<EntgraLifeCycleManagementProps>;

// ---------------------------------------------------------------------------
// Containers
// ---------------------------------------------------------------------------

export type EntgraCardProps = import('./components/EntgraCard/types').EntgraCardProps;
declare const EntgraCard: React.FC<EntgraCardProps>;

export type EntgraKpiTileProps = import('./components/EntgraKpiTile/types').EntgraKpiTileProps;
export type EntgraKpiGridProps = import('./components/EntgraKpiTile/types').EntgraKpiGridProps;
export type EntgraKpiDeltaTone = import('./components/EntgraKpiTile/types').EntgraKpiDeltaTone;
export type EntgraKpiAccent = import('./components/EntgraKpiTile/types').EntgraKpiAccent;
export type EntgraKpiBadgeVariant = import('./components/EntgraKpiTile/types').EntgraKpiBadgeVariant;
export type EntgraKpiRatioTone = import('./components/EntgraKpiTile/types').EntgraKpiRatioTone;
declare const EntgraKpiTile: React.FC<EntgraKpiTileProps>;
declare const EntgraKpiGrid: React.FC<EntgraKpiGridProps>;

// ---------------------------------------------------------------------------
// Data display
// ---------------------------------------------------------------------------

export type EntgraAppTableProps<T = any> = import('./components/EntgraAppTable/types').EntgraAppTableProps<T>;
export type EntgraAppTableColumn<T = any> = import('./components/EntgraAppTable/types').EntgraAppTableColumn<T>;
// Generic function component, not React.FC<...> — EntgraAppTable<T> is called with an explicit
// type argument (e.g. <EntgraAppTable<ProductionPlan> ... />) so its declaration must stay generic
// too, matching the real implementation's `function EntgraAppTable<T = any>(...)` in index.tsx.
declare function EntgraAppTable<T = any>(props: EntgraAppTableProps<T>): React.ReactElement | null;

export type EntgraChartCardProps = import('./components/EntgraChartCard/types').EntgraChartCardProps;
export type EntgraChartLineSeries = import('./components/EntgraChartCard/types').EntgraChartLineSeries;
export type EntgraChartCardType = import('./components/EntgraChartCard/types').EntgraChartCardType;
declare const EntgraChartCard: React.FC<EntgraChartCardProps>;

export type EntgraGeoMapProps = import('./components/EntgraGeoMap/types').EntgraGeoMapProps;
export type EntgraGeoMarker = import('./components/EntgraGeoMap/types').EntgraGeoMarker;
export type EntgraGeoLegendItem = import('./components/EntgraGeoMap/types').EntgraGeoLegendItem;
export type EntgraGeoMarkerTone = import('./components/EntgraGeoMap/types').EntgraGeoMarkerTone;
declare const EntgraGeoMap: React.FC<EntgraGeoMapProps>;

export type EntgraEditableGridProps = import('./components/EntgraEditableGrid/types').EntgraEditableGridProps;
declare const EntgraEditableGrid: React.FC<EntgraEditableGridProps>;

export type EntgraTreeGridProps = import('./components/EntgraTreeGrid/types').EntgraTreeGridProps;
declare const EntgraTreeGrid: React.FC<EntgraTreeGridProps>;

export type EntgraListProps = import('./components/EntgraList/types').EntgraListProps;
declare const EntgraList: React.FC<EntgraListProps>;

export type EntgraKanbanBoardProps = import('./components/EntgraKanbanBoard/types').EntgraKanbanBoardProps;
declare const EntgraKanbanBoard: React.FC<EntgraKanbanBoardProps>;

export type EntgraCalendarProps = import('./components/EntgraCalendar/types').EntgraCalendarProps;
declare const EntgraCalendar: React.FC<EntgraCalendarProps>;

export type EntgraTimelineProps = import('./components/EntgraTimeline/types').EntgraTimelineProps;
declare const EntgraTimeline: React.FC<EntgraTimelineProps>;

export type EntgraDetailViewProps = import('./components/EntgraDetailView/types').EntgraDetailViewProps;
declare const EntgraDetailView: React.FC<EntgraDetailViewProps>;

// ---------------------------------------------------------------------------
// Disclosure
// ---------------------------------------------------------------------------

export type EntgraAccordionProps = import('./components/EntgraAccordion/types').EntgraAccordionProps;
export type EntgraAccordionItem = import('./components/EntgraAccordion/types').EntgraAccordionItem;
declare const EntgraAccordion: React.FC<EntgraAccordionProps>;

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

export type EntgraMasterDetailProps = import('./components/EntgraMasterDetail/types').EntgraMasterDetailProps;
declare const EntgraMasterDetail: React.FC<EntgraMasterDetailProps>;

export type EntgraSplitViewProps = import('./components/EntgraSplitView/types').EntgraSplitViewProps;
declare const EntgraSplitView: React.FC<EntgraSplitViewProps>;

export type EntgraStickyActionBarProps = import('./components/EntgraStickyActionBar/types').EntgraStickyActionBarProps;
declare const EntgraStickyActionBar: React.FC<EntgraStickyActionBarProps>;

export type EntgraBulkActionBarProps = import('./components/EntgraBulkActionBar/types').EntgraBulkActionBarProps;
export type EntgraBulkAction = import('./components/EntgraBulkActionBar/types').EntgraBulkAction;
declare const EntgraBulkActionBar: React.FC<EntgraBulkActionBarProps>;

// ---------------------------------------------------------------------------
// Dashboard patterns
// ---------------------------------------------------------------------------

export type EntgraDashboardWidgetProps = import('./components/EntgraDashboardGrid/types').EntgraDashboardWidgetProps;
declare const EntgraDashboardWidget: React.FC<EntgraDashboardWidgetProps>;
export type EntgraDashboardGridProps = import('./components/EntgraDashboardGrid/types').EntgraDashboardGridProps;
declare const EntgraDashboardGrid: React.FC<EntgraDashboardGridProps>;

export type EntgraGaugeChartProps = import('./components/EntgraGaugeChart/types').EntgraGaugeChartProps;
declare const EntgraGaugeChart: React.FC<EntgraGaugeChartProps>;
export type EntgraFunnelChartProps = import('./components/EntgraGaugeChart/types').EntgraFunnelChartProps;
declare const EntgraFunnelChart: React.FC<EntgraFunnelChartProps>;

export type EntgraDatamodeSelectorProps = import('./components/EntgraDatamodeSelector/types').EntgraDatamodeSelectorProps;
declare const EntgraDatamodeSelector: React.FC<EntgraDatamodeSelectorProps>;

export type EntgraPeriodComparisonProps = import('./components/EntgraPeriodComparison/types').EntgraPeriodComparisonProps;
declare const EntgraPeriodComparison: React.FC<EntgraPeriodComparisonProps>;

export type EntgraLeaderboardProps = import('./components/EntgraLeaderboard/types').EntgraLeaderboardProps;
declare const EntgraLeaderboard: React.FC<EntgraLeaderboardProps>;

export type EntgraHeatmapProps = import('./components/EntgraHeatmap/types').EntgraHeatmapProps;
declare const EntgraHeatmap: React.FC<EntgraHeatmapProps>;

export type EntgraBulletChartProps = import('./components/EntgraBulletChart/types').EntgraBulletChartProps;
declare const EntgraBulletChart: React.FC<EntgraBulletChartProps>;

export type EntgraLiveIndicatorProps = import('./components/EntgraLiveIndicator/types').EntgraLiveIndicatorProps;
declare const EntgraLiveIndicator: React.FC<EntgraLiveIndicatorProps>;
export type EntgraDataFreshnessProps = import('./components/EntgraLiveIndicator/types').EntgraDataFreshnessProps;
declare const EntgraDataFreshness: React.FC<EntgraDataFreshnessProps>;

export type EntgraApprovalTrackerProps = import('./components/EntgraApprovalTracker/types').EntgraApprovalTrackerProps;
declare const EntgraApprovalTracker: React.FC<EntgraApprovalTrackerProps>;

export type EntgraCommentThreadProps = import('./components/EntgraCommentThread/types').EntgraCommentThreadProps;
declare const EntgraCommentThread: React.FC<EntgraCommentThreadProps>;

export type EntgraNotificationInboxProps = import('./components/EntgraNotificationInbox/types').EntgraNotificationInboxProps;
declare const EntgraNotificationInbox: React.FC<EntgraNotificationInboxProps>;

export type EntgraImportExportDialogProps = import('./components/EntgraImportExportDialog/types').EntgraImportExportDialogProps;
declare const EntgraImportExportDialog: React.FC<EntgraImportExportDialogProps>;

export type EntgraCompanySelectorProps = import('./components/EntgraOrgSelectors/types').EntgraCompanySelectorProps;
declare const EntgraCompanySelector: React.FC<EntgraCompanySelectorProps>;
export type EntgraCurrencySelectorProps = import('./components/EntgraOrgSelectors/types').EntgraCurrencySelectorProps;
declare const EntgraCurrencySelector: React.FC<EntgraCurrencySelectorProps>;

export type EntgraRoleMatrixProps = import('./components/EntgraRoleMatrix/types').EntgraRoleMatrixProps;
declare const EntgraRoleMatrix: React.FC<EntgraRoleMatrixProps>;

export type EntgraSettingsPanelProps = import('./components/EntgraSettingsPanel/types').EntgraSettingsPanelProps;
declare const EntgraSettingsPanel: React.FC<EntgraSettingsPanelProps>;

export type EntgraOnboardingTourProps = import('./components/EntgraOnboardingTour/types').EntgraOnboardingTourProps;
declare const EntgraOnboardingTour: React.FC<EntgraOnboardingTourProps>;

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------

export type EntgraThemeLocaleSwitcherProps = import('./components/EntgraUtilitySystem/types').EntgraThemeLocaleSwitcherProps;
declare const EntgraThemeLocaleSwitcher: React.FC<EntgraThemeLocaleSwitcherProps>;
export type EntgraSessionTimeoutModalProps = import('./components/EntgraUtilitySystem/types').EntgraSessionTimeoutModalProps;
declare const EntgraSessionTimeoutModal: React.FC<EntgraSessionTimeoutModalProps>;
export type EntgraKeyboardShortcutsSheetProps = import('./components/EntgraUtilitySystem/types').EntgraKeyboardShortcutsSheetProps;
declare const EntgraKeyboardShortcutsSheet: React.FC<EntgraKeyboardShortcutsSheetProps>;
export type EntgraHelpWidgetProps = import('./components/EntgraUtilitySystem/types').EntgraHelpWidgetProps;
declare const EntgraHelpWidget: React.FC<EntgraHelpWidgetProps>;

export type EntgraKeyboardBindings = import('./components/EntgraKeyboardAndSound/types').EntgraKeyboardBindings;
export type EntgraKeyboardShortcutsOptions = import('./components/EntgraKeyboardAndSound/types').EntgraKeyboardShortcutsOptions;
declare function useEntgraKeyboardShortcuts(bindings: EntgraKeyboardBindings, options?: EntgraKeyboardShortcutsOptions): void;
export type EntgraSoundToggleProps = import('./components/EntgraKeyboardAndSound/types').EntgraSoundToggleProps;
declare const EntgraSoundToggle: React.FC<EntgraSoundToggleProps>;
export type EntgraShortcutReferenceProps = import('./components/EntgraKeyboardAndSound/types').EntgraShortcutReferenceProps;
declare const EntgraShortcutReference: React.FC<EntgraShortcutReferenceProps>;

// ---------------------------------------------------------------------------
// Final export list
// ---------------------------------------------------------------------------

export {
  EntgraThemeProvider,
  EntgraButton,
  EntgraIconButton,
  EntgraSplitButton,
  EntgraButtonGroup,
  EntgraFab,
  EntgraFormField,
  EntgraCheckbox,
  EntgraRadioGroup,
  EntgraSwitch,
  EntgraCurrencyInput,
  EntgraNumberStepper,
  EntgraLookupInput,
  EntgraTagInput,
  EntgraRatingInput,
  EntgraSliderInput,
  EntgraFileUpload,
  EntgraFormSection,
  EntgraFormLayout,
  EntgraBadge,
  EntgraAvatar,
  EntgraAvatarGroup,
  EntgraPriorityFlag,
  EntgraRibbon,
  EntgraProgressBar,
  EntgraProgressRing,
  EntgraSpinner,
  EntgraAlert,
  EntgraToast,
  EntgraToastProvider,
  useEntgraToast,
  EntgraEmptyState,
  EntgraSkeletonLine,
  EntgraSkeletonBlock,
  EntgraSkeletonCircle,
  EntgraSkeletonRow,
  EntgraSkeletonCard,
  EntgraConfirmDialog,
  EntgraDrawer,
  EntgraPopover,
  EntgraErrorPage,
  EntgraTabs,
  EntgraSegmentedControl,
  EntgraGlobalHeader,
  EntgraPageHeader,
  EntgraBreadCrumb,
  EntgraActionBreadCrumb,
  EntgraSidebar,
  EntgraLogin,
  EntgraOtpVerification,
  EntgraModuleSwitcher,
  EntgraMegaMenu,
  EntgraTreeMenu,
  EntgraVerticalTabs,
  EntgraStepper,
  EntgraPagination,
  EntgraSimplePagination,
  EntgraLoadMore,
  EntgraContextMenu,
  EntgraCommandPalette,
  EntgraLink,
  EntgraChip,
  EntgraTag,
  EntgraFilterField,
  EntgraFilterSummaryBar,
  EntgraAdvancedFilterBuilder,
  EntgraTableFilterBar,
  EntgraAdvanceSearch,
  EntgraOrganizeBar,
  EntgraFacetedSidebar,
  EntgraDropdownMenu,
  EntgraTooltip,
  EntgraModal,
  EntgraLifeCycleManagement,
  EntgraCard,
  EntgraKpiTile,
  EntgraKpiGrid,
  EntgraAppTable,
  EntgraChartCard,
  EntgraGeoMap,
  EntgraEditableGrid,
  EntgraTreeGrid,
  EntgraList,
  EntgraKanbanBoard,
  EntgraCalendar,
  EntgraTimeline,
  EntgraDetailView,
  EntgraAccordion,
  EntgraMasterDetail,
  EntgraSplitView,
  EntgraStickyActionBar,
  EntgraBulkActionBar,
  EntgraDashboardWidget,
  EntgraDashboardGrid,
  EntgraGaugeChart,
  EntgraFunnelChart,
  EntgraDatamodeSelector,
  EntgraPeriodComparison,
  EntgraLeaderboard,
  EntgraHeatmap,
  EntgraBulletChart,
  EntgraLiveIndicator,
  EntgraDataFreshness,
  EntgraApprovalTracker,
  EntgraCommentThread,
  EntgraNotificationInbox,
  EntgraImportExportDialog,
  EntgraCompanySelector,
  EntgraCurrencySelector,
  EntgraRoleMatrix,
  EntgraSettingsPanel,
  EntgraOnboardingTour,
  EntgraThemeLocaleSwitcher,
  EntgraSessionTimeoutModal,
  EntgraKeyboardShortcutsSheet,
  EntgraHelpWidget,
  useEntgraKeyboardShortcuts,
  EntgraSoundToggle,
  EntgraShortcutReference,
};
