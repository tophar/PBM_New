import type { ModuleVisualKey } from '../data/pbmContent';
import { AutomatedReportVisual } from './visuals/AutomatedReportVisual';
import { CostVarianceVisual } from './visuals/CostVarianceVisual';
import { DocumentManagementVisual } from './visuals/DocumentManagementVisual';
import { LowStockAlertVisual } from './visuals/LowStockAlertVisual';
import { OverdueTasksVisual } from './visuals/OverdueTasksVisual';
import { PortfolioDashboardPreview } from './visuals/PortfolioDashboardPreview';
import { ProcurementVisual } from './visuals/ProcurementVisual';
import { ProjectPhasesVisual } from './visuals/ProjectPhasesVisual';

export {
  AutomatedReportVisual,
  CostVarianceVisual,
  DocumentManagementVisual,
  LowStockAlertVisual,
  OverdueTasksVisual,
  PortfolioDashboardPreview,
  ProcurementVisual,
  ProjectPhasesVisual,
};

export function ModuleVisualFrame({ slug }: { slug: ModuleVisualKey }) {
  switch (slug) {
    case 'project-management':
      return <ProjectPhasesVisual />;
    case 'task-management-scheduling':
      return <OverdueTasksVisual />;
    case 'inventory-management':
      return <LowStockAlertVisual />;
    case 'cost-control':
      return <CostVarianceVisual />;
    case 'automated-reporting':
      return <AutomatedReportVisual />;
    case 'business-intelligence':
      return <PortfolioDashboardPreview />;
    case 'procurement':
      return <ProcurementVisual />;
    case 'document-management':
      return <DocumentManagementVisual />;
  }
}
