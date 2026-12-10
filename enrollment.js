(() => {
  'use strict';
  const U=window.ProductUI;
  const initial=()=>({stage:'prepare',scenario:'start',consent:false,loaded:false,requested:false,supplemented:false,project:null,pathology:false,clinical:false,piConsent:false,piChecks:false,reason:'',history:[]});
  let state=initial();
  const check=(id,text,checked)=>`<label class="app-check"><input type="checkbox" data-field="${id}" data-focus="${id}" ${checked?'checked':''}><span>${text}</span></label>`;
  const person=()=>`<div class="app-avatar"><div class="round-avatar">林</div><div><p>林女士 <span class="muted small">· 示例患者</span></p><small>46 岁 · 乳腺疾病 · 虚构资料</small></div></div>`;
  function files(){return `<div class="file-list"><div class="file-row">${U.icon('files')}<div>两次病理报告<small>2026.10.09 / 11.18 · 示例</small></div><button data-action="report-pathology">查看</button></div><div class="file-row">${U.icon('files')}<div>诊疗记录<small>2026.11.20 · 示例</small></div><button data-action="report-clinical">查看</button></div>${state.supplemented?`<div class="file-row">${U.icon('files')}<div>补充治疗记录<small>末次用药 2026.11.17 · 示例</small></div><button data-action="report-treatment">查看</button></div>`:''}</div>`;}
  function patient(){
    const head=U.appHeader('研究协作','患者端 · 演示');
    if(state.stage==='prepare')return `${head}<h3>带上资料，<br>看看研究机会。</h3><p class="app-subtitle">把报告交给指定研究团队，由团队判断是否适合进一步筛选。</p>${person()}<div class="app-card"><div class="card-title">${U.icon('files')}先准备这些资料</div><p>病理报告、近期检查、诊疗与用药记录。演示已准备好一份虚构资料包。</p></div>${state.loaded?files()+U.badge('示例资料已就绪','ok'):U.button(U.icon('upload')+'载入示例资料','load','secondary')}${check('consent','<strong>同意向示例研究团队提供本次演示资料</strong><br>用于研究初筛；可在正式入组前选择不参与。此勾选仅模拟资料授权，不是研究知情同意。',state.consent)}${U.button('提交资料，开始 AI 初筛','screen','',!state.loaded||!state.consent)}<p class="small muted" style="margin-top:12px">不用上传文件，全程仅使用虚构数据。</p>`;
    if(state.stage==='enrolled'||state.stage==='declined')return `${head}<h3>${state.stage==='enrolled'?'研究团队已确认。':'本次筛选已结束。'}</h3>${person()}<div class="app-message ${state.stage==='declined'?'warning':''}"><strong>${state.stage==='enrolled'?'已入组 · PI 确认的演示结果':'未入组 · 演示结果'}</strong>${state.stage==='enrolled'?'示例知情同意与检查已核验。后续安排由研究团队确认。':U.esc(state.reason)}</div><ol class="step-list"><li class="done">资料提交与补充<small>已记录本次资料及来源</small></li><li class="done">团队逐项审核<small>医生 / CRC 完成模拟复核</small></li><li class="done">PI 最终判定<small>${state.stage==='enrolled'?'进入后续研究管理':'本次筛选终止，保留原因'}</small></li></ol>${state.stage==='enrolled'?'<a class="app-button secondary" href="followup.html">体验入组后的智能随访 →</a>':''}${U.button('查看团队审核记录','to-doctor','neutral')}`;
    return `${head}<h3>${state.stage==='pi'?'研究团队正在审核。':state.requested&&!state.supplemented?'还有一份资料待补。':'资料已收到。'}</h3>${person()}<div class="app-message"><strong>${state.stage==='pi'?'拟入组审核已提交':state.supplemented?'补充资料已同步':'AI 辅助初筛已完成'}</strong>${state.stage==='pi'?'还需核验知情同意和研究检查，等待 PI 最终判定。':'初筛结果不等于正式入组，研究团队会核对条件和原始资料。'}</div>${state.requested&&!state.supplemented?`<div class="app-card accent-card"><div class="card-title">${U.icon('message')}研究团队请你补充</div><p>请补充最近治疗的起止时间、方案记录及末次用药日期，便于核验既往治疗与洗脱期。</p><div class="meta-line">示例任务 · 尚未提交</div>${U.button('补充治疗记录示例并重新核验','supplement')}</div>`:''}${files()}<ol class="step-list"><li class="done">资料授权与提交<small>已提供给示例研究团队</small></li><li class="${state.stage==='pi'?'done':'active'}">研究团队复核<small>${state.supplemented?'补充资料已到达，等待团队核验':state.requested?'等待补充治疗记录':'查看候选与待确认条件'}</small></li><li class="${state.stage==='pi'?'active':''}">知情同意与 PI 判定<small>完成必要检查后，由 PI 决定</small></li></ol>${U.button('切换医生端，查看协作进度','to-doctor','secondary')}`;
  }
  function rules(){
    return [
      {title:'年龄范围',status:'符合',kind:'ok',text:'演示条件：18–75 岁。',quote:'“年龄 46 岁。”',source:'诊疗记录 · 2026.11.20 · 基本信息'},
      {title:'病理类型',status:'符合',kind:'ok',text:'演示条件：病理确认为浸润性乳腺癌。',quote:'“浸润性乳腺癌。”',source:'病理报告 · 2026.11.18 · 第 1 页'},
      {title:'HR / HER2 状态',status:state.pathology?'已人工核对':'冲突待确认',kind:state.pathology?'ok':'warn',text:state.pathology?'演示复核：已核实标本与复核报告，以团队确认结果为准。':'演示条件：HR 阳性、HER2 阴性。不同时间记录不能自动覆盖。',quote:'10.09：HER2 3+；11.18：HER2 0、HR 阳性。',source:'两次病理资料 · 须核对标本、日期与最终报告'},
      {title:'既往治疗与分期',status:state.clinical?'已人工核对':'待确认',kind:state.clinical?'ok':'warn',text:'演示条件：既往 1 线全身治疗，病期符合项目要求。',quote:state.supplemented?'补充记录含一线方案 A 及治疗起止日期，分期须由团队核实。':'诊疗记录有方案名，但线次与分期字段不完整。',source:state.supplemented?'诊疗记录 + 补充治疗记录':'诊疗记录 · 2026.11.20'},
      {title:'器官功能与排除项',status:state.clinical?'已人工核对':'待确认',kind:state.clinical?'ok':'warn',text:'排除条件与阈值必须按当前研究方案逐项核实。',quote:'须核对最新检验结果及方案要求，AI 不代作临床判定。',source:'原始检验与研究方案 · 人工复核环节'},
      {title:'末次用药与洗脱期',status:state.supplemented?'有支持证据':'待补充',kind:state.supplemented?'ok':'warn',text:'演示条件：截至 2026.12.08，末次用药间隔至少 14 天。实际按方案与药物要求核验。',quote:state.supplemented?'“末次用药 2026.11.17。”间隔 21 天，仍需团队确认。':'未提供末次用药日期，不能据此判为符合。',source:state.supplemented?'补充治疗记录 · 用药记录字段':'缺少原始资料'}
    ];
  }
  function ruleMarkup(){return rules().map((r,i)=>`<details class="rule" data-rule="r${i}"><summary>${r.title}${U.badge(r.status,r.kind)}</summary><p>${r.text}</p><blockquote>${r.quote}<small>${r.source}</small></blockquote></details>`).join('');}
  function doctor(){
    const head=U.appHeader('研究工作台','医生 / CRC / PI · 演示');
    if(state.stage==='prepare')return `${head}<h3>这位患者，<br>还有哪些研究机会？</h3><p class="app-subtitle">AI 先整理关键字段与治疗经过。打开候选研究的明细，逐条核对依据，再由研究团队依方案决定。</p><div class="empty-state"><div class="empty-icon">${U.icon('scan')}</div><h4>等待患者提交资料</h4><p>先在患者端载入示例资料并完成授权。提交后，这里会出现同一位患者的多项目初筛结果。</p></div>${U.button('从患者端开始体验','to-patient','secondary')}<div class="app-card"><div class="card-title">${U.icon('shield')}人工复核，始终在场</div><p>AI 只发现候选，不自动入组。研究规则、例外与最终结论均由专业团队核验。</p></div>`;
    if(state.stage==='pi')return `${head}<h3>PI 最终判定</h3><p class="app-subtitle">研究 A · 虚构研究<br>拟入组审核已提交，完成前置核验后再作出决定。</p>${person()}<div class="app-card"><div class="card-title">${U.icon('check')}医生 / CRC 审核记录</div><p>病理冲突、治疗线次、排除项与洗脱期已完成演示复核。</p></div>${check('piConsent','<strong>已核验知情同意记录（模拟）</strong><br>实际流程须由 PI 主导，患者自愿参与。',state.piConsent)}${check('piChecks','<strong>已核验方案要求的检查（模拟）</strong><br>此处仅用于展示流程门槛。',state.piChecks)}${U.button('PI 确认入组（演示）','enroll','',!state.piConsent||!state.piChecks)}<label class="form-field">不予入组 / 终止原因<select data-field="reason" data-focus="reason"><option value="">选择原因</option><option ${state.reason==='综合核验后不符合研究要求（示例）'?'selected':''}>综合核验后不符合研究要求（示例）</option><option ${state.reason==='患者选择不参与（示例）'?'selected':''}>患者选择不参与（示例）</option></select></label>${U.button('记录原因并结束筛选','decline','danger',!state.reason)}<p class="small muted" style="margin-top:15px">任一方向的判定都会同步到患者端。</p>`;
    if(state.stage==='enrolled'||state.stage==='declined')return `${head}<h3>审核记录已留存。</h3>${person()}<div class="app-message ${state.stage==='declined'?'warning':''}"><strong>${state.stage==='enrolled'?'PI 已确认入组 · 演示':'筛选已终止 · 演示'}</strong>${state.stage==='enrolled'?'前置核验与审核结果均已记录。':U.esc(state.reason)}</div><ol class="step-list">${state.history.map(item=>`<li class="done">${U.esc(item)}<small>本次演示记录</small></li>`).join('')}</ol>${U.button('导出本次审核摘要 JSON','export','secondary')}${U.button('查看患者端结果','to-patient','neutral')}`;
    if(!state.project)return `${head}<h3>多研究预筛，<br>先看依据。</h3>${person()}<div class="app-message warning"><strong>初筛仅作候选推荐</strong>3 个虚构项目 · 1 个待进一步核验，2 个存在不符合项。点击项目查看依据。</div>${[
      ['A','研究 A','候选 · 待核实','warn','HR 阳性 / HER2 阴性人群','有证据冲突与缺项，需人工核验'],
      ['B','研究 B','不符合','no','年龄限定 18–40 岁','年龄 46 岁，不满足示例纳入条件'],
      ['C','研究 C','不符合','no','既往未接受全身治疗','诊疗记录存在既往全身治疗']
    ].map(([id,name,status,kind,desc,why])=>`<button class="project-button" data-project="${id}"><div class="project-heading"><strong>${name}</strong>${U.badge(status,kind)}</div><p>${desc}</p><small>${why} →</small></button>`).join('')}<p class="small muted" style="margin-top:16px">项目与规则均为交互示例，不对应真实临床试验。</p>`;
    if(state.project!=='A')return `${head}<button class="back-button" data-action="project-list">${U.icon('back')}全部项目</button><h3>研究 ${state.project}</h3><p class="app-subtitle">逐条核对示例条件，保留不匹配的依据。</p><div class="app-message danger"><strong>存在不符合项</strong>${state.project==='B'?'示例纳入年龄为 18–40 岁，患者记录为 46 岁。':'示例要求既往未接受全身治疗，诊疗记录载有既往全身治疗。'}</div><details class="rule" open><summary>查看原始依据${U.badge('不符合','no')}</summary><blockquote>${state.project==='B'?'“年龄 46 岁。”':'“患者既往接受方案 A 全身治疗。”'}<small>诊疗记录 · 2026.11.20 · 虚构资料</small></blockquote></details><p class="small muted" style="margin-top:20px">以上为 AI 初筛提示。实际仍需研究团队核实原始资料与研究方案。</p>${U.button('返回并核验研究 A','open-a','secondary')}`;
    return `${head}<button class="back-button" data-action="project-list">${U.icon('back')}全部项目</button><h3>研究 A · 入排标准明细</h3><p class="app-subtitle">规则版本 DEMO-1 · 结果仅供预筛。每条均可展开回查原文。<br>此示例不是医学或研究入组标准。</p>${ruleMarkup()}${!state.supplemented?`<div class="app-message warning"><strong>${state.requested?'补充任务已同步患者端':'缺项需要补证'}</strong>末次用药时间未知，不能视作符合。</div>${U.button(state.requested?'切换患者端，补充资料':'请患者补充治疗记录',state.requested?'to-patient':'request','secondary')}`:`<div class="app-message"><strong>补充资料已到达</strong>末次用药日期及治疗记录已重新关联到条件。</div>${check('pathology','<strong>已人工核对病理冲突与最终受体状态（模拟）</strong>',state.pathology)}${check('clinical','<strong>已人工核对分期、治疗及所有排除项（模拟）</strong>',state.clinical)}${U.button('提交拟入组审核，交由 PI 判定','submit-review','',!state.pathology||!state.clinical)}`}<p class="small muted" style="margin-top:14px">CRC 追补资料，医生核实关键条件；正式筛选与入组由研究者依方案决定。</p>`;
  }
  function guide(){
    if(state.stage==='prepare')return '<strong>从患者端开始：</strong>载入示例资料 → 勾选资料授权 → 提交初筛。';
    if(state.stage==='pi')return '<strong>继续 PI 审核：</strong>核验两项前置条件后确认入组，或选择原因结束筛选。';
    if(['enrolled','declined'].includes(state.stage))return '<strong>本轮已完成：</strong>患者端结果与医生端审核记录保持一致，可导出摘要或重新体验。';
    if(state.supplemented)return '<strong>补充已同步：</strong>在医生端展开条件，完成模拟人工复核，进入 PI 审核。';
    if(state.requested)return '<strong>任务已送达：</strong>在患者端补充治疗记录示例，医生端将更新洗脱期依据。';
    return '<strong>接着试试医生端：</strong>打开研究 A → 展开冲突证据 → 请患者补充治疗记录。';
  }
  function render(focus){
    const open=[...document.querySelectorAll('details[data-rule][open]')].map(el=>el.dataset.rule);
    U.mount(patient(),doctor(),{focus,guide:guide(),scenario:state.scenario,progress:state.stage==='prepare'?0:state.stage==='pi'||state.stage==='enrolled'||state.stage==='declined'?3:state.requested||state.supplemented?2:1});
    open.forEach(id=>{const el=document.querySelector(`[data-rule="${id}"]`);if(el)el.open=true;});
  }
  function record(event){state.history.push(event);}
  document.addEventListener('change',e=>{
    const f=e.target.dataset.field;if(!f||!(f in state))return;
    state[f]=e.target.type==='checkbox'?e.target.checked:e.target.value;render();
  });
  document.addEventListener('click',e=>{
    const scenario=e.target.closest('[data-scenario]');
    if(scenario){
      const key=scenario.dataset.scenario;if(!['start','evidence','exclusion'].includes(key))return;
      state=initial();state.scenario=key;
      if(key!=='start'){
        state.loaded=true;state.consent=true;state.stage='screened';state.project=key==='evidence'?'A':'B';
        record('预设情景：模拟资料授权、提交与 AI 初筛记录');
      }
      render(key==='start'?'patient':'doctor');
      document.getElementById('scenario-disclosure').textContent=key==='start'?'从患者授权与资料准备开始。':'已载入虚构情景快照；资料授权与初筛为预设演示记录，人工复核和 PI 判定仍需继续操作。';
      if(key==='evidence'){const detail=document.querySelector('[data-rule="r2"]');if(detail)detail.open=true;}
      U.toast(key==='start'?'已从头开始':'已载入预设情景，双端已同步');return;
    }
    const project=e.target.closest('[data-project]');if(project){state.project=project.dataset.project;render('doctor');return;}
    const control=e.target.closest('[data-action]');if(!control||control.disabled)return;
    switch(control.dataset.action){
      case 'reset':state=initial();render('patient');document.getElementById('scenario-disclosure')?.replaceChildren('已重置，从患者资料授权开始体验。');U.toast('已重置本轮入排演示');break;
      case 'load':state.loaded=true;render('patient');U.toast('已载入虚构资料包');break;
      case 'screen':if(state.loaded&&state.consent&&state.stage==='prepare'){state.stage='screened';record('患者授权并提交示例资料');record('AI 完成多项目初筛，保留冲突与缺项');render('patient');U.toast('初筛完成，医生端已同步');}break;
      case 'to-doctor':U.setRole('doctor',true);break;
      case 'to-patient':U.setRole('patient',true);break;
      case 'project-list':state.project=null;render('doctor');break;
      case 'open-a':state.project='A';render('doctor');break;
      case 'request':if(state.stage==='screened'&&!state.requested){state.requested=true;record('研究团队发起补充治疗记录任务');render('doctor');U.toast('补充任务已显示在患者端');}break;
      case 'supplement':if(state.requested&&!state.supplemented){state.supplemented=true;record('患者补充治疗记录，条件重新核验');render('patient');U.toast('补充已完成，医生端依据已更新');}break;
      case 'submit-review':if(state.supplemented&&state.pathology&&state.clinical&&state.stage==='screened'){state.stage='pi';record('医生 / CRC 完成模拟复核并提交 PI');render('doctor');}break;
      case 'enroll':if(state.stage==='pi'&&state.piConsent&&state.piChecks){state.stage='enrolled';record('PI 核验示例知情同意与研究检查');record('PI 确认入组（演示）');render('doctor');U.toast('演示入组结果已同步患者端');}break;
      case 'decline':if(state.stage==='pi'&&state.reason){state.stage='declined';record('PI 记录终止原因：'+state.reason);render('doctor');U.toast('筛选结果与原因已同步患者端');}break;
      case 'report-pathology':U.showDialog('病理资料 · 虚构示例','<p class="app-message warning">两次结果存在冲突。不能仅凭日期自动采用某一结果，须核对标本与复核报告。</p><dl class="report-table"><dt>2026.10.09</dt><dd>浸润性乳腺癌<br>HER2：3+</dd><dt>2026.11.18</dt><dd>浸润性乳腺癌<br>HR：阳性<br>HER2：0</dd><dt>来源</dt><dd>两份示例病理报告，第 1–2 页</dd></dl><p>以上内容为产品交互虚构，用于说明“保留冲突、交由人工核验”。</p>');break;
      case 'report-clinical':U.showDialog('诊疗记录 · 虚构示例','<dl class="report-table"><dt>记录日期</dt><dd>2026.11.20</dd><dt>基本信息</dt><dd>林女士，46 岁</dd><dt>病理记录</dt><dd>浸润性乳腺癌</dd><dt>治疗记录</dt><dd>既往接受方案 A 全身治疗</dd><dt>待补字段</dt><dd>分期、线次、起止日期与末次用药日期须核实</dd></dl><p>“方案 A”为演示代称，不代表具体治疗方案。</p>');break;
      case 'report-treatment':U.showDialog('补充治疗记录 · 虚构示例','<dl class="report-table"><dt>记录类型</dt><dd>治疗与用药记录</dd><dt>既往方案</dt><dd>一线方案 A（演示代称）</dd><dt>治疗起始</dt><dd>2026.08.18</dd><dt>末次用药</dt><dd>2026.11.17</dd><dt>核验日期</dt><dd>2026.12.08，间隔 21 天</dd></dl><p>14 天仅为虚构研究条件。真实洗脱期须按具体药物和研究方案要求核验。</p>');break;
      case 'export':U.download('senz-enrollment-demo.json',{schema:'senz.enrollment-demo.v1',simulated:true,patient:'虚构患者：林女士',study:'虚构研究 A',protocolVersion:'DEMO-1',result:state.stage,reason:state.reason||null,consent:{dataSharing:state.consent,researchConsentMockVerified:state.piConsent},criteria:rules(),history:state.history});break;
    }
  });
  render();
})();
