export interface IHRMAllowance {
  lastId?: number;        
  id: number;                
  config_allowance_ids: number; 
  allowanceName: string;     
  allowanceType: string;     
  allowanceTypeDesc: string; 
  actual_amount: number;      
  start_time: string;         
  end_time: string;           
  hrm_staff_id: number;       
  staff_name: string;      
  staff_email: string;     
  isDeleted: boolean;        
  createdBy: number;         
  createdAt: string;         
  updatedBy: number;         
  updatedAt: string;         
  codeDepartment: string;    
  nameDepartment: string;    
  codePosition: string;      
  namePosition: string;      
}
