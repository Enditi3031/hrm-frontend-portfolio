import { Injectable } from "@angular/core";
import { CustomerSearchStrategy } from "./strategy/search-customer.stragety";
import { SearchStrategy, TypeSearch } from "./search.types";
import { ProjectSearchStrategy } from "./strategy/search-project.stragty";
import { ConfigProcessorSearchStrategy } from "./strategy/search-config-processor.stragety";
import { StaffSearchStrategy } from "./strategy/search-staff.strategy";
import { StageSearchStrategy } from "./strategy/search-stage.strategy";
import { StepProcessSearchStrategy } from "./strategy/search-step.stragety";
import { DepartmentSearchStrategy } from "./strategy/search-department.stragety";

@Injectable({ providedIn: 'root' })
export class SearchRegistryService  {
  constructor(
    private customerSearchStrategy: CustomerSearchStrategy,
    private projectSearchStrategy: ProjectSearchStrategy,
    private configProcessorSearchStrategy: ConfigProcessorSearchStrategy,
    private staffSearchStrategy: StaffSearchStrategy,
    private stageSearchStrategy:StageSearchStrategy,
    private stepProcessSearchStrategy:StepProcessSearchStrategy,
    private departmentSearchStrategy: DepartmentSearchStrategy
  ) {}

  getStrategy(type: TypeSearch): SearchStrategy {
    switch (type) {
      case 'customer': return this.customerSearchStrategy;
      case 'project': return this.projectSearchStrategy;
      case 'config-processor': return this.configProcessorSearchStrategy;
      case 'staff': return this.staffSearchStrategy;
      case 'stage': return this.stageSearchStrategy;
      case 'step': return this.stepProcessSearchStrategy;
      case 'department': return this.departmentSearchStrategy;
      default: throw new Error('Search type not supported');
    }
  }
}