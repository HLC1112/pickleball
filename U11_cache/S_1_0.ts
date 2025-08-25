/* U9_domain/U9_2_aggregates/S_1_0.ts */
/**
 * S_1_0: 通用仓储接口
 * 提供保存聚合根（用户、比赛、趣味时间）及根据标识符与类型加载聚合根的方法。
 */
export interface S_1_0 {
  /**
   * 保存聚合根实例。
   * @param aggregate 用户、比赛或趣味时间等聚合根实例
   */
  saveAggregate<T>(aggregate: T): Promise<void>;

  /**
   * 根据标识符与聚合根类型加载聚合根实例。
   * @param identifier 在用户场景下为邮箱，在比赛场景下为比赛ID，在趣味时间场景下为趣味时间ID
   * @param clazz 聚合根的构造函数，用于分发调用具体实现
   */
  getAggregate<T>(
    identifier: string,
    clazz: new (...args: any[]) => T
  ): Promise<T | null>;
}



