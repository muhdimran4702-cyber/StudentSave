const $ = (id) => document.getElementById(id);
const STORE = "studentsave_v1_data";
const today = () => new Date().toISOString().slice(0,10);
const monthKey = (d) => (d || "").slice(0,7);
const money = (n) => new Intl.NumberFormat("en-MY",{style:"currency",currency:"MYR"}).format(Number(n)||0);
const uid = () => Math.random().toString(36).slice(2,10);
const categories = {
  income:["Scholarship","PTPTN","Allowance","Parents","Part-time","Freelance","Others"],
  expense:["Food & Drinks","Transportation","Education","Personal Shopping","Accommodation","Entertainment","Health & Care","Others"]
};
const translations = {
  en:{tagline:"Save Smart. Spend Wisely.",welcome:"WELCOME BACK",overview:"Your money overview",totalBalance:"TOTAL BALANCE",availableMoney:"Available money",addIncome:"Add income",addExpense:"Add expense",incomeThisMonth:"Income this month",expensesThisMonth:"Expenses this month",totalSavings:"Total savings",budgetRemaining:"Budget remaining",yourPlan:"YOUR PLAN",savingsGoals:"Savings goals",viewAll:"View all →",latestActivity:"LATEST ACTIVITY",recentTransactions:"Recent transactions",seeAll:"See all →",moneyMovement:"MONEY MOVEMENT",transactions:"Transactions",transactionsDesc:"Keep track of every ringgit.",searchTransactions:"Search transactions...",all:"All",income:"Income",expense:"Expense",buildYourFuture:"BUILD YOUR FUTURE",savings:"Savings",savingsDesc:"Small steps today, bigger goals tomorrow.",savedAcrossGoals:"Saved across your goals",yourGoals:"Your goals",newGoal:"New goal",savingTip:"Saving tip",savingTipText:"Give every savings goal a name and a deadline. A clear target makes it easier to stay motivated.",stayOnTrack:"STAY ON TRACK",budget:"Budget",budgetDesc:"Plan your spending before the month begins.",monthlyBudget:"MONTHLY BUDGET",editBudget:"Edit budget",categoryBreakdown:"Category breakdown",budgetTip:"Budget reminder",budgetTipText:"A budget is a plan, not a restriction. Adjust it when your student life changes.",yourSpace:"YOUR SPACE",profileReports:"Profile & reports",profileDesc:"Your financial habits, in one place.",studentProfile:"Student profile",localProfile:"Local profile · No account required",onDevice:"On this device",allTimeIncome:"All-time income",allTimeExpenses:"All-time expenses",netPosition:"Net position",savingRate:"Saving rate",monthlySnapshot:"Monthly snapshot",exportCsv:"Export transactions (CSV)",resetData:"Reset all data",privacyNote:"Your records are stored locally in this browser. Clearing browser data may remove them. Export a backup regularly.",home:"Home",activity:"Activity",description:"Description",amountRM:"Amount (RM)",date:"Date",category:"Category",noteOptional:"Note (optional)",saveTransaction:"Save transaction",yourFuture:"YOUR FUTURE",goalName:"Goal name",targetRM:"Target (RM)",deadline:"Target date",createGoal:"Create goal",littleByLittle:"LITTLE BY LITTLE",contributeHint:"This records a transfer from your available balance into this savings goal.",addSavings:"Add savings",goalCreated:"Savings goal created",saved:"Savings added",transactionSaved:"Transaction saved",budgetSaved:"Budget updated",confirmReset:"Delete all StudentSave data on this device? This cannot be undone.",noTransactions:"No transactions yet",noGoals:"No savings goals yet",startGoal:"Create your first goal and start saving.",noResults:"No matching transactions",budgetPrompt:"Enter your total monthly budget (RM):",targetReached:"Goal target reached!",insufficient:"Not enough available balance for this transfer.",amountInvalid:"Enter a valid amount.",goalDeleted:"Goal deleted",deleteGoal:"Delete this goal?",savedOnDevice:"Saved on this device",exportDone:"CSV backup downloaded",resetDone:"All local data has been reset.",goal:"Goal",remaining:"remaining",of:"of",overBudget:"Over budget",left:"left",spent:"spent",target:"Target",noBudget:"No budget set",month:"Month",jan:"Jan",feb:"Feb",mar:"Mar",apr:"Apr",may:"May",jun:"Jun",jul:"Jul",aug:"Aug",sep:"Sep",oct:"Oct",nov:"Nov",dec:"Dec"},
  bm:{tagline:"Simpan Bijak. Belanja Berhemah.",welcome:"SELAMAT KEMBALI",overview:"Ringkasan kewangan anda",totalBalance:"JUMLAH BAKI",availableMoney:"Wang tersedia",addIncome:"Tambah pendapatan",addExpense:"Tambah perbelanjaan",incomeThisMonth:"Pendapatan bulan ini",expensesThisMonth:"Perbelanjaan bulan ini",totalSavings:"Jumlah simpanan",budgetRemaining:"Baki bajet",yourPlan:"PERANCANGAN ANDA",savingsGoals:"Matlamat simpanan",viewAll:"Lihat semua →",latestActivity:"AKTIVITI TERKINI",recentTransactions:"Transaksi terkini",seeAll:"Lihat semua →",moneyMovement:"ALIRAN WANG",transactions:"Transaksi",transactionsDesc:"Rekod setiap ringgit anda.",searchTransactions:"Cari transaksi...",all:"Semua",income:"Pendapatan",expense:"Perbelanjaan",buildYourFuture:"BINA MASA DEPAN",savings:"Simpanan",savingsDesc:"Langkah kecil hari ini, matlamat lebih besar esok.",savedAcrossGoals:"Jumlah simpanan semua tabung",yourGoals:"Matlamat anda",newGoal:"Matlamat baharu",savingTip:"Tip menyimpan",savingTipText:"Berikan nama dan tarikh sasaran kepada setiap tabung. Matlamat yang jelas membantu anda kekal bermotivasi.",stayOnTrack:"URUS DENGAN BIJAK",budget:"Bajet",budgetDesc:"Rancang perbelanjaan sebelum bulan bermula.",monthlyBudget:"BAJET BULANAN",editBudget:"Ubah bajet",categoryBreakdown:"Pecahan kategori",budgetTip:"Peringatan bajet",budgetTipText:"Bajet ialah perancangan, bukan sekatan. Ubah suai mengikut keperluan kehidupan pelajar anda.",yourSpace:"RUANG ANDA",profileReports:"Profil & laporan",profileDesc:"Tabiat kewangan anda di satu tempat.",studentProfile:"Profil pelajar",localProfile:"Profil setempat · Tidak perlu akaun",onDevice:"Dalam peranti ini",allTimeIncome:"Jumlah pendapatan",allTimeExpenses:"Jumlah perbelanjaan",netPosition:"Kedudukan bersih",savingRate:"Kadar simpanan",monthlySnapshot:"Ringkasan bulanan",exportCsv:"Eksport transaksi (CSV)",resetData:"Tetapkan semula semua data",privacyNote:"Rekod anda disimpan dalam pelayar ini. Data mungkin hilang jika data pelayar dipadam. Eksport sandaran secara berkala.",home:"Utama",activity:"Aktiviti",description:"Keterangan",amountRM:"Jumlah (RM)",date:"Tarikh",category:"Kategori",noteOptional:"Nota (pilihan)",saveTransaction:"Simpan transaksi",yourFuture:"MASA DEPAN ANDA",goalName:"Nama matlamat",targetRM:"Sasaran (RM)",deadline:"Tarikh sasaran",createGoal:"Cipta matlamat",littleByLittle:"SEDIKIT DEMI SEDIKIT",contributeHint:"Ini merekod pemindahan daripada baki wang tersedia ke dalam tabung simpanan.",addSavings:"Tambah simpanan",goalCreated:"Matlamat simpanan berjaya dicipta",saved:"Simpanan berjaya ditambah",transactionSaved:"Transaksi berjaya disimpan",budgetSaved:"Bajet berjaya dikemas kini",confirmReset:"Padam semua data StudentSave dalam peranti ini? Tindakan ini tidak boleh dibatalkan.",noTransactions:"Belum ada transaksi",noGoals:"Belum ada matlamat simpanan",startGoal:"Cipta matlamat pertama dan mula menyimpan.",noResults:"Tiada transaksi yang sepadan",budgetPrompt:"Masukkan jumlah bajet bulanan (RM):",targetReached:"Sasaran simpanan telah dicapai!",insufficient:"Baki wang tersedia tidak mencukupi untuk pemindahan ini.",amountInvalid:"Masukkan jumlah yang sah.",goalDeleted:"Matlamat dipadam",deleteGoal:"Padam matlamat ini?",savedOnDevice:"Disimpan dalam peranti ini",exportDone:"Sandaran CSV telah dimuat turun",resetDone:"Semua data setempat telah ditetapkan semula.",goal:"Matlamat",remaining:"berbaki",of:"daripada",overBudget:"Melebihi bajet",left:"baki",spent:"dibelanjakan",target:"Sasaran",noBudget:"Tiada bajet ditetapkan",month:"Bulan",jan:"Jan",feb:"Feb",mar:"Mac",apr:"Apr",may:"Mei",jun:"Jun",jul:"Jul",aug:"Ogo",sep:"Sep",oct:"Okt",nov:"Nov",dec:"Dis"}
};
let lang = localStorage.getItem("studentsave_lang") || "en";
let data = loadData();

function loadData(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if(saved && Array.isArray(saved.transactions) && Array.isArray(saved.goals)) return {...saved,budget:saved.budget||0};
  } catch(e){}
  return {transactions:[],goals:[],budget:0};
}
function persist(){localStorage.setItem(STORE,JSON.stringify(data));}
function t(key){return translations[lang][key] || translations.en[key] || key;}
function fmtDate(d){return new Date(d+"T00:00:00").toLocaleDateString(lang==="bm"?"ms-MY":"en-MY",{day:"numeric",month:"short",year:"numeric"});}
function monthTransactions(){return data.transactions.filter(x=>monthKey(x.date)===monthKey(today()));}
function total(type,items=data.transactions){return items.filter(x=>x.type===type).reduce((s,x)=>s+Number(x.amount),0);}
function savedTotal(){return data.goals.reduce((s,g)=>s+Number(g.saved||0),0);}
function available(){return total("income")-total("expense")-savedTotal();}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300);}
function empty(msg,sub=""){return `<div class="empty-state"><strong>${msg}</strong>${sub}</div>`;}
function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
  const mt=monthTransactions(), mi=total("income",mt), me=total("expense",mt);
  $("totalBalance").textContent=money(available());$("monthIncome").textContent=money(mi);$("monthExpense").textContent=money(me);$("totalSavings").textContent=money(savedTotal());
  $("budgetRemaining").textContent=money(data.budget-me);$("monthLabel").textContent=new Date().toLocaleDateString(lang==="bm"?"ms-MY":"en-MY",{month:"long",year:"numeric"});
  $("todayLabel").textContent=new Date().toLocaleDateString(lang==="bm"?"ms-MY":"en-MY",{day:"numeric",month:"short"});
  $("homeGoals").innerHTML=data.goals.length?data.goals.slice(0,2).map(goalHTML).join(""):empty(t("noGoals"),t("startGoal"));
  $("allGoals").innerHTML=data.goals.length?data.goals.map(goalHTML).join(""):empty(t("noGoals"),t("startGoal"));
  $("savingsPageTotal").textContent=money(savedTotal());$("goalCount").textContent=`${data.goals.length} ${t("goal").toLowerCase()}${data.goals.length===1?"":"s"}`;
  $("recentTransactions").innerHTML=renderTransactions(data.transactions.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4));
  renderAllTransactions();renderBudget();renderReports();translateStatic();
}
function goalHTML(g){
  const pct=Math.min(100,Math.round((g.saved/g.target)*100));const date=g.date?fmtDate(g.date):"";
  return `<article class="goal-card"><div class="goal-top"><div><div class="goal-name">${safe(g.name)}</div><div class="goal-amount">${money(g.saved)} ${t("of")} ${money(g.target)}</div></div><span class="goal-percent">${pct}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><div class="goal-bottom"><span>${date?`${t("target")}: ${date}`:t("savings")}</span><span>${pct>=100?t("targetReached"):`${money(Math.max(0,g.target-g.saved))} ${t("remaining")}`}</span></div><div style="display:flex;gap:7px;margin-top:12px"><button class="small-action" data-contribute="${g.id}">＋ ${t("addSavings")}</button><button class="small-action" data-delete-goal="${g.id}" style="background:#fff0ed;color:#b75d50">×</button></div></article>`;
}
function renderTransactions(items){
  if(!items.length)return empty(t("noTransactions"));
  const icons={"Food & Drinks":"☕","Transportation":"↗","Education":"▣","Personal Shopping":"◇","Accommodation":"⌂","Entertainment":"♫","Health & Care":"✚","Scholarship":"✦","PTPTN":"▤","Allowance":"◎","Parents":"♡","Part-time":"◷","Freelance":"✎","Others":"•"};
  return items.map(x=>`<div class="transaction-row"><div class="tx-icon">${icons[x.category]||"•"}</div><div class="tx-info"><strong>${safe(x.description)}</strong><small>${safe(x.category)} · ${fmtDate(x.date)}</small></div><div class="tx-amount ${x.type==="income"?"positive":"negative"}">${x.type==="income"?"+":"−"}${money(x.amount)}</div></div>`).join("");
}
function renderAllTransactions(){
  const q=$("searchTransactions").value.toLowerCase(),f=$("filterType").value;
  const items=data.transactions.filter(x=>(f==="all"||x.type===f)&&(`${x.description} ${x.category} ${x.note||""}`).toLowerCase().includes(q)).sort((a,b)=>b.date.localeCompare(a.date));
  $("allTransactions").innerHTML=renderTransactions(items);
}
function renderBudget(){
  $("budgetTotalDisplay").textContent=money(data.budget);$("budgetMonth").textContent=new Date().toLocaleDateString(lang==="bm"?"ms-MY":"en-MY",{month:"long",year:"numeric"});
  const spent={};monthTransactions().filter(x=>x.type==="expense").forEach(x=>spent[x.category]=(spent[x.category]||0)+Number(x.amount));
  const names=categories.expense;
  $("budgetCategories").innerHTML=names.map((name,i)=>{
    const cap=data.categoryBudgets?.[name]??(data.budget?data.budget/names.length:0),used=spent[name]||0,pct=cap?Math.min(100,used/cap*100):0,over=cap>0&&used>cap;
    return `<div class="budget-row"><div class="budget-row-head"><span>${safe(name)}</span><span>${money(used)} / ${cap?money(cap):"—"}</span></div><div class="budget-track"><div class="budget-fill ${over?"over":""}" style="width:${pct}%"></div></div><small>${cap?(over?t("overBudget"):`${money(cap-used)} ${t("left")}`):t("noBudget")}</small></div>`;
  }).join("");
}
function renderReports(){
  const inc=total("income"),exp=total("expense"),net=inc-exp,sav=savedTotal();
  $("allIncome").textContent=money(inc);$("allExpense").textContent=money(exp);$("netPosition").textContent=money(net);$("savingRate").textContent=inc?`${Math.round(sav/inc*100)}%`:"0%";
  const now=new Date(),months=[];
  for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1),key=d.toISOString().slice(0,7);months.push({key,label:d.toLocaleDateString(lang==="bm"?"ms-MY":"en-MY",{month:"short"}),income:total("income",data.transactions.filter(x=>monthKey(x.date)===key)),expense:total("expense",data.transactions.filter(x=>monthKey(x.date)===key))});}
  const max=Math.max(1,...months.flatMap(m=>[m.income,m.expense]));
  $("monthlyChart").innerHTML=months.map(m=>`<div class="bar-group"><div class="bar" style="height:${Math.max(2,m.income/max*100)}%"></div><div class="bar exp" style="height:${Math.max(2,m.expense/max*100)}%"></div><span class="bar-label">${m.label}</span></div>`).join("");
}
function translateStatic(){
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.textContent=t(key);});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  document.documentElement.lang=lang==="bm"?"ms":"en";
}
function openModal(id){$(id).classList.add("show");}
function closeModals(){document.querySelectorAll(".modal-backdrop").forEach(x=>x.classList.remove("show"));}
function setType(type){
  $("transactionType").value=type;
  $("modalTitle").textContent=type==="income"?t("addIncome"):t("addExpense");
  $("txCategory").innerHTML=categories[type].map(c=>`<option value="${safe(c)}">${safe(c)}</option>`).join("");
  $("txDate").value=today();$("transactionForm").reset();$("transactionType").value=type;$("txDate").value=today();
  $("modalTitle").textContent=type==="income"?t("addIncome"):t("addExpense");
}
function navigate(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.go===page));
  if(page==="activity")renderAllTransactions();
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",e=>{
  const go=e.target.closest("[data-go]");if(go){navigate(go.dataset.go);return;}
  const open=e.target.closest("[data-open-modal]");if(open){if(open.dataset.openModal==="transaction"){setType(open.dataset.type||"expense");openModal("modalBackdrop");}else openModal("goalBackdrop");return;}
  const contribute=e.target.closest("[data-contribute]");if(contribute){$("contributeGoalId").value=contribute.dataset.contribute;openModal("contributeBackdrop");return;}
  const del=e.target.closest("[data-delete-goal]");if(del){if(confirm(t("deleteGoal"))){data.goals=data.goals.filter(g=>g.id!==del.dataset.deleteGoal);persist();render();toast(t("goalDeleted"));}return;}
});
$("closeModal").onclick=closeModals;$("closeGoalModal").onclick=closeModals;$("closeContributeModal").onclick=closeModals;
document.querySelectorAll(".modal-backdrop").forEach(b=>b.addEventListener("click",e=>{if(e.target===b)closeModals();}));
$("transactionForm").addEventListener("submit",e=>{
  e.preventDefault();const amount=Number($("txAmount").value);if(!(amount>0)){toast(t("amountInvalid"));return;}
  data.transactions.push({id:uid(),type:$("transactionType").value,description:$("txDescription").value.trim(),amount,date:$("txDate").value,category:$("txCategory").value,note:$("txNote").value.trim()});
  persist();closeModals();render();toast(t("transactionSaved"));e.target.reset();
});
$("goalForm").addEventListener("submit",e=>{
  e.preventDefault();const target=Number($("goalTarget").value);if(!(target>0)){toast(t("amountInvalid"));return;}
  data.goals.push({id:uid(),name:$("goalNameInput").value.trim(),target,saved:0,date:$("goalDate").value});persist();closeModals();render();e.target.reset();toast(t("goalCreated"));
});
$("contributeForm").addEventListener("submit",e=>{
  e.preventDefault();const amount=Number($("contributeAmount").value),goal=data.goals.find(g=>g.id===$("contributeGoalId").value);
  if(!(amount>0)){toast(t("amountInvalid"));return;}if(amount>available()){toast(t("insufficient"));return;}
  if(goal){goal.saved=Number(goal.saved)+amount;persist();closeModals();render();toast(t("saved"));}e.target.reset();
});
$("editBudgetBtn").onclick=()=>{const v=prompt(t("budgetPrompt"),data.budget||"");if(v===null)return;const n=Number(v);if(n>=0&&Number.isFinite(n)){data.budget=n;persist();render();toast(t("budgetSaved"));}};
$("searchTransactions").addEventListener("input",renderAllTransactions);$("filterType").addEventListener("change",renderAllTransactions);
$("languageBtn").onclick=()=>{lang=lang==="en"?"bm":"en";localStorage.setItem("studentsave_lang",lang);render();};
$("themeBtn").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("studentsave_dark",document.body.classList.contains("dark")?"1":"0");};
if(localStorage.getItem("studentsave_dark")==="1")document.body.classList.add("dark");
$("exportBtn").onclick=()=>{
  const rows=[["Date","Type","Description","Category","Amount (MYR)","Note"],...data.transactions.map(x=>[x.date,x.type,x.description,x.category,x.amount,x.note||""])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="studentsave-transactions.csv";a.click();URL.revokeObjectURL(url);toast(t("exportDone"));
};
$("resetBtn").onclick=()=>{if(confirm(t("confirmReset"))){data={transactions:[],goals:[],budget:0};persist();render();toast(t("resetDone"));}};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
render();
