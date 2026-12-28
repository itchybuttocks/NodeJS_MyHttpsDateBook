'use strict';



function onClick(index)
{
  setCookie("MyHttpsDateBook-language", index, 30);
  window.location = "page-languages"; // restarting the current webpage through the webserver...
}
