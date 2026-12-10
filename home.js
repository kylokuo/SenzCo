/* The company preview uses fictional, fixed examples. No data leaves the page. */
(() => {
  'use strict';
  const preview = document.getElementById('journey-preview');
  let audience = 'patient', step = 0;
  const stories = [
    {
      title:'不只记得复查，更知道怎样准备。',
      patient:'建立健康档案后，把历史检查、家族史和待办放在一起。Cx 辅助规划复查与准备事项，让等待期间也有清楚的指引。',
      doctor:'在 Dx 确认管理计划，连接患者端的记录与提醒。随访频次、采集内容和需要团队接手的情况，都有明确安排。',
      patientScreen:'<div class="mini-app-label">橙欣健康 <span>Cx · 患者端</span></div><h3>下一次复查，<br>准备得更从容。</h3><p class="preview-muted">林女士 · 乳腺健康管理虚构示例</p><div class="preview-file"><b>健康档案</b><span>个人史、家族史与历史检查记录</span></div><div class="preview-file"><b>复查与准备</b><span>核对检查安排，查看准备事项</span></div><details class="source-peek"><summary>查看下一步</summary><p>按专业人员确认的计划复查，携带既往报告与影像；如有新变化，及时联系团队。此示例不生成个体筛查间隔，也不执行挂号。</p></details>',
      doctorScreen:'<div class="mini-app-label">暖欣健康 <span>Dx · 连接患者</span></div><h3>连接一次，<br>持续管理。</h3><div class="preview-file"><b>确认随访计划</b><span>频次、任务与团队响应安排</span></div><div class="preview-file"><b>患者自主加入</b><span>说明服务范围，确认资料用途</span></div><div class="preview-notice">患者加入后，计划与任务衔接至 Cx。<br>检查与诊疗安排由专业人员确认。</div>',
      note:'个体筛查方案须结合专业评估；正式预约依合作机构和接口开通情况提供。',link:'followup.html#demo',cta:'体验随访计划与任务 ↗'
    },
    {
      title:'说清变化，也让重要变化被看见。',
      patient:'日常用药、测量与身体感受，都可以成为健康日志。不必先学医学术语，Cx 通过多轮问询补充时间、日常影响和用药信息。',
      doctor:'Dx 汇集症状、指标与用药反馈，识别需要优先核实的记录。摘要保留原话和未知项，帮助团队先看关键变化。',
      patientScreen:'<div class="mini-app-label">橙欣健康 <span>Cx · 过程陪伴</span></div><h3>今天感觉怎么样？</h3><div class="preview-chat mine">今天有些恶心。</div><div class="preview-chat">从什么时候开始？<br>现在还能正常吃东西、喝水吗？</div><div class="preview-chat mine">今天上午开始，<br>吃得少，但还能喝水。</div><p class="preview-muted">预设对话示例 · 不是实时 AI</p>',
      doctorScreen:'<div class="mini-app-label">暖欣健康 <span>Dx · 识别风险</span></div><h3>关键变化，<br>连同原话一起看。</h3><dl class="preview-fields"><dt>症状</dt><dd>恶心，自今日上午开始</dd><dt>日常影响</dt><dd>进食减少，可饮水</dd><dt>用药信息</dt><dd>需核对药名、剂量与时间</dd><dt>当前状态</dt><dd>患者自述 · 待团队核实</dd></dl><details class="source-peek"><summary>查看患者原话</summary><p>“今天上午开始，吃得少，但还能喝水。”<br>摘要供医生核实，不自动确诊或决定停药。</p></details>',
      note:'出现紧急不适应及时就医；风险提示不能替代诊断和治疗判断。',link:'followup.html#demo',cta:'体验多轮问询与风险跟进 ↗'
    },
    {
      title:'报告有重点，下一步有专业衔接。',
      patient:'Cx 整理报告里的关键字段和待确认事项，用更容易理解的语言帮助准备咨询；需要进一步评估时，把问题交回专业团队。',
      doctor:'Dx 将反馈与资料带回工作流，支持分级处理、用药核查和循证查阅。在研究场景中，还能逐条核对方案条件与原始依据。',
      patientScreen:'<div class="mini-app-label">橙欣健康 <span>Cx · 结果解读</span></div><h3>报告到手，<br>先抓住重点。</h3><p class="preview-muted">历史乳腺超声 · 独立虚构示例</p><div class="preview-file"><b>报告原文</b><span>BI-RADS 3 类</span></div><details class="source-peek"><summary>这项信息怎样理解？</summary><p>该分类通常表示可能良性，并非病理确诊。复查时间与检查方式需由医生结合既往影像、症状及个人风险确定。</p></details><div class="preview-notice"><b>咨询前带上这些</b><br>完整报告、既往影像与新出现的变化，便于医生比较和评估。</div>',
      doctorScreen:'<div class="mini-app-label">暖欣健康 <span>Dx · 分级处置</span></div><h3>从信息到行动，<br>每一步有依据。</h3><div class="preview-file"><b>临床支持</b><span>核对症状、用药与原始报告，按需查阅循证依据</span></div><div class="preview-file"><b>研究 A · 虚构候选</b><span class="preview-warning">两份 HER2 结果冲突 · 待核实</span></div><details class="source-peek"><summary>展开研究核验示例</summary><p>10.09：HER2 3+；11.18：HER2 0。<br>核对标本、检测时间及最终报告，缺项转补充任务。候选不等于入组。</p></details>',
      note:'报告解读辅助理解；临床处置由医生决定，研究入组须经研究团队核验。',link:'enrollment.html#demo',cta:'体验研究条件与证据核验 ↗'
    },
    {
      title:'每一次反馈，成为长期管理的下一步。',
      patient:'Cx 把就医记录、日常反馈和团队的后续安排接成时间线。从复查提醒到治疗期间的用药与副作用管理，让陪伴持续下去。',
      doctor:'Dx 留存反馈、处置与复评，帮助回看症状轨迹和队列管理过程。经授权、质控与适当研究分析后，为临床总结及科研提供基础。',
      patientScreen:'<div class="mini-app-label">橙欣健康 <span>Cx · 长期跟踪</span></div><h3>今天的反馈，<br>团队看到了。</h3><div class="preview-status">团队已跟进 · 等待复评</div><div class="preview-notice"><b>下一件事</b><br>按团队安排补充复评反馈，记录后续变化。</div><ol class="preview-list"><li>检查与用药记录 · 可回看</li><li>团队跟进 · 已记录</li><li>复评与下次任务 · 持续衔接</li></ol>',
      doctorScreen:'<div class="mini-app-label">暖欣健康 <span>Dx · 沉淀数据</span></div><h3>把管理过程，<br>留在同一条病程。</h3><ol class="preview-timeline"><li><time>患者反馈</time><b>症状、用药与依从性</b><span>原始回答与结构化记录关联</span></li><li><time>团队处理</time><b>处置与复评留痕</b><span>临床核验补充完整上下文</span></li><li><time>持续积累</time><b>队列整理与科研协作</b><span>授权、质控与研究分析后使用</span></li></ol>',
      note:'数据沉淀不等于已经证明疗效；处置、复评和人工核验仍需完成。',link:'followup.html#demo',cta:'体验随访处置与纵向病程 ↗'
    }
  ];
  function renderJourney() {
    if(!preview)return;
    const story=stories[step];
    document.querySelectorAll('[data-audience]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.audience===audience)));
    document.querySelectorAll('[data-journey-step]').forEach(button=>{
      const selected=Number(button.dataset.journeyStep)===step;
      button.setAttribute('aria-pressed',String(selected));
      button.classList.toggle('selected',selected);
    });
    document.getElementById('journey-title').textContent=story.title;
    document.getElementById('journey-copy').textContent=story[audience];
    preview.innerHTML=audience==='patient'?story.patientScreen:story.doctorScreen;
    document.getElementById('journey-note').textContent=story.note;
    document.getElementById('journey-link').href=story.link;
    document.getElementById('journey-link').textContent=story.cta;
    document.getElementById('journey-position').textContent=`${step+1} / ${stories.length} · ${audience==='patient'?'Cx 患者视角':'Dx 医生视角'}`;
  }
  document.addEventListener('click',event=>{
    const role=event.target.closest('[data-audience]');
    if(role){audience=role.dataset.audience;renderJourney();}
    const item=event.target.closest('[data-journey-step]');
    if(item){step=Number(item.dataset.journeyStep);renderJourney();}
    const next=event.target.closest('[data-journey-next]');
    if(next){step=(step+1)%stories.length;renderJourney();}
    const entry=event.target.closest('[data-audience-entry]');
    if(entry){audience=entry.dataset.audienceEntry;renderJourney();}
    document.querySelectorAll('.mobile-menu[open]').forEach(menu=>{
      if(!menu.contains(event.target)||event.target.closest('a'))menu.open=false;
    });
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape')document.querySelectorAll('.mobile-menu[open]').forEach(menu=>{menu.open=false;menu.querySelector('summary').focus();});
    const group=event.target.closest('.audience-switch, .journey-steps');
    if(!group||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const buttons=[...group.querySelectorAll('button')];
    const index=buttons.indexOf(event.target);if(index<0)return;
    event.preventDefault();
    const nextIndex=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
    buttons[nextIndex].click();buttons[nextIndex].focus({preventScroll:true});
  });
  renderJourney();
})();
