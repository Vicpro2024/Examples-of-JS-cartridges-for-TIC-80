# interface control documentaion
## how to get files:
1- With examples: already on the website: https://tic80.com/dev/vortexstarts/interface_control_framework and download its cartridge.\
2- No examples, but as a cartridge: found in the raw folder on GitHub using the file interface_crt_raw_{version}.tic \
3-Raw code in JavaScript: found in raw folder on github using the file interface_crt_raw.js

## data groups:

###  mouse data(only used for reading data):
 m={x:0,y:0,left:false,middle:false,right:false };\
x = mouse x position,\
y = mouse y position,\
left = Hold down the left mouse button anywhere on the screen,\
middle = Hold down the middle mouse button anywhere on the screen,(it is not supported on Android),\
right = Hold down the right mouse button anywhere on the screen,(it is not supported on Android).\

m_prev={x:0,y:0,left:false,middle:false,right:false }\
x = mouse x position in the previous frame,\
y = mouse y position in the previous frame,\
left = Hold down the left mouse button anywhere on the screen in the previous frame,\
middle = Hold down the middle mouse button anywhere on the screen in the previous frame,(it is not supported on Android),\
right = Hold down the right mouse button anywhere on the screen in the previous frame,(it is not supported on Android).

### buttons:
a series of data that a button needs, none should be missing(use const or let).\
bt_id={xs,ys,on_s,off_s,tc}\
bt_id = button name,\
xs= x axis size(pixels),\
ys= y axis size(pixels),\
on_s= number of value that indicates the sprite to use on the button when held down,\
off_s= number of value that indicates the sprite to use on the button when not held down,\
tc = Use the color that will become transparent on the outside of the Sprite, \


### slides:
a series of data that a slide needs, none should be missing(use let or const).\
sl_id={xs,ys,on_s,off_s,tc,x_val,y_val}\
sl_id = slide name,\
xs= x axis size(pixels),\
ys= y axis size(pixels),\
bk_s= number of value that indicates the sprite to slide background,\
bl_s= number of value that indicates the sprite to slide ball(moving part),\
tc = Use the color that will become transparent on the outside of the Sprite,\
x_val = if the slide moves along the x-axis,\
y_val = if the slide moves along the y-axis,\
bx: initial x-coordinate of the ball (moving part, relative to the slide coordinate),\
by: initial y-coordinate of the ball (moving part, relative to the slide coordinate),\
bxs: size x of the ball (moving part),\
bys: size y of the ball (moving part),\

### continuous bar
a series of data that a continuous bar needs, none should be missing(use let or const).\
bar_id={val,max,xs,ys,tc,ver,rt,ssf,smf,sef,sse,sme,see};
br_id = bar name,\
val = start bar value,\
max = max bar value,\
xs = x axis size(pixels),\
ys = y axis size(pixels),\
tc = Use the color that will become transparent on the outside of the Sprite,\
ver = bool- if the bar is vertical (if false it is horizontal),\
rt = Rotate the texture (use rt:1 with the horizontal bar textures for a vertical bar). rt like 2, 3 doesn't do anything useful,\
ssf = number of value that indicates the sprite to start full bar piece,\
sse = number of value that indicates the sprite to start empty bar piece,\
smf = number of value that indicates the sprite to middle full bar piece,\
sme = number of value that indicates the sprite to middle empty bar piece,\
sef = number of value that indicates the sprite to end full bar piece,\
see = number of value that indicates the sprite to end empty bar piece,\

### unique bar
a series of data that a unique bar needs, none should be missing(use let or const).\
bar_id={val,max,xs,ys,tc,fms:[sprites]};
br_id = bar name,\
val = start bar value,\
max = max bar value,\
xs = x axis size(pixels),\
ys = y axis size(pixels),\
tc = Use the color that will become transparent on the outside of the Sprite,\
fms: [sprites] List with each number, each sprite of each frame of the bar from empty to full.\

### icons bar
a series of data that a icons bar needs, none should be missing(use let or const).\
bar_id={val,max,xs,ys,sp,tc,x_val,y_val,};
br_id = bar name,\
val = start bar value,\
max = max bar value,\
xs = x axis size(pixels),\
ys = y axis size(pixels),\
sp = space between icons,\
tc = Use the color that will become transparent on the outside of the Sprite,\
x_val = if the icon bars move on the x-axis (creation order),\
y_val = if the icon bars move on the y-axis (creation order),\
hh = whether the icons contain parts that are half-filled or only empty and full,\
se = whether empty icons should appear or not,\
sf =  number of value that indicates the sprite to full icon,\
sey =  number of value that indicates the sprite to empty icon,\
sh =  number of value that indicates the sprite to half icon(if hh is active).\

## functions: 
### mouse updates:
function: mouse_up() without arguments\
It is only used to update the mouse and is required for any other function to work (it is recommended to place it in the first lines of the function "TIC").

### button area:
function: btar(bt,x,y)\
arguments: \
bt = button name,\
x = x position of button,\
y = y position of button,\
return: bool-if the mouse is over the specified button at the specified coordinates(The same button but in different coordinates is considered another instance, or in other words, it is false).

### button held:
function: bthd(bt,x,y)\
arguments: \
bt = button name,\
x = x position of button,\
y = y position of button,\
return: bool-if you are clicking on that specific instance (left click between the initial and final position of the button)

### button pressed:
function: btpr(bt,x,y)\
arguments: \
bt = button name,\
x = x position of button,\
y = y position of button,\
return: bool - true on the first frame the button was pressed;

### button released:
function: btrl(bt,x,y)\
arguments: \
bt = button name,\
x = x position of button,\
y = y position of button,\
return: bool - true on the first frame the button was released;

### render button:
function: rdbt(bt,x,y,fl)\
arguments: \
bt = button name,\
x = x position of button,\
y = y position of button,\
sc = scale; (optional),\
fl = flip (optional,sprite) values:  - 0 = No Flip - 1 = Flip horizontally - 2 = Flip vertically - 3 = Flip both vertically and horizontally;\
Makes the button render on the screen.

### slide update value
function sluv(sl,x,y)
arguments: \
sl = slide name,\
x = x position of slide,\
y = y position of slide,\
This allows the slide to be updated frame by frame.

### slide render
function: rdsl(sl,x,y,fl)
arguments: \
sl = slide name,\
x = x position of slide,\
y = y position of slide,\
sc = scale; (optional),\
fl = flip (optional,sprite) values:  - 0 = No Flip - 1 = Flip horizontally - 2 = Flip vertically - 3 = Flip both vertically and horizontally;\
Makes the slide render on the screen.

### bar set
function: bst(bar,val)
arguments: \
bar = bar name,\
val = numerical value;\
sets the value of a bar of any type to a specific value.

### bar addiction
function: badd(bar,val)
arguments: \
bar = bar name,\
val = numerical value;\

adds a certain value to the value of a bar of any type.

### bar subtraction
function: bsub(bar,val)
arguments: \
bar = bar name,\
val = numerical value;\
remove a certain value to the value of a bar of any type.

### render continuous bar 
function rdbrct(bar,x,y,sc,rt)\
bar = bar name,\
x = x position of button,\
y = y position of button,\
sc = scale(optional),\
rt= rotate(sprite,optional);\
Makes the continuos bar render on the screen.

### render unique bar 
function rdbrct(bar,x,y,sc,rt)\
bar = bar name,\
x = x position of button,\
y = y position of button,\
sc = scale(optional),\
rt= rotate(sprite,optional),\
fl = flip (optional,sprite) values:  - 0 = No Flip - 1 = Flip horizontally - 2 = Flip vertically - 3 = Flip both vertically and horizontally;\
Makes the unique bar render on the screen.

### render icon bar 
function rdbrct(bar,x,y,sc,rt)\
bar = bar name,\
x = x position of button,\
y = y position of button,\
sc = scale(optional),\
rt= rotate(sprite,optional),\
fl = flip (optional,sprite) values:  - 0 = No Flip - 1 = Flip horizontally - 2 = Flip vertically - 3 = Flip both vertically and horizontally;\
Makes the icon bar render on the screen.
