/* The company preview uses fictional, fixed examples. No data leaves the page. */
(() => {
  'use strict';
  const preview = document.getElementById('journey-preview');
  let audience = 'patient', step = 0;
  const stories = [
    {
      title:'先把散落的资料，放到一起。',
      patient:'向指定团队提供资料，知道还缺什么，也知道资料会用于哪里。',
      doctor:'从病理、检查和诊疗记录开始。关键字段带着来源进入同一份档案。',
      patientScreen:'<div class="mini-app-label">研究协作 <span>患者端</span></div><h3>带上资料，<br>看看研究机会。</h3><p class="preview-muted">林女士 · 虚构患者</p><div class="preview-file"><b>病理报告</b><span>2 份示例资料</span></div><div class="preview-file"><b>诊疗与用药记录</b><span>末次用药日期待补充</span></div><div class="preview-notice">由你选择向指定团队提供资料。<br>资料授权与研究知情同意分别确认。</div>',
      doctorScreen:'<div class="mini-app-label">研究工作台 <span>医生端</span></div><h3>资料先归整，<br>缺项看得见。</h3><div class="preview-file"><b>病理类型</b><span>浸润性乳腺癌 · 示例</span></div><div class="preview-file"><b>末次用药日期</b><span>未知，需补充原始记录</span></div><details class="source-peek"><summary>回看本条来源</summary><p>诊疗记录 · 2026.11.20<br>存在治疗方案记录，未提供完整治疗日期。此处保留“未知”。</p></details>',
      note:'资料按用途授权，未知字段保留为未知。',link:'enrollment.html#demo'
    },
    {
      title:'多问一句，把变化说清楚。',
      patient:'不必先学会医学术语。说说感受，助手继续问时间、日常影响和用药情况。',
      doctor:'多轮问询汇成结构化随访摘要，同时保留患者原话，供团队核实与补充。',
      patientScreen:'<div class="mini-app-label">橙欣 <span>AI 随访助手</span></div><h3>今天感觉怎么样？</h3><div class="preview-chat mine">今天有些恶心。</div><div class="preview-chat">从什么时候开始？<br>现在还能正常吃东西、喝水吗？</div><div class="preview-chat mine">今天上午开始，<br>吃得少，但还能喝水。</div><p class="preview-muted">预设对话示例 · 不是实时 AI</p>',
      doctorScreen:'<div class="mini-app-label">团队工作台 <span>医生端</span></div><h3>从一句话，<br>到一份清楚的记录。</h3><dl class="preview-fields"><dt>主诉</dt><dd>恶心，自今日上午开始</dd><dt>日常影响</dt><dd>进食减少，可饮水</dd><dt>新增用药</dt><dd>尚未确认</dd><dt>信息来源</dt><dd>患者自述 · 待核实</dd></dl><details class="source-peek"><summary>查看患者原话</summary><p>“今天上午开始，吃得少，但还能喝水。”<br>摘要不自动成为正式病历，需患者核对和医生审核。</p></details>',
      note:'摘要和原话同时保留；正式病历仍需医生审核。',link:'followup.html#demo'
    },
    {
      title:'AI 整理线索，专业团队作判断。',
      patient:'看见资料是否收到、还需补什么、目前到哪一步。初筛候选不会显示为已入组。',
      doctor:'逐项核对研究条件。证据冲突和缺项单独呈现，补证、复核与最终判定分别留痕。',
      patientScreen:'<div class="mini-app-label">研究协作 <span>患者端</span></div><h3>团队已收到资料。</h3><div class="preview-status">研究团队复核中</div><div class="preview-notice"><b>还需一份治疗记录</b><br>请补充末次用药日期所在的原始资料，团队收到后继续核验。</div><ol class="preview-list"><li>资料授权与提交 · 已完成</li><li>团队逐项复核 · 进行中</li><li>知情同意与 PI 判定 · 待完成</li></ol>',
      doctorScreen:'<div class="mini-app-label">研究 A <span>条件核验</span></div><h3>每项判断，<br>都能回到依据。</h3><div class="preview-file"><b>年龄与病理类型</b><span>已有支持证据</span></div><div class="preview-file"><b>HR / HER2 状态</b><span class="preview-warning">两份记录冲突 · 待核实</span></div><details class="source-peek"><summary>展开冲突依据</summary><p>10.09：HER2 3+；11.18：HER2 0。<br>须核对标本、检测时间及最终报告，不自动采用较新结果。</p></details>',
      note:'候选推荐不等于入组，最终判断由研究团队作出。',link:'enrollment.html#demo'
    },
    {
      title:'离开医院，协作仍在继续。',
      patient:'按计划记录身体变化，核对后回传。团队的跟进记录和复评任务，也会回到你这里。',
      doctor:'日常反馈按计划收集，需要关注的记录优先呈现。联系、复评、核验进入同一条病程。',
      patientScreen:'<div class="mini-app-label">橙欣 <span>患者端</span></div><h3>今天的反馈，<br>团队看到了。</h3><div class="preview-status">团队已跟进 · 等待复评</div><div class="preview-notice"><b>下一件事</b><br>按团队安排补充复评反馈，记录后续变化。</div><ol class="preview-list"><li>今日反馈已回传</li><li>团队跟进已记录</li><li>复评反馈待完成</li></ol>',
      doctorScreen:'<div class="mini-app-label">纵向病程 <span>医生端</span></div><h3>一次反馈，<br>接上后续行动。</h3><ol class="preview-timeline"><li><time>09:00</time><b>患者核对后回传</b><span>症状、时间与影响一起留存</span></li><li><time>09:20</time><b>团队核对并联系</b><span>建立后续复评待办</span></li><li><time>待完成</time><b>复评与人工核验</b><span>“已联系”不自动等于闭环</span></li></ol>',
      note:'未经团队确认，不会自动解除风险或调整治疗。',link:'followup.html#demo'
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
    document.getElementById('journey-link').textContent=step===0||step===2?'进入完整入排演示 ↗':'进入完整随访演示 ↗';
    document.getElementById('journey-position').textContent=`${step+1} / ${stories.length} · ${audience==='patient'?'患者与家属视角':'医生与研究团队视角'}`;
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
