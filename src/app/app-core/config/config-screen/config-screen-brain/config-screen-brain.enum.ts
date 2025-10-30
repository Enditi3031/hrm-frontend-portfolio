import { IO } from "~/utils/sendRequest";
// const serviceList = {
//   getList: {
//     biz: "personnel",
//     object: "permission_group",
//     functNm: "get_list",
//   },
//   insert: {
//     biz: "personnel",
//     object: "permission_group",
//     functNm: "insert",
//   },
//   update: {
//     biz: "personnel",
//     object: "permission_group",
//     functNm: "update",
//   },
//   delete: {
//     biz: "personnel",
//     object: "permission_group",
//     functNm: "delete",
//   },
//   getById: {
//     biz: "personnel",
//     object: "permission_group",
//     functNm: "get_by_id",
//   },
// };
const serviceList = {
      getList: {
            biz: "config",
            object: "config_screen_brain",
            functNm: "get_list",
      },
      insert: {
            biz: "config",
            object: "config_screen_brain",
            functNm: "insert",
      },
      update: {
            biz: "config",
            object: "config_screen_brain",
            functNm: "update",
      },
      delete: {
            biz: "config",
            object: "config_screen_brain",
            functNm: "delete",
      },
      getById: {
            biz: "config",
            object: "config_screen_brain",
            functNm: "get_by_id",
      },
};
export { IO, serviceList };

export enum keys {
  id = "o_1",
  screen = "o_2",
  module = "o_3",
  view = "o_4",
  add = "o_5",
  update = "o_6",
  delete = "o_7",
  import = "o_8",
  export = "o_9",
  accept = "o_10",
  print = "o_11",
  send_mail = "o_12",
}

export enum title {
  id = "id",
  code = "code",
  name = "name",
  type = "type",
  createDate = "createDate",
  department = "department",
  outside = "outside",
  checklist = "checklist",
}

export class input {
  id?: number = 0;
  code: string;
  name: string;
  checklist: any;
}
