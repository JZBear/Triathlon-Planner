
import {useState,useEffect} from 'react';
type W={id:number;date:string;sport:string;title:string;done:boolean}
export default function App(){
const [w,setW]=useState<W[]>(JSON.parse(localStorage.getItem('workouts')||'[]'));
const [title,setTitle]=useState(''); const [sport,setSport]=useState('Run');
const [date,setDate]=useState(new Date().toISOString().slice(0,10));
useEffect(()=>localStorage.setItem('workouts',JSON.stringify(w)),[w]);
return <div style={{fontFamily:'Arial',maxWidth:1000,margin:'20px auto'}}>
<h1>🏊🚴🏃 Triathlon Planner</h1>
<p>Calendario semplice, salvataggio locale, completato/saltato.</p>
<input type='date' value={date} onChange={e=>setDate(e.target.value)}/>
<select value={sport} onChange={e=>setSport(e.target.value)}>
<option>Swim</option><option>Bike</option><option>Run</option><option>Brick</option>
</select>
<input value={title} onChange={e=>setTitle(e.target.value)} placeholder='Allenamento'/>
<button onClick={()=>setW([...w,{id:Date.now(),date,sport,title,done:false}])}>Aggiungi</button>
<h2>Allenamenti</h2>
{w.map(x=><div key={x.id} style={{border:'1px solid #ccc',padding:8,margin:4}}>
<b>{x.date}</b> [{x.sport}] {x.title}
<button onClick={()=>setW(w.map(a=>a.id===x.id?{...a,done:!a.done}:a))}>{x.done?'✅':'⏳'}</button>
</div>)}
<p>Totali: {w.length} | Completati: {w.filter(x=>x.done).length}</p>
</div>
}
