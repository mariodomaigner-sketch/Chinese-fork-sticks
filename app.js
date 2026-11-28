const $ = id => document.getElementById(id);
let quiz = [], index = 0, answers = {}, mode = 'practice', lastPool = [], lastMissed = [];
const letters = ['A','B','C','D'];
const categories = [...new Set(QUESTIONS.map(q => q.category))];
$('totalCount').textContent = QUESTIONS.length;
$('topicCount').textContent = categories.length;
categories.forEach(c => { const o=document.createElement('option'); o.value=c; o.textContent=c; $('category').appendChild(o); });
$('bestScore').textContent = localStorage.getItem('chineseCuisineBest') ? localStorage.getItem('chineseCuisineBest')+'%' : '—';

function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function begin(pool){
  quiz=pool; lastPool=pool; index=0; answers={}; mode=$('mode').value;
  $('quizPanel').classList.remove('hidden');$('resultPanel').classList.add('hidden');
  $('quizPanel').scrollIntoView({behavior:'smooth',block:'start'}); render();
}
function selectedPool(){
  const cat=$('category').value;
  let p=QUESTIONS.filter(q=>cat==='all'||q.category===cat);
  if($('order').value==='random') p=shuffle(p);
  return p;
}
function render(){
  const q=quiz[index], selected=answers[index];
  $('quizCategory').textContent=q.category.toUpperCase();
  $('questionNumber').textContent=`Question ${index+1}`;
  $('questionText').textContent=q.q;
  $('progressText').textContent=`${index+1} of ${quiz.length}`;
  $('answeredText').textContent=`${Object.keys(answers).length} answered`;
  $('progressBar').style.width=`${((index+1)/quiz.length)*100}%`;
  $('liveScore').textContent=Object.entries(answers).filter(([i,a])=>quiz[+i].answer===a).length;
  $('options').innerHTML='';
  q.options.forEach((opt,i)=>{
    const b=document.createElement('button');b.className='option';b.type='button';
    b.innerHTML=`<span class="letter">${letters[i]}</span><span></span>`;b.querySelector('span:last-child').textContent=opt;
    if(selected===i)b.classList.add('selected');
    if(mode==='practice'&&selected!==undefined){b.disabled=true;if(i===q.answer)b.classList.add('correct');else if(i===selected)b.classList.add('incorrect');}
    b.addEventListener('click',()=>choose(i));$('options').appendChild(b);
  });
  $('feedback').className='feedback hidden';$('feedback').textContent='';
  if(mode==='practice'&&selected!==undefined) showFeedback(q,selected);
  $('prevBtn').disabled=index===0;$('prevBtn').style.opacity=index===0?'.45':'1';
  $('nextBtn').textContent=index===quiz.length-1?'See results':'Next question';
  $('finishBtn').style.display=mode==='test'?'inline-block':'none';
}
function choose(i){
  if(answers[index]!==undefined)return;
  answers[index]=i;
  if(mode==='practice'){
    const q=quiz[index];render();
  }else render();
}
function showFeedback(q,a){
  const f=$('feedback');const good=a===q.answer;
  f.className='feedback '+(good?'good':'bad');
  f.textContent=(good?'Correct! ':'Not quite. Correct answer: '+letters[q.answer]+'. ')+q.why;
}
function next(){if(index<quiz.length-1){index++;render();}else finish();}
function finish(){
  lastMissed=quiz.filter((q,i)=>answers[i]!==undefined && answers[i]!==q.answer);
  const correct=Object.entries(answers).filter(([i,a])=>quiz[+i].answer===a).length;
  const pct=Math.round(correct/quiz.length*100);
  $('quizPanel').classList.add('hidden');$('resultPanel').classList.remove('hidden');
  $('finalScore').textContent=pct+'%';$('scoreDetail').textContent=`${correct} out of ${quiz.length} correct · ${Object.keys(answers).length} answered`;
  $('resultTitle').textContent=pct>=80?'Excellent work!':pct>=60?'Good progress!':'Keep practising!';
  $('resultMessage').textContent=pct>=80?'You have a strong grasp of this unit. Review any missed questions to polish your knowledge.':pct>=60?'You are building a good foundation. Review the explanations and try another round.':'Use the answer review to identify topics to revisit, then practise again.';
  const best=Number(localStorage.getItem('chineseCuisineBest')||0);if(pct>best){localStorage.setItem('chineseCuisineBest',pct);$('bestScore').textContent=pct+'%';}
  $('answerReview').classList.add('hidden');$('resultPanel').scrollIntoView({behavior:'smooth'});
}
function review(){
  const host=$('answerReview');host.innerHTML='';
  quiz.forEach((q,i)=>{
    const a=answers[i], correct=a===q.answer;
    const item=document.createElement('div');item.className='review-item';
    const h=document.createElement('h4');h.textContent=`${i+1}. ${q.q}`;item.appendChild(h);
    const p1=document.createElement('p');p1.className=correct?'right':'wrong';p1.textContent=`Your answer: ${a===undefined?'Not answered':letters[a]+'. '+q.options[a]}`;item.appendChild(p1);
    const p2=document.createElement('p');p2.textContent=`Correct answer: ${letters[q.answer]}. ${q.options[q.answer]}`;item.appendChild(p2);
    const p3=document.createElement('p');p3.textContent=q.why;item.appendChild(p3);host.appendChild(item);
  });
  host.classList.toggle('hidden');
}
$('startBtn').addEventListener('click',()=>begin(selectedPool()));
$('reviewBtn').addEventListener('click',()=>{
  if(lastMissed.length)begin([...lastMissed]);else{alert('No incorrect answers from a completed session yet. Complete a quiz first, then use this button to practise missed questions.');}
});
$('prevBtn').addEventListener('click',()=>{if(index>0){index--;render();}});
$('nextBtn').addEventListener('click',next);
$('finishBtn').addEventListener('click',finish);
$('retryBtn').addEventListener('click',()=>begin(selectedPool()));
$('reviewAnswersBtn').addEventListener('click',review);
