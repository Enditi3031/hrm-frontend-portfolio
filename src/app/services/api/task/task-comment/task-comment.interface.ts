export interface ITaskComment {
  id: number;
  task_id: number;
  content: string;
  create_userid: number;
  create_time: string;
  user_name: string;
}

export interface IParamInsertTaskComment {
  task_id: number;
  content: string;
}
