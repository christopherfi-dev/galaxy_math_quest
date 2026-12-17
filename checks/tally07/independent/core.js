(() => {
 const main=['j2','j3','j4','j5','j6','j7','j8','j9','j12','j13'];
 for(let m=0;m<1024;m++) {
   const [t,J]=fullState(main.filter((x,i)=>!(m>>i&1))); 
   const b=briefQuestion(), hasLaunch=tOpenJobs().some(j=>j.job==='launch');
   fail(tjLaunchReady()===(m===1023),'gate '+m);
   fail(hasLaunch===(m===1023),'launch button '+m);
   if(m<1023){
    fail(!(/ready for launch|launch (the )?(ship|stardust) now/i.test(b)),[m,b]);
    tjLaunch();fail(!J.done.launch&&!t.launched&&!J.report&&frames.length===0,['console',m,info.kind]);
   }
   J.done.launch=true;fail(!tjLaunchReady(),'old replay '+m);
 }
 console.log('gates');reportTest();
 let cats={},shared=['Protein','Dairy','Grains','Snacks'];
 for(let seed=1;seed<=96;seed++){
  let [t,J]=fullState(['j8'],'galley',seed);
  const v=tjWarm(),diff=shared.map(k=>v.first[k]-v.last[k]),q=diff.indexOf(Math.max(...diff));cats[shared[q]]=(cats[shared[q]]||0)+1;
  tjJ8Start();
  tap('tjk4');pick('tjn').value='50';tap('tjok');fail(!J.done.j8&&/chart/i.test(pick('tjmsg').textContent),['one chart only',seed]);
  tap('tjk'+q);pick('tjn').value=String(diff[q]-50);tap('tjok');fail(!J.done.j8&&/more/i.test(pick('tjmsg').textContent),['wrong difference',seed]);
  pick('tjn').value=String(diff[q]);tap('tjok');fail(J.done.j8&&tjLaunchReady(),['right chart',seed]);
  fail(news.join(' ').toLowerCase().includes(shared[q].toLowerCase())&&news.join(' ').includes(String(diff[q])),['payoff',seed,news]);
  fail(!/miss most|favourite|favorite/i.test(news.join(' ')),['unsupported preference',seed]);
  const post=caseClues().find(x=>x[0]==='j8');
  fail(post&&!/rations|tell us what to pack/i.test(post.join(' ')),['old notebook',seed]);
 }
 console.log('galley',cats);reportTest();
 for(let seed=1;seed<=32;seed++)for(let order of [[2,3],[3,2]]) {
   let [t,J]=fresh('docking',seed);J.askedJ2=true;J.j2={tries:0};
   const shown=tjNums(), target=shown.fuel.findIndex((f,i)=>f===Math.max(...shown.fuel)&&shown.dist[i]===Math.min(...shown.dist));
   for(let task of order){
     if(task===2){t.room='docking';tjJ2Win()}
     else{
       t.room='hangar';tjJ3Start();tap('tjd'+target);
       const send=(f,d)=>{for(const [id,n] of [['logFuel',f],['logKm',d]]){pick(id).value=String(n);pick(id).oninput()}tap('sendLog')};
       send(0,shown.dist[target]);fail(!J.done.j3,['wrong fuel',seed,order]);
       send(shown.fuel[target],0);fail(!J.done.j3,['wrong distance',seed,order]);
       send(shown.fuel[target],shown.dist[target]);
       fail(J.logRead?.day===target+1&&J.logRead?.fuel===shown.fuel[target]&&J.logRead?.dist===shown.dist[target],['record',seed,order]);
       fail(tjNums().pull===target&&tjNums().fuel.join()===shown.fuel.join()&&tjNums().dist.join()===shown.dist.join(),['changed flight data after submission',seed,order]);
     }
   }
   fail(J.done.j2&&J.done.j3&&J.asked4&&tOpenJobs().some(x=>x.job==='j4'),['missing board',seed,order]);
   const contact=tjPilots(),name=T_PILOTS[contact.leader];
   fail(news.join(' ').includes('Captain '+name)&&news.join(' ').includes('Yesterday')&&caseClues().find(x=>x[0]==='j2')[2].includes(name),['missing pilot',seed,order]);
   fail(news.join(' ').includes('Day '+(target+1)+'.'),['missing day',seed,order]);
 }
 console.log('openings');reportTest();
})();
