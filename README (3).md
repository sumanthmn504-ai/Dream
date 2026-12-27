# Anonymous student input and activity votes

Open `student-voice.html` in any browser. No installation is needed.

## Student entry
- No name, login, contact details or free-text box
- Barrier choices: fear of judgement, equipment access, space safety, discomfort during periods, something else, or nothing
- One activity vote
- States clearly that answers are anonymous

## Teacher totals
- Counts per barrier theme and per activity
- No response-by-response view
- Updates only after every 5 new responses

## Privacy and limits
- Only counts are held, in page memory; no identifiers, timestamps or network requests
- Starting data is 15 simulated responses; reloading restores it
- This is a single-device prototype: the teacher tab has no access control

## How to test
1. Send with nothing selected: a prompt appears.
2. Send 4 responses: teacher total stays at 15.
3. Send a 5th: teacher total becomes 20.

## Code: what is stored (totals only)
```js
// Only counts are kept. No individual response, identifier or time is stored.
const shown = {n:15, b:[5,3,2,2,1,4], v:[4,6,5]};   // simulated
let waiting = empty();
function empty(){return {n:0, b:BARRIERS.map(()=>0), v:VOTES.map(()=>0)}}
```

## Code: submit, batched in fives
```js
$("form").onsubmit=e=>{
  e.preventDefault();
  const b=[...document.querySelectorAll('[name="b"]:checked')];
  const v=document.querySelector('[name="v"]:checked');
  if(!b.length || !v){$("msg").textContent="Please choose at least one barrier option and one activity."; return}
  waiting.n++; b.forEach(x=>waiting.b[+x.value]++); waiting.v[+v.value]++;
  if(waiting.n===BATCH){
    shown.n+=waiting.n;
    waiting.b.forEach((c,i)=>shown.b[i]+=c);
    waiting.v.forEach((c,i)=>shown.v[i]+=c);
    waiting=empty(); render();
  }
  e.target.reset();
  $("msg").textContent="Thank you. Your anonymous answer was counted.";
};
```

## Code: teacher view (counts only)
```js
function totals(box,names,counts){
  box.replaceChildren();
  names.forEach((t,i)=>{
    const p=document.createElement("p"), bar=document.createElement("progress");
    bar.max=shown.n; bar.value=counts[i]; bar.setAttribute("aria-label",t);
    p.append(`${t}: ${counts[i]}`,bar); box.append(p);
  });
}
function render(){
  $("total").textContent=`${shown.n} responses included`;
  totals($("bTotals"),BARRIERS,shown.b);
  totals($("vTotals"),VOTES,shown.v);
}

```

## Screenshots
![Student entry](voice-student.png)

![Teacher totals](voice-teacher.png)
