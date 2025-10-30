import { IO } from "~/utils/sendRequest";
const serviceList = {
      getList: {
            biz: "config",
            object: "config_screen",
            functNm: "get_list",
      },
      insert: {
            biz: "config",
            object: "config_screen",
            functNm: "insert",
      },
      update: {
            biz: "config",
            object: "config_screen",
            functNm: "update",
      },
      delete: {
            biz: "config",
            object: "config_screen",
            functNm: "delete",
      },
      getById: {
            biz: "config",
            object: "config_screen",
            functNm: "get_by_id",
      },
};
// const serviceList = {
//       getList: {
//             biz: "personnel",
//             object: "permission_group",
//             functNm: "get_list",
//       },
//       insert: {
//             biz: "personnel",
//             object: "permission_group",
//             functNm: "insert",
//       },
//       update: {
//             biz: "personnel",
//             object: "permission_group",
//             functNm: "update",
//       },
//       delete: {
//             biz: "personnel",
//             object: "permission_group",
//             functNm: "delete",
//       },
//       getById: {
//             biz: "personnel",
//             object: "permission_group",
//             functNm: "get_by_id",
//       },
// };
export { IO, serviceList };

export enum keys {
      id = "o_1",
      code = "o_2",
      name = "o_3",
      type = "o_9",
      checklist = "o_4",
      createDate = "o_5",
      updateName = "o_6",
      updateDate = "o_7",
      lastId = "o_10",
      content_type = "o_11",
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
      note = "note"
}

export class input {
      id?: number = 0;
      code: string;
      name: string;
      checklist: any;
}
