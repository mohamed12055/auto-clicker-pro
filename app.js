(() => {
  const $ = id => document.getElementById(id);
  const area = $('playArea'), list = $('targetList');
  let targets = [], timer = null, clicks = 0, targetIndex = 0, completed = 0, lang = 'ar';
  const i18n = {
    ar: {eyebrow:'أداة النقر الذكية',heroText:'تحكّم في النقرات المتكررة داخل مساحة العمل، واضبط السرعة وعدد النقرات بسهولة.',clicks:'النقرات المنفذة',targets:'نقاط النقر',status:'الحالة',stopped:'متوقف',running:'يعمل الآن',workspaceKicker:'مساحة العمل',workspaceTitle:'حدّد نقاط النقر',clear:'مسح النقاط',workspaceHint:'اضغط داخل المساحة لإضافة نقطة. هذه النقرات التجريبية تعمل داخل صفحة الموقع فقط.',tapToAdd:'اضغط هنا لإضافة نقطة',tapHint:'يمكنك إضافة أكثر من نقطة',preview:'معاينة مساحة النقر',targetList:'النقاط المضافة',noTargets:'لم تتم إضافة نقاط بعد',settingsKicker:'التحكم',settingsTitle:'إعدادات النقر',interval:'الفاصل بين النقرات (مللي ثانية)',intervalHint:'كلما قل الرقم زادت السرعة',repeat:'عدد مرات التكرار',unlimited:'0 = مستمر',repeatHint:'اتركها 0 للتشغيل المستمر',start:'ابدأ النقر',stop:'إيقاف',reset:'إعادة ضبط',ready:'جاهز للتشغيل. أضف نقطة واحدة على الأقل.',needTarget:'أضف نقطة واحدة على الأقل قبل التشغيل.',started:'بدأت المحاكاة داخل مساحة الموقع.',stoppedMsg:'تم إيقاف النقر.',finished:'اكتمل عدد النقرات المحدد.',invalid:'أدخل فاصلًا لا يقل عن 50 مللي ثانية.',iphoneKicker:'دليل iPhone',iphoneTitle:'استخدام ميزات iOS للتحكم خارج الموقع',iphoneText:'لا يستطيع موقع ويب النقر داخل الألعاب أو التطبيقات الأخرى. يمكنك تجربة ميزة Switch Control المدمجة في iOS لإعداد مفاتيح ووصفات تحكم وفق إمكانيات الجهاز.',step1:'افتح الإعدادات على iPhone.',step2:'انتقل إلى تسهيلات الاستخدام ثم التحكم بالتبديل (Switch Control).',step3:'راجع خيارات التبديلات والوصفات، وجرّبها بحذر داخل التطبيق المطلوب.',appleGuide:'دليل Apple الرسمي ↗',footerNote:'أداة ويب تجريبية — النقر داخل مساحة الموقع فقط',removed:'تم حذف النقطة',added:'تمت إضافة نقطة'},
    en: {eyebrow:'SMART AUTO TAP TOOL',heroText:'Control repeated taps inside the workspace. Set your speed and tap count with ease.',clicks:'TAPS EXECUTED',targets:'TAP TARGETS',status:'STATUS',stopped:'Stopped',running:'Running',workspaceKicker:'WORKSPACE',workspaceTitle:'Choose tap targets',clear:'Clear targets',workspaceHint:'Tap inside the area to add a target. Demo taps work only inside this webpage.',tapToAdd:'Tap here to add a target',tapHint:'You can add multiple targets',preview:'TAP AREA PREVIEW',targetList:'ADDED TARGETS',noTargets:'No targets added yet',settingsKicker:'CONTROL',settingsTitle:'Tap settings',interval:'Interval between taps (ms)',intervalHint:'Lower values mean faster taps',repeat:'Number of repetitions',unlimited:'0 = unlimited',repeatHint:'Set to 0 for continuous tapping',start:'Start tapping',stop:'Stop',reset:'Reset',ready:'Ready. Add at least one target.',needTarget:'Add at least one target before starting.',started:'Simulation started inside this webpage.',stoppedMsg:'Tapping stopped.',finished:'The selected tap count is complete.',invalid:'Enter an interval of at least 50 ms.',iphoneKicker:'iPHONE GUIDE',iphoneTitle:'Use iOS features outside this website',iphoneText:'A website cannot tap inside other apps or games. You can explore iOS Switch Control to configure switches and recipes within the capabilities of your device.',step1:'Open Settings on your iPhone.',step2:'Go to Accessibility, then Switch Control.',step3:'Review Switches and Recipes, and test carefully in the desired app.',appleGuide:'Official Apple guide ↗',footerNote:'Web demo — tapping is limited to this webpage',removed:'Target removed',added:'Target added'}
  };
  const t = key => i18n[lang][key] || key;
  function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1900)}
  function render(){
    area.querySelectorAll('.target-dot').forEach(dot=>dot.remove());
    $('targetCount').textContent=targets.length;
    $('clickCount').textContent=clicks.toLocaleString();
    $('areaPlaceholder').style.display=targets.length?'none':'flex';
    list.innerHTML='';
    if(!targets.length){const span=document.createElement('span');span.className='empty';span.textContent=t('noTargets');list.append(span)}
    targets.forEach((p,i)=>{
      const dot=document.createElement('span');dot.className='target-dot';dot.style.left=p.x+'%';dot.style.top=p.y+'%';dot.textContent=i+1;area.append(dot);
      const chip=document.createElement('span');chip.className='target-chip';chip.textContent=`${lang==='ar'?'نقطة':'Point'} ${i+1} · ${Math.round(p.x)}%, ${Math.round(p.y)}%`;
      const del=document.createElement('button');del.type='button';del.textContent='×';del.setAttribute('aria-label',lang==='ar'?'حذف النقطة':'Remove target');del.addEventListener('click',()=>{targets.splice(i,1);render();toast(t('removed'))});chip.append(del);list.append(chip);
    });
  }
  function stop(message='stoppedMsg'){
    if(timer)clearInterval(timer);timer=null;
    $('startBtn').disabled=false;$('stopBtn').disabled=true;
    $('statusText').textContent=t('stopped');$('statusText').className='status-idle';
    $('runMessage').textContent=t(message);
  }
  function runOne(){
    if(!targets.length)return;
    const p=targets[targetIndex%targets.length];targetIndex++;
    const dots=area.querySelectorAll('.target-dot');const dot=dots[(targetIndex-1)%targets.length];
    if(dot){dot.classList.remove('pulse');void dot.offsetWidth;dot.classList.add('pulse')}
    // A safe in-page demo event: it never dispatches clicks to other apps or system UI.
    area.dispatchEvent(new CustomEvent('autoclick:tap',{detail:{x:p.x,y:p.y,index:targetIndex}}));
    clicks++;completed++;$('clickCount').textContent=clicks.toLocaleString();
    const limit=Math.max(0,Number($('repeat').value)||0);
    if(limit>0&&completed>=limit)stop('finished');
  }
  area.addEventListener('click',e=>{
    if(timer)return;
    const r=area.getBoundingClientRect();
    targets.push({x:Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)),y:Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100))});
    render();toast(t('added'));
  });
  $('startBtn').addEventListener('click',()=>{
    if(!targets.length){toast(t('needTarget'));$('runMessage').textContent=t('needTarget');return}
    const interval=Math.max(0,Number($('interval').value)||0);
    if(interval<50){toast(t('invalid'));return}
    completed=0;targetIndex=0;
    $('startBtn').disabled=true;$('stopBtn').disabled=false;
    $('statusText').textContent=t('running');$('statusText').className='status-running';
    $('runMessage').textContent=t('started');
    runOne();if(timer===null&&Number($('repeat').value)>0&&completed>=Number($('repeat').value))return;
    timer=setInterval(runOne,interval);
  });
  $('stopBtn').addEventListener('click',()=>stop());
  $('clearTargets').addEventListener('click',()=>{stop();targets=[];render()});
  $('resetBtn').addEventListener('click',()=>{stop();clicks=0;completed=0;targetIndex=0;$('clickCount').textContent='0';render();$('runMessage').textContent=t('ready')});
  $('langBtn').addEventListener('click',()=>{
    lang=lang==='ar'?'en':'ar';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;el.textContent=t(key)});
    $('langBtn').textContent=lang==='ar'?'EN':'عربي';render();
    $('statusText').textContent=timer?t('running'):t('stopped');
  });
  $('themeBtn').addEventListener('click',()=>document.body.classList.toggle('light'));
  $('year').textContent=new Date().getFullYear();
  render();
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')){
    window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
  }
})();