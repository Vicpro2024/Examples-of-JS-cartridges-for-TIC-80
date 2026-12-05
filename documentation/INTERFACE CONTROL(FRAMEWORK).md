# interface control documentaion

## data groups:
### buttons:
a series of data that a button needs, none should be missing(use const or let).
bt_r={xs,ys,on_s,off_s,sc,fl,-tc}


## functions:

### mouse updates:
function: mouse_up() without arguments
It is only used to update the mouse and is required for any other function to work (it is recommended to place it in the first lines of the function "TIC").

### button area:
function: btar(bt,x,y)
arguments: 
bt = button name,
x = x position of button,
y = y position of button;
return: true if the mouse is over the specified button at the specified coordinates(The same button but in different coordinates is considered another instance, or in other words, it is false).
