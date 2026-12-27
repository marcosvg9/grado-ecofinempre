import React from "react";

// Ilustración propia. Las líneas de la fachada se repiten con el ritmo de los vanos.
const repetir=(n,fn)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>);
function Cipres({x,y,h}){
  return <g transform={`translate(${x},${y}) scale(${h/100})`}>
    <path d="M0 0v-30" stroke="#15463d" strokeWidth="2"/>
    <path d="M0 -6Q-10 -4 -9 -27L-10 -30L-7 -50L-8 -52L-5 -67L-6 -69L0 -100L4 -83L4 -77L7 -68L6 -65L9 -46L8 -41L11 -25Q11 -6 0 -6" fill="#32655b"/>
    <path d="M0 -6L-1 -88L2 -66L4 -70L2 -50L7 -58L3 -32L9 -44L6 -22L11 -28Q11 -8 0 -6" fill="#123f37"/>
    {repetir(8,i=><path d={`M-2 ${-15-7*i}l-4 -9`} stroke="#8cae8c" strokeWidth=".8"/>)}
  </g>;
}
function Ventana({x}){
  return <g transform={`translate(${x},0)`}>
    <path d="M-2 245v-80q10 -20 20 0v80" fill="#608377" stroke="#174c42"/>
    <path d="M0 245v-80q8 -15 16 0v80" fill="#285347" stroke="#e0e5c7"/>
    {repetir(6,i=><path d={`M0 ${167+i*13}h16`} stroke="#a3bea1"/>)}
    <path d="M8 158v87M-5 166h26m-26 52h26" stroke="#e0e5c7" strokeWidth="2"/>
    <path d="M-6 146h28v4H-6zM-6 240h28v4H-6z" fill="#f3edcf" stroke="#416b5a"/>
  </g>;
}
function Columna({x}){
  return <g transform={`translate(${x} 0)`} stroke="#264f43" strokeWidth=".95" fill="#f6efd7">
    <path d="M-8 244L-6 147H6L9 244Z"/>
    <path d="M2 148L3 244H9L6 148" fill="#7b9981" stroke="none"/>
    {repetir(5,i=><path d={`M${i*2-4} 151L${i*2.9-5.8} 243`} stroke="#416d58" strokeWidth=".85"/>)}
    <path d="M-10 136h20v5l-4 6H-6l-4-6zM-11 135h22v4h-22zM-7 145H7v4H-7zM-9 244H9v4H-9zM-11 248h22v5h-22z"/>
    <path d="M-9 141h18M-9 246H9M-10 251h20"/>
  </g>;
}
export default function Campus(){
  return <svg className="campus" viewBox="0 0 570 300" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
    <defs>
      <pattern id="rayasCampus" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V4" stroke="#184f42" strokeWidth="1.2"/></pattern>
      <linearGradient id="luzCampus"><stop stopColor="#ebeee1"/><stop offset="1" stopColor="#d2e3d4"/></linearGradient>
      <filter id="granoCampus"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter>
    </defs>
    <path fill="url(#luzCampus)" d="M0 0h570v300H0z"/>
    <circle cx="414" cy="111" r="85" fill="#edb079"/>
    <path fill="#f6f2df" d="M38 131q8-11 28-8q10-21 27-16q10-24 36-19q18 2 24 17q22-3 32 13h68l-22 8H100ZM429 77q12-11 30-7q13-27 42-11q17-34 51-18l18 11v22z"/>
    <g fill="none" stroke="#819e8e" strokeWidth=".8"><path d="M57 134h118M100 139h29M120 79h42M457 81h77M394 84h52M488 89h26"/><path d="M169 69q7 0 9 5q3-6 10-5M196 47q6 0 10 5q4-6 10-5M223 62q4 0 7 4q2-4 7-5" stroke="#20493e" strokeWidth="1.6"/></g>
    <path d="M0 245Q33 226 62 206T135 176L218 151L410 154Q478 107 570 117V300H0" fill="#b9cdb6"/>
    <path d="M0 263Q68 194 182 194T332 203L505 143L570 132V300H0" fill="#91b3a0"/>
    <path d="M19 266Q66 224 147 207L195 212L500 169L570 167V300H0" fill="#658f7d"/>
    <g fill="#e1dfc1" stroke="#315847">
      <path d="M118 152L157 129H476L550 146V259H118Z" fill="#789481"/>
      <path d="M118 152H543V261H118z"/><path d="M130 152H536V261H130z" fill="url(#rayasCampus)" opacity=".5"/>
      <path d="M112 146h436v6H112zm5 9h427M112 226h436v5H112zm0 20h436v15H112z" fill="#efeaca"/>
      {repetir(11,i=><Ventana x={136+i*38}/>)}
      <path d="M232 129H456V260H232Z" fill="#547664"/>
      <path d="M239 136H450V256H239Z" fill="url(#rayasCampus)"/>
      {repetir(5,i=><path d={`M${249+i*41} 250v-73q11-24 22 0v73z`} fill="#204d42" stroke="#9eb198" strokeWidth="2"/>)}
      <path d="M214 108L336 47L459 108Z" fill="#faf2d8" strokeWidth="2"/>
      <path d="M225 105L336 53L448 105Z" fill="#8ca68b"/>
      <path d="M240 101L336 59L433 101Z" fill="#e9e9cc"/>
      <path d="M248 99L336 61L425 99Z" fill="url(#rayasCampus)" opacity=".55"/>
      <circle cx="336" cy="83" r="16" fill="#ede7cb" strokeWidth="2"/><circle cx="336" cy="83" r="11" fill="#4a7262"/><path d="M336 74v10l6 3" stroke="#ffedc8" strokeWidth="1.6" fill="none"/>
      <path d="M214 108h245v5H214zM220 113h232v20H220zM215 133h242v4H215z" fill="#f6ebca"/>
      <path d="M220 113h232v6H220z" fill="#678474"/>
      {repetir(38,i=><path d={`M${224+i*6} 114v4`} stroke="#e2dbbb" strokeWidth="2"/>)}
      <path d="M220 122h232M220 130h232"/>
      {repetir(6,i=><Columna x={234+i*41}/>)}
      {repetir(7,i=><path d={`M${216-i*6} ${253+i*5}h${241+12*i}v5H${216-6*i}Z`} fill={i%2?"#d1d6b7":"#f8edcc"}/>)}
    </g>
    <Cipres x={106} y={275} h={120}/><Cipres x={86} y={278} h={92}/><Cipres x={160} y={272} h={158}/>
    <Cipres x={516} y={275} h={183}/><Cipres x={550} y={271} h={136}/><Cipres x={491} y={279} h={134}/>
    <path fill="#325f50" d="M0 298Q40 253 77 259Q91 235 123 248Q157 222 187 250Q201 247 219 263L134 300ZM427 300Q448 252 479 261Q486 239 524 242Q543 217 570 221V300Z"/>
    <path fill="#163f36" d="M32 300Q58 269 101 281Q119 251 154 262Q186 248 208 269Q229 264 244 284L177 300ZM396 300Q414 276 451 277Q468 256 497 267Q524 242 570 260V300Z"/>
    <path d="M120 300L223 286H448L552 300" fill="#e4d7b4"/>
    <path d="M20 299h550M218 289h255M171 295h180m41 0h90" stroke="#547c67" fill="none"/>
    <g opacity=".11" filter="url(#granoCampus)"><path d="M0 0h570v300H0z"/></g>
  </svg>;
}
