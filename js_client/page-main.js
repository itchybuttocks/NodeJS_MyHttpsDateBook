'use strict';


const socket = io();
//var socket = io.connect();

// get the modal...
var modal = document.getElementById("myModal");

// get the <span> element that closes the modal...
var span = document.getElementsByClassName("close")[0];

// when the user clicks on <span> (x), close the modal...
span.onclick = function()
{
  modal.style.display = "none";
}

// when the user clicks anywhere outside of the modal, close it...
window.onclick = function(event)
{
  if (event.target == modal)
    {
    modal.style.display = "none";
    }
}

function pageInit()
{
  socket.emit("eventReloadData");
}


socket.on("appointment-data", function(data)
{
  document.getElementById("data").innerHTML = data;
});


function buttonPreviousMonth()
{
  socket.emit("eventPreviousMonth");
}


function buttonNextMonth()
{
  socket.emit("eventNextMonth");
}


/**
 * message channel used for pop-up message window on webpage...
 */
function buttonAppointment(item, data)
{
  //alert("eventButtonAppointment --> " + data);

  socket.emit("eventButtonAppointment", item, data);
}


/**
  * message channel used for pop-up message window on webpage...
  */
socket.on("eventButtonAppointmentResult", function(item, data)
{
  //alert("eventButtonAppointmentResult --> " + data);

  document.getElementById("modalMessage").innerHTML = data;
  modal.style.display = "block";
});



   const socketIdSpan = document.getElementById('socket-id');
   const usernameSpan = document.getElementById('username');
   const statusSpan = document.getElementById('status');

   socket.on('connect', () => {
     statusSpan.innerText = 'connected';
     socketIdSpan.innerText = socket.id;

     socket.emit('whoami', (username) => {
     usernameSpan.innerText = username;
     });
   });

   socket.on('disconnect', () => {
     statusSpan.innerText = 'disconnected';
     socketIdSpan.innerText = '-';
     });

 
