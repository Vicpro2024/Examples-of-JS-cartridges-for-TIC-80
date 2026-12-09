
let m={x:0,y:0,left:false,middle:false,right:false };
let m_prev={x:0,y:0,left:false,middle:false,right:false }

function mouse_up(){
m_prev.x=m.x;
m_prev.y=m.y;
m_prev.left=m.left;
m_prev.middle=m.middle;
m_prev.right=m.right;
let raw=mouse();
m={
x:raw[0],
y:raw[1],
left:raw[2],
middle:raw[3],// android not supported
right:raw[4]// android not supported
};}

function btar(bt,x,y){
return(
m.x>=x&&
m.x<=x+(bt.xs*bt.sc) &&
m.y>=y&&
m.y<=y+(bt.ys*bt.sc)
)}

function bthd(bt,x,y){
return btar(bt,x,y)&&m.left 
}

function btpr(bt,x,y){
return btar(bt,x,y)&&m.left&&!m_prev.left;
}

function btrl(bt,x,y){
return btar(bt,x,y)&&!m.left&&m_prev.left;
}

function sluv(sl,x,y){
if(btar(sl,x,y)&&m.left){
if(sl.x_val){
let new_bx=m.x-x;
if(new_bx<0)new_bx=0;
if(new_bx>(sl.xs*sl.sc)-sl.bxs)new_bx=(sl.xs*sl.sc)-sl.bxs;
sl.bx=new_bx;}
if(sl.y_val){
let new_by=m.y-y;
if(new_by<0)new_by=0;
if(new_by>(sl.ys*sl.sc)-sl.bys)new_by=(sl.ys*sl.sc)-sl.bys;
sl.by=new_by;
}}}

function bst(bar,val){
bar.val=val;
if(bar.val<0)bar.val=0;
if(bar.val>bar.max)bar.val=bar.max;
}

function badd(bar,val){
bst(bar,bar.val+val);
}

function bsub(bar,val){
bst(bar,bar.val-val);
}

function rdbt(bt,x,y,fl,sc){
var rs=bthd(bt,x,y)?bt.off_s:bt.on_s
spr(rs,x,y,bt.tc,sc,fl,0,bt.xs/8,bt.ys/8)
}

function rdsl(sl,x,y,fl){
spr(sl.bk_s,x,y,sl.tc,sl.sc,fl,0,sl.xs/8,sl.ys/8)
spr(sl.bl_s,x+sl.bx,y+sl.by,sl.tc,sl.sc,fl,0,sl.bxs/8,sl.bys/8)
}

function rdbrct(bar,x,y,sc,rt){
let sp=bar.ver?bar.ys:bar.xs;
let tt=Math.floor(sp/8);
if(tt<2)tt=2;
let ft=Math.floor((bar.val/bar.max)*tt);
if(ft>tt)ft=tt;
for(let i=0;i<tt;i++){
let tx=bar.ver?x:x+(i*8);
let ty=bar.ver?y+(i*8):y;
let cs;
let isf=i<ft;
if(i==0){
cs=isf?bar.ssf:bar.sse;
}else if(i==tt-1){
cs=isf?bar.sef:bar.see;
}else{
cs=isf?bar.smf:bar.sme;}
spr(cs,tx,ty,bar.tc,sc,0,bar.rt,1,1);
}}

function rdbun(bar,x,y,sc,fl,rt){
let pc=bar.max>0?bar.val/bar.max:0;
if(pc>1)pc=1;
if(pc<0)pc=0;
let id=Math.round(pc*(bar.fms.length-1));
let cs=bar.fms[id];
spr(cs,x,y,bar.tc,sc,fl,rt,bar.xs/8,bar.ys/8);
}

function rdbi(bar,x,y,sc,fl,rt){
if(sc=NaN){sc=1}
let ss=bar.sp||8;
for(let i=0;i<bar.max;i++){
let icx=bar.x_val?x+(i*(ss*sc)):x;
let icy=bar.y_val?y+(i*(ss*sc)):y;
let cs = -1;
if(bar.val>=i+1){
cs=bar.sf;
}else if(bar.val>i&&bar.val<i+1&&bar.hh) {
cs=bar.sh;
}else{
if(bar.se){
cs=bar.sey;
}else{continue;}}
if(cs!==-1){
let wt=(bar.xs||8)/8;
let ht=(bar.ys||8)/8;
spr(cs,icx,icy,bar.tc,sc,fl||0,rt||0,wt,ht);
}}}

const bte={
xs:8,ys:8,
on_s:0,off_s:0,
tc:0,
}

let sle={
xs:8,ys:16,
bk_s:0,bl_s:0,
tc:0,
x_val:true,
y_val:true,
bx:0,
by:8,
bxs:8,
bys:8
}

const barcne={
val:50,max:100,
xs:8, 
ys:96,
ver:true,
rt:0,
tc:0,
ssf:3,  
smf:4, 
sef:5, 
sse:0,  
sme:1, 
see:2 
};

let barune={
val:50,max:1000,
xs:8, 
ys:64,
tc:0,
fms:[6,8,10,12,14]
};

let barie={
val:7.5,max:10,       
xs:16,
ys:16,                        
sp:17,   
tc:-1,     
x_val:true,
y_val:false,
hh:false,       
se:false,    
sf:0,           
sh:2,          
sey:4          
};

function TIC(){
cls(9)
mouse_up()//not dell never
}
