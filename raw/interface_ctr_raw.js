// title:   interface control(framework)
// author:  vortex-stars
// desc:    A rendering system framework for buttons, animated bars, joysticks, and other on-screen elements. Created for TIC-80,using js not lua.
// site:    no site
// license: MIT License
// warning: Remember to provide credits to vortex-stars 
// version: 0.1
// script:  js
// input: mouse

const bt_e={
xs:24,ys:8,
on_s:1,off_s:4,
tc:0
}

let sl_e= {
xs:24,ys:8,
bk_s:10,bl_s:13,
tc:0,
x_val: true,
y_val: false,
bx:12,
by:0,
bxs:8,
bys:8
}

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
};
}

function btar(bt,x,y){
return(
m.x>=x&&
m.x<=x+bt.xs&&
m.y>=y&&
m.y<=y+bt.ys
)
}

function bthd(bt,x,y){
return btar(bt,x,y)&&m.left 
}

function btpr(bt,x,y){
return btar(bt,x,y) && m.left && !m_prev.left;
}

function btrl(bt,x,y){
return btar(bt,x,y)&&!m.left&&m_prev.left;
}

function sluv(sl,x,y){
if(btar(sl,x,y)&&m.left){
if(sl.x_val){
let new_bx=m.x-x;
if(new_bx<0)new_bx=0;
if(new_bx>sl.xs-sl.bxs)new_bx=sl.xs-sl.bxs;
sl.bx=new_bx;
}
if(sl.y_val){
let new_by=m.y-y;
if(new_by<0)new_by=0;
if(new_by>sl.ys-sl.bys)new_by=sl.ys-sl.bys;
sl.by=new_by;
 }}}


function rdbt(bt,x,y,fl){
var rs=bthd(bt,x,y)?bt.off_s:bt.on_s
 spr(rs,x,y,bt.tc,1,fl,0,bt.xs/8,bt.ys/8)
}

function rdsl(sl,x,y,fl){
spr(sl.bk_s,x,y,sl.tc,sl.sc,fl,sl.rt,sl.xs/8,sl.ys/8)
spr(sl.bl_s,x+sl.bx,y+sl.by,sl.tc,1,fl,0,sl.bxs/8,sl.bys/8)
}
//examples:

function TIC(){
cls()
mouse_up()//not dell never


}
