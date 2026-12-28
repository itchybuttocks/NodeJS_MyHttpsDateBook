'use strict';


var socket = io();


/*******************************/


function pageInit()
{
  socket.emit("eventSystemInfo");
  socket.emit("eventSessionCount");
}



function buttonExit()
{
  socket.emit("eventExit");
}



// display system info...
socket.on("eventUpdateSystemInfo", function(data)
{
  document.getElementById("data").innerHTML = data;
});



socket.on("eventSessionCountResult", function(data)
{
  document.getElementById("session_count").innerHTML = data;
});


socket.on('connect', function()
{
  document.getElementById('status').innerText = "status: connected";
  document.getElementById('socket-id').innerText = "socket-id: " + socket.id;

  socket.emit('whoami', function(username)
  {
    document.getElementById('username').innerText = "username: " + username;
  });
});



socket.on('disconnect', function()
{
  document.getElementById('status').innerText = 'disconnected';
  document.getElementById('socket-id').innerText = '-';
});

 