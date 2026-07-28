const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY="et002_habit_minimal_v1",TODAY=new Date().toISOString().slice(0,10);
const MILESTONES=[{days:1,title:"First check-in",text:"Your first visible promise to yourself."},{days:3,title:"Three days",text:"The beginning of a rhythm."},{days:7,title:"First week",text:"Seven days of evidence."},{days:10,title:"Day ten",text:"You are no longer only starting."},{days:15,title:"Fifteen days",text:"Consistency is becoming familiar."},{days:21,title:"Three weeks",text:"The habit is taking shape."},{days:30,title:"One month",text:"A month of showing up."},{days:45,title:"Forty-five days",text:"Your standards are visible now."},{days:60,title:"Sixty days",text:"This is part of who you are."},{days:100,title:"One hundred",text:"A quiet transformation, earned daily."}];
const MOTIVATIONS=["One quiet check-in can change the rhythm of your day.","You do not need a perfect day. You need one honest promise kept.","Consistency looks ordinary while it is changing everything.","Today counts because you chose to show up.","The person you are becoming is built in small, repeatable moments.","Protect the rhythm. Results will follow.","Your future is shaped by days that look exactly like this one."];
let state=JSON.parse(localStorage.getItem(KEY)||"{}");state.checkins||={};state.longest||=0;
const save=()=>localStorage.setItem(KEY,JSON.stringify(state)),checked=(d=TODAY)=>!!state.checkins[d],total=()=>Object.values(state.checkins).filter(Boolean).length;
function streak(){let d=new Date();if(!checked())d.setDate(d.getDate()-1);let n=0;for(let i=0;i<500;i++){const k=d.toISOString().slice(0,10);if(checked(k)){n++;d.setDate(d.getDate()-1)}else break}state.longest=Math.max(state.longest,n);return n}
const unlocked=()=>MILESTONES.filter(m=>total()>=m.days).length;
function nextMilestone(){return MILESTONES.find(m=>total()<m.days)||MILESTONES[MILESTONES.length-1]}
function prevDays(m){const i=MILESTONES.indexOf(m);return i<=0?0:MILESTONES[i-1].days}
function calendar(el,days){let out=[];for(let i=days-1;i>=0;i--){let d=new Date();d.setDate(d.getDate()-i);let k=d.toISOString().slice(0,10);out.push(`<div class="day-dot ${checked(k)?"checked":""} ${k===TODAY?"today":""}">${d.getDate()}</div>`)}el.innerHTML=out.join("")}
function celebrate(days,title){$("#celebrationText").innerHTML=`DAY ${days}<br>DONE`;$("#celebrationTitle").textContent=title+".";$("#celebration").classList.remove("hidden")}
function render(){
 const s=streak(),t=total(),done=checked(),n=nextMilestone(),p=prevDays(n);
 $("#todayLabel").textContent=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}).toUpperCase();
 $("#headerStreak").textContent=s;$("#homeStreak").textContent=`${s} day streak`;$("#todayStatus").textContent=done?"Checked in":"Not checked in yet";$("#todayMark").textContent=done?"✓":"○";$("#todayMark").classList.toggle("done",done);$("#orbText").textContent=done?"DONE":"CHECK IN";
 $("#growthOrb").style.setProperty("--size",Math.min(315,205+Math.min(t,100)*1.1)+"px");$("#motivationText").textContent=MOTIVATIONS[t%MOTIVATIONS.length];
 $("#nextMilestoneTitle").textContent=n.title;$("#nextMilestoneCount").textContent=n.days;$("#nextMilestoneText").textContent=n.text;$("#milestoneTrackFill").style.width=Math.max(0,Math.min(100,((t-p)/(n.days-p))*100))+"%";
 $("#currentStreakStat").textContent=s;$("#longestStreakStat").textContent=state.longest;$("#totalCheckinsStat").textContent=t;$("#unlockedStat").textContent=unlocked();
 calendar($("#miniCalendar"),14);calendar($("#fullCalendar"),35);
 $("#milestoneGrid").innerHTML=MILESTONES.map(m=>`<button class="milestone-card ${t>=m.days?"unlocked":"locked"}" data-days="${m.days}" ${t>=m.days?"":"disabled"}><div class="orb"></div><strong>DAY ${m.days}</strong><span>${t>=m.days?m.title.toUpperCase():"LOCKED"}</span></button>`).join("");
 $$(".milestone-card:not(:disabled)").forEach(b=>b.onclick=()=>{const m=MILESTONES.find(x=>x.days===+b.dataset.days);celebrate(m.days,m.title)});
 save()
}
$("#checkinButton").onclick=()=>{if(checked())return;const after=total()+1;state.checkins[TODAY]=true;save();render();const m=MILESTONES.find(x=>x.days===after);celebrate(after,m?.title||"You showed up")};
$("#closeCelebration").onclick=()=>$("#celebration").classList.add("hidden");
$("#resetButton").onclick=()=>{if(confirm("Tüm check-in ve streak verilerini silmek istediğine emin misin?")){state={checkins:{},longest:0};save();render();showView("home")}};
function showView(id){$$(".view").forEach(v=>v.classList.toggle("active",v.id===id));$$(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===id));scrollTo(0,0)}
$$("[data-view]").forEach(b=>b.onclick=()=>showView(b.dataset.view));
if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js");
render();
