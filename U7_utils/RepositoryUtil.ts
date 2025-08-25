// ------------------- RepositoryUtil.ts 开始 -------------------
/**
 * 原文件中已有的注释和 import 不删除，全部保留！
 */
import { S_1_0_X } from "../U11_cache/S_1_0_X.js";
import { S_1_5 }   from "../U11_cache/S_1_5.js";
// import { S_1_2 }   from "../U11_cache/S_1_2.js"; // 趣味时间仓储
// import { S_1_1 }   from "../U11_cache/S_1_1.js"; // 比赛仓储
// import { S_1_3 }   from "../U11_cache/S_1_3.js"; // 队伍设备设置仓储

export class RepositoryUtil {
  /**
   * createRepository 创建 S_1_0_X 的实例
   */
  public static createRepository(): S_1_0_X {
    const userRepository       = new S_1_5();
    // const funTimeRepository    = new S_1_2();
    // const matchRepository      = new S_1_1();
    // const teamDeviceRepository = new S_1_3();   // 新增

    return new S_1_0_X(
      userRepository,
      // funTimeRepository,
      // matchRepository,
      // teamDeviceRepository // 新增
    );
  }
}
// ------------------- RepositoryUtil.ts 结束 -------------------