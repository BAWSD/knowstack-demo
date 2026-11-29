/* KnowStack 演示版 · 只读快照层
 * 真实前端 + 20 个接口的真实响应快照，不再请求任何服务器。
 * 写操作（问答/上传/评测）返回预置结果，界面上会提示“演示模式”。 */
(function () {
  var SNAP = {"/api/kb": "kb", "/api/kb/1": "kb_1", "/api/kb/1/docs": "kb_1_docs", "/api/kb/1/chunks": "kb_1_chunks", "/api/stats/overview": "stats_overview", "/api/stats/day": "stats_day", "/api/stats/latency": "stats_latency", "/api/stats/source": "stats_source", "/api/stats/infer": "stats_infer", "/api/stats/capacity": "stats_capacity", "/api/stats/cache": "stats_cache", "/api/chat/sessions": "chat_sessions", "/api/eval/cases": "eval_cases", "/api/eval/cases/summary": "eval_cases_summary", "/api/feedback": "feedback", "/api/feedback/summary": "feedback_summary", "/api/admin/users": "admin_users", "/api/admin/system": "admin_system", "/api/admin/checklist": "admin_checklist", "/api/health": "health"};
  var ANSWER = {"code": 200, "message": "success", "data": {"answer": "根据知识库检索到的内容，最相关的原文如下（当前未加载生成模型，按原文摘录）：\n\n- 报销按以下要求提交，**所有报销必须在费用发生后 30 天内提交**，逾期需部门负责人特批：（《新员工入职指南.md》第3段）\n- - 交通费：需要行程单 + 支付凭证，网约车需附电子发票；（《新员工入职指南.md》第3段）\n- 每月 25 日为当月报销截止日，25 日之后提交的顺延到下月。（《新员工入职指南.md》第3段）\n- - 每月允许 3 次补卡，超过需要主管审批；（《新员工入职指南.md》第3段）", "refs": [{"chunkId": 35, "docId": 12, "docName": "新员工入职指南.md", "seq": 2, "content": "；\n- 每月允许 3 次补卡，超过需要主管审批；\n- 远程办公需提前一天在系统提交，每周不超过 2 天。\n## 四、报销\n报销按以下要求提交，**所有报销必须在费用发生后 30 天内提交**，逾期需部门负责人特批：\n- 交通费：需要行程单 + 支付凭证，网约车需附电子发票；\n- 餐饮费：需要发票 + 参与人名单（人数超过 3 人时）；\n- 采购费：需要发票 + 采购申请单 + 收货确认；\n- 差旅：需要出差申请单 + 车票/机票 + 住宿发票 + 行程说明。\n单笔 500 元以下由主管审批，500–5000 元由部门负责人审批，5000 元以上需要财务总监审批。每月 25 日为当月报销截止日，25 日之后提交的顺延到下月。", "vectorScore": 0.678, "keywordScore": 14.599, "score": 0.033, "index": 1}, {"chunkId": 36, "docId": 12, "docName": "新员工入职指南.md", "seq": 3, "content": "0 元由部门负责人审批，5000 元以上需要财务总监审批。每月 25 日为当月报销截止日，25 日之后提交的顺延到下月。\n## 五、培训与成长\n- 入职首周有 2 次集中培训：公司制度与业务介绍、研发工具链实操；\n- 每季度有一次技术分享，讲师可以是任何人，讲一次计入季度绩效的技术贡献项；\n- 试用期 3 个月，第 2 个月末有一次中期沟通，第 3 个月末做转正答辩。\n## 六、常见问题\n**Q：门禁卡丢了怎么办？**\nA：到 IT 服务台挂失并补办，补办工本费 20 元，从当月工资扣除。\n**Q：能带外人进办公区吗？**\nA：需要提前在前台登记，访客必须由员工全程陪同，不得单独停留。\n**Q：电脑能装自己的软件吗？**", "vectorScore": 0.546, "keywordScore": 3.928, "score": 0.032, "index": 2}, {"chunkId": 34, "docId": 12, "docName": "新员工入职指南.md", "seq": 1, "content": "完后在系统里点\"已阅读\"。\n以上五步在入职 3 个工作日内完成，未完成的账号会被限制外网访问权限。\n## 二、账号与权限\n- 域账号：由 HR 在入职前一个工作日创建，用户名规则为\"姓名拼音首字母 + 工号后四位\"；\n- 内部系统权限：默认只有查看权限，申请写权限需要主管在工单系统审批；\n- 离职或转岗当天回收权限，转岗需重新申请。\n## 三、考勤\n- 弹性上班：9:00–10:00 之间打卡均视为正常出勤，下班时间相应顺延 8 小时；\n- 每月允许 3 次补卡，超过需要主管审批；\n- 远程办公需提前一天在系统提交，每周不超过 2 天。\n## 四、报销", "vectorScore": 0.534, "keywordScore": 4.17, "score": 0.032, "index": 3}, {"chunkId": 31, "docId": 11, "docName": "数据安全与合规手册.md", "seq": 3, "content": "- 审计日志只允许追加，不允许修改或删除；\n- 每季度抽查一次审计日志，重点看异常时段的高频访问。\n## 五、传输与存储\n- 对外传输一律走 HTTPS，禁止明文 HTTP 传输 L2 以上数据；\n- 数据库开启透明加密，备份文件加密后存放，备份介质异地保存；\n- 密钥统一由密钥管理服务托管，禁止写在代码、配置文件、环境变量明文里。\n## 六、研发侧要求\n- 代码里禁止硬编码密钥、口令、内网地址，提交前有静态扫描拦截；\n- 接口返回对象要显式剔除敏感字段，不能依赖前端不展示；\n- SQL 一律使用参数化查询，禁止字符串拼接；\n- 文件上传限制类型与大小，上传后的文件不落在 Web 可直读目录。\n## 七、事件响应", "vectorScore": 0.479, "keywordScore": 1.323, "score": 0.031, "index": 4}, {"chunkId": 27, "docId": 10, "docName": "KnowStack产品白皮书.md", "seq": 5, "content": "合：需要实时数据的查询（如库存、订单状态）；对答案准确性要求到法律级别的场景（仍建议人工复核引用原文）。\n## 六、版本\n当前版本 1.0.0。后续规划：多知识库联合检索、查询改写、重排模型（bge-reranker）、权限隔离与审计。", "vectorScore": 0.492, "keywordScore": 0.817, "score": 0.03, "index": 5}, {"chunkId": 30, "docId": 11, "docName": "数据安全与合规手册.md", "seq": 2, "content": "载人、时间、条数。\n4. **测试环境禁止使用生产数据**。需要真实数据回归时，使用脱敏后的样本集。\n## 三、访问控制\n- 所有内部系统统一走 SSO，禁止各系统自建账号体系；\n- 权限按角色分配，遵循最小权限原则，每季度做一次权限复核；\n- L3 及以上数据访问需要二次认证（短信或 TOTP）；\n- 离职当天回收全部权限，转岗需重新申请。\n## 四、日志与审计\n- 登录、权限变更、数据导出、L4 数据访问必须记录审计日志，保留 180 天；\n- 审计日志只允许追加，不允许修改或删除；\n- 每季度抽查一次审计日志，重点看异常时段的高频访问。\n## 五、传输与存储", "vectorScore": 0.476, "keywordScore": 0.883, "score": 0.03, "index": 6}], "retrieveMs": 7, "generateMs": 1, "source": "extractive", "promptTokens": 0, "outputTokens": 0, "messageId": 4, "grounding": 1.0, "unsupported": []}};
  var orig = window.fetch.bind(window);

  function norm(u) {
    try { u = new URL(u, location.href).pathname; } catch (e) { return null; }
    return u;
  }
  function snapName(p) {
    if (SNAP[p]) return SNAP[p];
    return null;
  }
  function json(obj) {
    return new Response(JSON.stringify(obj), {
      status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var p = norm(url);
    if (!p || p.indexOf('/api/') !== 0) return orig(input, init);
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();

    if (method === 'POST' && p === '/api/auth/login') {
      return Promise.resolve(json({ code: 200, message: 'success', data: {
        token: 'demo-token', user: { id: 1, username: 'admin', displayName: '演示账号', role: 'ADMIN' } } }));
    }
    if (method === 'GET') {
      var n = snapName(p);
      if (n) {
        return orig('./mock/' + n + '.json').then(function (r) { return r; })
          .catch(function () { return json({ code: 200, data: null }); });
      }
      return Promise.resolve(json({ code: 200, message: 'success', data: [] }));
    }
    if (p === '/api/chat/answer' || p === '/api/chat/retrieve') {
      return Promise.resolve(json(ANSWER));
    }
    return Promise.resolve(json({ code: 200, message: '演示模式：写操作不会生效', data: {} }));
  };
})();
