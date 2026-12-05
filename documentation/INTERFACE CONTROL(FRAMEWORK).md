# interface control documentaion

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
