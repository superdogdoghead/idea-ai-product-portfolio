(() => {
  const form = document.querySelector("#task-select");
  if (!form) return;
  const zh = document.documentElement.lang === "zh-CN";
  const records = zh ? [
    ["独立审查", "样例构建 B", "验证记录齐备；体验复核待办", "未申请", "核对截图、键盘操作和本次构建是否一致", "样例 A：3 个反馈场景的自动检查；样例 B：手工操作脚本待复核。"],
    ["等待复测", "样例构建 C", "定向失败；缺资源时提示异常", "暂停", "恢复定向验证并重走拒绝路径", "样例失败：资源不足提示晚于动作拒绝。记录复现步骤后再审。"],
    ["待批准", "样例构建 D", "相关检查完成；审查结论已记录", "仅适用样例构建 D", "作者核对范围后确认是否批准", "样例证据：需求口径、运行记录与审核人结论均指向构建 D。"]
  ] : [
    ["Independent review", "Example build B", "Checks recorded; experience review pending", "Not requested", "Compare screenshots and keyboard behavior with this build", "Sample A: automated checks for three feedback scenarios. Sample B: manual script pending review."],
    ["Retest pending", "Example build C", "Focused check failed; low-resource feedback issue", "On hold", "Retest the rejection path and capture feedback", "Example failure: the resource warning appeared after the action was rejected. Document a repeatable check."],
    ["Approval pending", "Example build D", "Related checks complete; review recorded", "Example build D only", "Owner checks scope and decides whether to approve", "Example evidence: requirements, run output, and reviewer decision refer to build D."]
  ];
  const fields = ["task-stage","task-version","task-proof","task-approval","decision","task-detail"].map(id => document.getElementById(id));
  function render() {
    records[Number(form.value)].forEach((value, index) => { fields[index].textContent = value; });
  }
  form.addEventListener("change", render);
  render();
})();
