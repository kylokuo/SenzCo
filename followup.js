(() => {
  'use strict';
  const U=window.ProductUI;
  const initial=()=>({phase:'home',scenario:'start',cadence:'daily',draftCadence:'daily',scheduleSaved:false,answers:[],report:false,confirmed:false,submitted:false,doctorTab:'summary',plan:'',handled:false,reevaluated:false,verified:false,closed:false});
  let state=initial();
  const answer=id=>state.answers.find(x=>x.id===id);
  const risk=()=>answer('symptom')?.value==='fever'||answer('intake')?.value==='difficult';
  const unknown=()=>state.answers.some(a=>a.value==='unknown');
  const choice=(value,label)=>({value,label});
  const questions=()=>[
    {id:'symptom',question:'今天和昨天相比，身体有什么变化？',options:[choice('nausea','有些恶心'),choice('fever','发热，测到 38.5°C'),choice('none','目前没有不适'),choice('unknown','说不清，想让团队再了解一下')]},
    ...(answer('symptom')?.value==='none'?[]:[{id:'onset',question:answer('symptom')?.value==='fever'?'什么时候开始发热？':'这种变化从什么时候开始？',options:[choice('morning','今天上午开始'),choice('lastnight','昨晚开始'),choice('unknown','记不清具体时间')]}]),
    {id:'intake',question:answer('symptom')?.value==='fever'?'现在饮水和进食是否受影响？如明显不适，请及时就医，不要等线上回复。':'现在饮水和进食怎么样？',options:[choice('normal','可以正常饮水和进食'),choice('reduced','吃得比平时少，还能饮水'),choice('difficult','饮水也很困难'),choice('unknown','暂时说不清')]},
    {id:'medicine',question:'除了原治疗计划，今天是否自行新增或改变过用药？',options:[choice('none','没有新增或自行调整'),choice('changed','有，需要让团队核对'),choice('unknown','药名记不清，待补充')]}
  ];
  const check=(id,text,value)=>`<label class="app-check"><input type="checkbox" data-field="${id}" data-focus="${id}" ${value?'checked':''}><span>${text}</span></label>`;
  function alertBox(){return risk()?'<div class="app-message danger"><strong>请及时联系治疗团队或线下就医</strong>化疗期间发热或饮水困难需尽快评估。若伴呼吸困难、意识异常等紧急情况，请拨打 120。不要等待本页或线上回复。</div>':'';}
  function person(){return '<div class="app-avatar"><div class="round-avatar">林</div><div><p>林女士 <span class="small muted">· 示例患者</span></p><small>化疗后第 6 天 · 第 1 个周期</small></div></div>';}
  function reportControl(){return state.report?`<div class="file-row">${U.icon('files')}<div>血常规报告示例<small>患者自主补充 · 待医生核对</small></div><button data-action="view-report">查看</button></div>`:U.button(U.icon('upload')+'补充一份报告示例（可选）','add-report','secondary');}
  function summary(){return `<dl class="summary-grid"><dt>当前变化</dt><dd>${U.esc(answer('symptom')?.label||'尚未提供')}</dd><dt>出现时间</dt><dd>${U.esc(answer('onset')?.label||(answer('symptom')?.value==='none'?'未上报不适，未追问起始时间':'尚未提供'))}</dd><dt>饮水进食</dt><dd>${U.esc(answer('intake')?.label||'尚未提供')}</dd><dt>合并用药</dt><dd>${U.esc(answer('medicine')?.label||'尚未提供')}</dd><dt>补充资料</dt><dd>${state.report?'血常规报告示例 1 份':'本轮未补充报告'}</dd></dl>`;}
  const scheduleLabel=()=>state.cadence==='daily'?'每日 1 次 · 09:00':'每日 2 次 · 09:00 / 19:00';
  function scheduleCard(){return `<details class="app-card schedule-card" data-schedule><summary>${U.icon('calendar')}医生确认的随访计划</summary><p class="schedule-summary">${scheduleLabel()} · 化疗后第 1 周（示例）</p><p>采集任务：症状变化、饮水进食、合并用药；患者可补充照片与报告。异常信息交由团队核实。</p>${state.phase==='home'?`<label class="form-field">随访频次<select data-field="draftCadence" data-focus="draftCadence"><option value="daily" ${state.draftCadence==='daily'?'selected':''}>每日 1 次 · 09:00</option><option value="twice" ${state.draftCadence==='twice'?'selected':''}>每日 2 次 · 09:00 / 19:00</option></select></label>${U.button('确认计划并同步患者任务','save-schedule','secondary')}`:'<p class="meta-line">本轮随访已开始，保留当时确认的计划。</p>'}${state.scheduleSaved?'<div class="app-message">已同步患者端，本次展示 09:00 的随访任务。</div>':''}</details>`;}
  function patient(){
    const head=U.appHeader('橙欣健康 Cx','AI 随访助手 · 演示');
    if(state.phase==='home')return `${head}<h3>林女士，早上好。<br>今天的随访已安排。</h3><p class="app-subtitle">化疗后第 6 天 · 按团队确认的计划完成记录。</p><div class="day-picker" aria-label="治疗日历示意"><span class="day-pill">周五<b>D2</b></span><span class="day-pill">周六<b>D3</b></span><span class="day-pill">周日<b>D4</b></span><span class="day-pill">周一<b>D5</b></span><span class="day-pill today">今天<b>D6</b></span></div><div class="app-card accent-card"><div class="card-title">${U.icon('sun')}09:00 随访任务</div><p>已按示例计划生成任务。说说今天的感受，核对后回传团队。</p><div class="meta-line">医生确认：${scheduleLabel()}${state.cadence==='twice'?' · 下一次 19:00':''}</div>${U.button('开始今日随访','start')}</div><div class="app-card"><div class="card-title">${U.icon('calendar')}今天的 3 件事</div><div class="task-row">${U.icon('dot')}<div>说说身体感受<small>回答今日随访问询</small></div><span class="task-state">待完成</span></div><div class="task-row">${U.icon('dot')}<div>核对健康总结<small>确认有没有漏记或记错</small></div><span class="task-state">待完成</span></div><div class="task-row">${U.icon('dot')}<div>回传管理团队<small>让医生看到本次变化</small></div><span class="task-state">待完成</span></div></div><p class="small muted" style="margin-top:15px">有紧急不适请及时就医；线上服务不替代急诊。</p>`;
    if(state.phase==='chat'){
      const qs=questions(),q=qs[state.answers.length];
      return `${head}<h3>慢慢说，<br>我帮你整理。</h3><div class="progress-row"><span>今日问询</span><span>${state.answers.length} / ${qs.length} 已回答</span></div><div class="progress-track"><div style="width:${state.answers.length/qs.length*100}%"></div></div>${alertBox()}<div class="chat-log">${state.answers.map(a=>`<div class="bubble assistant"><small>AI 随访助手 · 预设对话</small>${U.esc(a.question)}</div><div class="bubble patient">${U.esc(a.label)}</div>`).join('')}</div><div id="current-question" tabindex="-1" style="margin-top:18px"><div class="bubble assistant"><small>AI 随访助手 · 预设对话</small>${U.esc(q.question)}</div><div class="choice-list">${q.options.map(o=>`<button class="choice" data-answer="${o.value}">${U.esc(o.label)}</button>`).join('')}</div></div><button class="plain-button" data-action="restart-answers">${U.icon('back')}重新回答</button>`;
    }
    if(!state.submitted)return `${head}<h3>你的今日总结。</h3><p class="app-subtitle">AI 已按回答整理。请先核对，再回传团队。</p>${alertBox()}<div class="app-card"><div class="card-title">${U.icon('files')}健康记录草稿</div>${summary()}<div class="meta-line">来源：本轮患者回答 · 非诊断结论</div></div>${unknown()?'<div class="app-message warning"><strong>有信息待补充</strong>“说不清 / 记不清”保留为未知，不会自动写成无异常。</div>':''}${answer('medicine')?.value==='changed'?'<div class="app-message warning">新增或调整的药名、剂量与时间尚未核实，已列为团队待核对事项。</div>':''}${reportControl()}<button class="plain-button" data-action="restart-answers">${U.icon('back')}修改本次回答</button>${check('confirmed','<strong>我已核对以上内容，同意将本次记录回传给示例管理团队。</strong>',state.confirmed)}${U.button('确认并回传团队','submit','',!state.confirmed)}`;
    return `${head}<h3>${state.closed?'本次跟进已完成。':state.reevaluated?'复评反馈已送达。':state.handled?'团队已有跟进记录。':'今日反馈已送达。'}</h3>${person()}${!state.closed?alertBox():''}<div class="app-message"><strong>${state.closed?'医生已确认本次跟进闭环':state.handled?'已联系 · 继续跟进':risk()?'已生成优先核实待办':'已回传，等待团队查看'}</strong>${state.closed?'本次记录已留在时间线中，继续按团队约定随访。':state.handled?U.esc(state.plan):'健康总结和原始回答已同步给示例团队。'}</div><div class="progress-row"><span>本次 09:00 任务</span><span>3 / 3 已完成</span></div><div class="progress-track"><div style="width:100%"></div></div>${state.handled&&!state.reevaluated?`<div class="app-card accent-card"><div class="card-title">${U.icon('clock')}还有一次复评待办</div><p>${risk()?'请按团队沟通安排反馈评估结果。此处用虚构记录演示回传。':'请按团队约定反馈后续情况。此处用虚构记录演示回传。'}</p>${U.button('补充复评反馈示例','reevaluate')}</div>`:''}${state.reevaluated?`<div class="app-card"><h4>已补充复评记录</h4><p>${reevaluationText()}</p><div class="meta-line">${state.closed?'医生已核验':'待团队核验，未自动判为风险解除'}</div></div>`:''}<div class="app-card"><div class="card-title">${U.icon('files')}本次健康总结</div>${summary()}</div>${U.button('切换医生端，看看如何跟进','to-doctor','secondary')}`;
  }
  function reevaluationText(){return risk()?'患者反馈：已联系治疗团队并完成线下评估，后续按医嘱执行。具体情况仍需医生核对。（虚构复评示例）':'患者反馈：目前没有新增变化，后续继续按团队约定记录。（虚构复评示例）';}
  function timeline(){return `<ol class="step-list"><li class="done">医生确认计划，系统生成任务<small>${scheduleLabel()} · 本次 09:00 随访</small></li><li class="done">患者完成本轮问询<small>保留逐条问题与原始回答</small></li><li class="done">患者核对并回传<small>${state.report?'同时补充 1 份报告示例':'本次未补充附件'}</small></li><li class="${state.handled?'done':'active'}">团队核实与联系<small>${state.handled?U.esc(state.plan):'等待团队接手'}</small></li>${state.handled?`<li class="${state.reevaluated?'done':'active'}">患者复评反馈<small>${state.reevaluated?'示例反馈已补充':'仍有待办，尚未完成'}</small></li>`:''}<li class="${state.closed?'done':state.reevaluated?'active':''}">医生确认本次闭环<small>${state.closed?'已人工核验复评记录':'未自动解除风险或作出诊断'}</small></li></ol>`;}
  function doctor(){
    const head=U.appHeader('暖欣健康 Dx','随访工作台 · 演示');
    if(!state.submitted)return `${head}<h3>日常按计划运行，<br>异常由团队接手。</h3><p class="app-subtitle">患者核对并回传后，团队才能看到本轮记录。</p>${scheduleCard()}<div class="team-counts"><div><strong>0</strong>本轮待处理</div><div><strong>0</strong>本轮待复评</div></div><div class="patient-row"><div class="round-avatar">林</div><div><strong>林女士</strong><small>化疗后第 6 天 · 示例患者</small></div>${U.badge('待回传')}</div><div class="empty-state"><div class="empty-icon">${U.icon('message')}</div><h4>等待今天的反馈</h4><p>可先展开上方计划，确认频次，再到患者端完成问询与回传。选择“发热”体验优先核实与复评。</p></div>${U.button('切换患者端，完成随访','to-patient','secondary')}`;
    const pending=state.closed?0:!state.handled||state.reevaluated?1:0;
    const waiting=state.handled&&!state.closed&&!state.reevaluated?1:0;
    const status=state.closed?'本次已闭环':state.reevaluated?'复评待核验':state.handled?'待复评':risk()?'优先核实':unknown()?'信息待确认':'待常规复核';
    let content='';
    if(state.doctorTab==='original')content=`<div class="chat-log">${state.answers.map(a=>`<div class="bubble assistant"><small>原始问询</small>${U.esc(a.question)}</div><div class="bubble patient">${U.esc(a.label)}</div>`).join('')}</div>${state.report?`<div class="file-row">${U.icon('files')}<div>血常规报告示例<small>患者自主补充</small></div><button data-action="view-report">查看</button></div>`:''}${state.reevaluated?`<div class="app-card"><h4>复评原文</h4><p>${reevaluationText()}</p></div>`:''}`;
    else if(state.doctorTab==='timeline')content=timeline();
    else content=`<div class="app-card"><div class="card-title">${U.icon('files')}AI 随访摘要 · 待团队核实</div>${summary()}<div class="meta-line">来源：本轮患者自述 · 尚需人工核实</div></div>${risk()?'<div class="app-message danger"><strong>优先核实的原因</strong>患者自述发热或饮水困难，需要团队尽快核对。此提示不等于已确诊，也未自动作 AE 分级。</div>':unknown()?'<div class="app-message warning"><strong>仍有未知信息</strong>请核实患者记不清的内容，未将缺失回答转换为“无”。</div>':'<div class="app-message"><strong>已整理，待人工复核</strong>本轮记录不代表对患者整体健康状况的判断。</div>'}${answer('medicine')?.value==='changed'?'<div class="app-message warning">待核对：新增 / 调整药物的名称、剂量与时间。</div>':''}`;
    return `${head}<h3>本轮随访工作台</h3>${scheduleCard()}<div class="team-counts"><div><strong>${pending}</strong>待处理 / 待核验</div><div><strong>${waiting}</strong>等待患者复评</div></div><div class="patient-row"><div class="round-avatar">林</div><div><strong>林女士</strong><small>本次已回传 · 虚构患者</small></div>${U.badge(status,state.closed?'ok':risk()?'no':'warn')}</div><div class="small-tabs" role="group" aria-label="随访记录视图">${[['summary','AI 摘要'],['original','原始记录'],['timeline','纵向病程']].map(([id,label])=>`<button data-tab="${id}" aria-pressed="${state.doctorTab===id}" data-focus="tab-${id}">${label}</button>`).join('')}</div>${content}${state.doctorTab==='summary'?actions():''}${U.button('导出本轮随访记录 JSON','export','neutral')}`;
  }
  function actions(){
    if(state.closed)return '<div class="app-message"><strong>本次跟进已闭环</strong>保留原始问询、团队处理与复评依据，患者端已同步。后续计划不自动变更。</div>';
    if(!state.handled)return `<label class="form-field">团队跟进记录（预设演示）<select data-field="plan" data-focus="plan"><option value="">选择已完成的跟进</option>${(risk()?['已电话联系，安排及时线下评估并等待反馈（演示）','已转交主管医生，并设置后续跟进（演示）']:['已核对记录，继续按约定随访并安排复评（演示）','已联系患者，补充核对症状与用药情况（演示）']).map(p=>`<option ${state.plan===p?'selected':''}>${p}</option>`).join('')}</select></label>${U.button('保存跟进记录，建立复评待办','handle','',!state.plan)}<p class="small muted" style="margin-top:12px">记录“已联系”后仍保留复评任务，不会自动标记问题已解决。</p>`;
    if(!state.reevaluated)return `<div class="app-message warning"><strong>已联系，等待复评反馈</strong>${U.esc(state.plan)}<br>患者端已有复评任务，当前尚未闭环。</div>${U.button('切换患者端，补充复评反馈','to-patient','secondary')}`;
    return `<div class="app-card accent-card"><h4>复评记录已到达</h4><p>${reevaluationText()}</p></div>${check('verified','<strong>已人工核对复评记录及必要的评估依据（模拟）</strong>',state.verified)}${U.button('确认本次跟进已闭环（演示）','close-case','',!state.verified)}<p class="small muted" style="margin-top:12px">这是本次管理任务的结束，不代表疾病治愈或停止后续治疗。</p>`;
  }
  function guide(){
    if(state.closed)return '<strong>本轮已闭环：</strong>患者回传 → 团队跟进 → 患者复评 → 医生核验。可重置体验另一条回答分支。';
    if(state.reevaluated)return '<strong>复评已回传：</strong>在医生端核验反馈后，确认本次跟进闭环。';
    if(state.handled)return '<strong>已联系不等于已解决：</strong>患者端新增复评任务，补充反馈后再由医生确认。';
    if(state.submitted)return '<strong>切换医生端：</strong>查看摘要和原始记录，选择跟进方式，生成复评待办。';
    if(state.phase==='review')return '<strong>患者核对：</strong>可以重新回答或补充报告，确认后再回传给管理团队。';
    if(state.phase==='chat')return '<strong>不同回答，不同路径：</strong>AI 追问出现时间、饮水进食与用药；紧急信号会立即显示求助提示。';
    return '<strong>先看看医生端的随访计划：</strong>可调整频次并同步患者任务，再从患者端完成本次问询。';
  }
  function render(focus){const opened=!!document.querySelector('[data-schedule][open]');U.mount(patient(),doctor(),{focus,guide:guide(),scenario:state.scenario,progress:state.submitted?(state.reevaluated||state.closed?3:2):state.phase==='review'?1:0});if(opened){const panel=document.querySelector('[data-schedule]');if(panel)panel.open=true;}}
  function focusQuestion(){const q=document.getElementById('current-question');if(!q)return;const view=document.getElementById('patient-view').parentElement;view.scrollTop+=q.getBoundingClientRect().top-view.getBoundingClientRect().top-12;q.focus({preventScroll:true});}
  document.addEventListener('change',e=>{
    const field=e.target.dataset.field;if(!['confirmed','plan','verified','draftCadence'].includes(field))return;
    state[field]=e.target.type==='checkbox'?e.target.checked:e.target.value;if(field==='draftCadence')state.scheduleSaved=false;render();
  });
  document.addEventListener('click',e=>{
    const scenario=e.target.closest('[data-scenario]');
    if(scenario){
      const key=scenario.dataset.scenario;if(!['start','nausea','fever','unknown'].includes(key))return;
      state=initial();state.scenario=key;
      if(key!=='start'){
        state.phase='chat';const question=questions()[0];const option=question.options.find(item=>item.value===key);
        state.answers.push({id:question.id,question:question.question,...option});
      }
      render('patient');if(key!=='start')focusQuestion();
      U.toast(key==='fever'?'发热情景已开始；已显示及时就医提示':key==='start'?'已从头开始':'已带入第一句示例回答，请继续问询');return;
    }
    const selected=e.target.closest('[data-answer]');
    if(selected&&state.phase==='chat'){
      const q=questions()[state.answers.length],option=q.options.find(o=>o.value===selected.dataset.answer);if(!option)return;
      state.answers.push({id:q.id,question:q.question,...option});
      if(state.answers.length>=questions().length){state.phase='review';render('patient');}
      else {render();focusQuestion();if(risk())U.toast('已显示及时就医提示，请勿等待线上回复');}
      return;
    }
    const tab=e.target.closest('[data-tab]');if(tab){state.doctorTab=tab.dataset.tab;render();return;}
    const control=e.target.closest('[data-action]');if(!control||control.disabled)return;
    switch(control.dataset.action){
      case 'reset':state=initial();render('patient');U.toast('已重置本轮随访演示');break;
      case 'save-schedule':if(state.phase==='home'&&['daily','twice'].includes(state.draftCadence)){state.cadence=state.draftCadence;state.scheduleSaved=true;render('doctor');U.toast('计划已确认，患者端任务已同步');}break;
      case 'start':state.phase='chat';render('patient');break;
      case 'restart-answers':if(!state.submitted){state.answers=[];state.confirmed=false;state.phase='chat';render('patient');U.toast('已清空本轮回答，请重新核对后提交');}break;
      case 'add-report':if(!state.submitted){state.report=true;state.confirmed=false;render('patient');U.toast('已补充示例报告，请重新核对总结');}break;
      case 'submit':if(state.phase==='review'&&state.confirmed&&!state.submitted){state.submitted=true;render('patient');U.toast('本次反馈已同步医生端');}break;
      case 'handle':if(state.submitted&&!state.handled&&state.plan){state.handled=true;render('doctor');U.toast('患者端已有跟进记录和复评任务');}break;
      case 'reevaluate':if(state.handled&&!state.reevaluated){state.reevaluated=true;render('patient');U.toast('复评示例已回传，等待医生核验');}break;
      case 'close-case':if(state.reevaluated&&state.verified&&!state.closed){state.closed=true;render('doctor');U.toast('本次跟进已闭环，患者端已同步');}break;
      case 'to-patient':U.setRole('patient',true);break;
      case 'to-doctor':U.setRole('doctor',true);break;
      case 'view-report':U.showDialog('血常规报告 · 虚构示例','<p>此资料仅用于演示“报告与患者反馈一起回传”，不含真实患者信息，也不由 AI 自动解释为诊断。</p><dl class="report-table"><dt>报告日期</dt><dd>2026.12.07</dd><dt>白细胞</dt><dd>3.2 × 10⁹/L</dd><dt>中性粒细胞</dt><dd>1.8 × 10⁹/L</dd><dt>血红蛋白</dt><dd>118 g/L</dd><dt>血小板</dt><dd>172 × 10⁹/L</dd><dt>来源</dt><dd>患者补充的示例报告</dd></dl><p>医生需结合本院参考区间、近期趋势及临床情况核对，本页不提供治疗调整建议。</p>');break;
      case 'export':if(state.submitted)U.download('senz-followup-demo.json',{schema:'senz.followup-demo.v1',simulated:true,patient:'虚构患者：林女士',context:'化疗后第 6 天',followupSchedule:{frequency:state.cadence,display:scheduleLabel(),currentTask:'09:00',simulated:true},patientConfirmed:state.confirmed,rawAnswers:state.answers,report:state.report?'虚构血常规报告':null,priority:risk()?'优先核实':unknown()?'信息待确认':'常规复核',diagnosis:null,aeGrade:null,teamPlan:state.plan||null,followupFeedback:state.reevaluated?reevaluationText():null,manuallyVerified:state.verified,status:state.closed?'本次已闭环':state.reevaluated?'复评待核验':state.handled?'等待复评':'等待团队处理'});break;
    }
  });
  render();
})();
