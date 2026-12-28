# Webserver 'MyHttpsDateBook' using NodeJS

<img src="screenshots/page-intro.png">

## Description

'MyHttpsDateBook' is a simple multi language date book webserver.
it shows appointments within a monthly based calendar view.
clicking on an appointment icon within the view opens the respective text message.

'MyHttpsDateBook' is explicitly desingned for Linux distributions like RasberryPi-OS or Debian.
it is based on NodeJS and uses the module "express", which is an efficient and stable multiple-access web-server using low cpu load and low memory.
the low power-footprint of 'MyHttpsDateBook' makes it suitable to run even on RaspberryPi-Zero or older RasberryPi-2B as a reliable 24/7 web-system.


main features of 'MyHttpsDateBook':
* is a complete multiple access, stand alone webserver.
* includes express, socket.io, https, w3.css, ejs.
* uses cookie management for user specific language and theme settings.
* supports color switching of web-pages using multiple predefined w3.css-themes.
* includes multilevel message logging. 
* checks port usage during startup to support autostart with cronjob and systemctl.
* supports multiple languages.
* implements login authentication for multiple users.
* uses an ejs-header with menubar and submenus.
* contains web-pages for system-info, log-messages and example-views.
* requires extremly low cpu load during runtime.
* if required, generates comprehensive log-messages in console or log-file, to be used for analysis and trouble shooting.
* uses simple json files as database for appointments - no database server is used.
* appointments are stored in pre-configured json-files (one json file per year).
* appointments are managed with json-files using a simple text editor (no graphical interface).


this article describes the installation of 'MyHttpsDateBook' on a Linux distribution.
use 'MyHttpsDateBook' at own risk.

```
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Requirements
* RaspberryPi with RaspberryPi-OS installed.
* NodeJS v24.x or newer.

 

## Dependencies

'MyHttpsDateBook' is using the following NodeJS modules (reference to file "package.json"):
* date-and-time
* ejs
* express
* express-session
* passport
* passport-local
* socket.io
* tcp-port-used


## Installation

this article explains the installation of 'MyHttpsDateBook' on a Linux distribution.
during the installation an access to the internet is required.


### checking NodeJS
make sure NodeJS is available on the host using the following commands:
```
> /usr/bin/node -v
...
> /usr/bin/npm -v
...
```

### installing 'MyHttpsDateBook'

```
# download the zip-file 'NodeJS_MyHttpsDateBook-main.zip' from github to your local host.
# create a sub-directory...
> mkdir -p /opt/node-www

# copy the zip-file into the created sub-directory...
> cp NodeJS_MyHttpsDateBook-main.zip /opt/node-www/

# extract the zip-file...
> cd /opt/node-www
> unzip NodeJS_MyHttpsDateBook-main.zip
...

# rename the directory...
> mv NodeJS_MyHttpsDateBook-main MyHttpsDateBook

# install all required modules to be used by MyHttpsDateBook...
> cd /opt/node-www/MyHttpsDateBook/
> npm install
...

# set file attributes...
> chmod -R 764 /opt/node-www/MyHttpsDateBook

# installation completed...
...
```


### starting 'MyHttpsDateBook' manually
```
> cd /opt/node-www/MyHttpsDateBook
> ./Main.js
...
webserver is listening at https://hostname:9031
...
```


### accessing 'MyHttpsDateBook' in web-browser

if 'MyHttpsDateBook' has started successfully, it displays its URL within the console view.
open a web-browser and enter the url (e. g. <https://hostname:9031>).

in the login-webpage enter username 'admin' and password 'admin'.
all parameter for port, username and password are defined in file ./MyHttpsDateBook/js/MyGlobals.js.
any changes in file 'MyGlobals.js' require a restart of the webserver.


## Using 'MyHttpsDateBook'

'MyHttpsDateBook' has no graphic interface for managing appointments.
all appointments are stored in json-files and need to be managed using a simple text editor.


there are pre-defined icons for waste bin appointments:
* "trash_black"
* "trash_yellow"
* "trash_brown"
* "trash_blue"
* "trash_red"

there are pre-defined icons for avantar appointments:
* "avantar_red"
* "avantar_green"

there are pre-defined icons for info appointments:
* "info_red"
* "info_blue"
* "info_yellow"
* "info_green"

### adding, changing and deleting appointments

each appointment starts with "date-->info".
the format of the date is "DD.MM.YYYY".
the "-->" between "date" and "info" is mandatory.

new appointments need to be added within the appropriate types (no limits).
changes of appointments do not require a restart of the web-browser.

for each year a new file need to be created.
the filename must keep the format "datebook_YEAR.json".
for example:
* "datebook_2027.json" to be used for the year 2027.
* "datebook_2028.json" to be used for the year 2028.
...

the appointmnet files of 'MyHttpsDateBook' reside within the directory "/opt/node-www/MyHttpsDateBook/inventory".

```
> cd /opt/node-www/MyHttpsDateBook/inventory
# content example:
> vi datebook_2027.json
{
  "appointment": {
    "trash_black": 
      "28.01.2027-->Residual Waste...",
      "24.03.2027-->Residual Waste...",
      "21.05.2027-->Residual Waste...",
      "15.07.2027-->Residual Waste...",
      "09.09.2027-->Residual Waste...",
      "04.11.2027-->Residual Waste...",
      "29.12.2027-->Residual Waste..."
    ],
    "trash_yellow": [
      "14.01.2027-->Yellow Waste...",
      "10.03.2027-->Yellow Waste...",
      "07.05.2027-->Yellow Waste...",
      "01.07.2027-->Yellow Waste...",
      "28.08.2027-->Yellow Waste...",
      "21.10.2027-->Yellow Waste...",
      "15.12.2027-->Yellow Waste..."
    ],
    "trash_brown": [
      "07.01.2027-->Organic Waste...",
      "04.03.2027-->Organic Waste...",
      "29.04.2027-->Organic Waste...",
      "13.05.2027-->Organic Waste...",
      "24.06.2027-->Organic Waste...",
      "05.08.2027-->Organic Waste...",
      "30.09.2027-->Organic Waste...",
      "25.11.2027-->Organic Waste...",
      "08.12.2027-->Organic Waste...",
    ],
    "trash_blue": [
      "29.01.2027-->Paper Waste...",
      "23.04.2027-->Paper Waste...",
      "16.07.2027-->Paper Waste...",
      "08.10.2027-->Paper Waste...",
      "30.12.2027-->Paper Waste..."
    ],
    "trash_red": [
      "08.04.2027-->Hazardous Waste...",
      "17.08.2027-->Hazardous Waste..."
    ],
    "avantar_red": [
      "29.01.2027-->Meeting at 08:40 hours...",
      "07.04.2027-->Something at 13:30 hours..."
    ],
    "avantar_green": [
	  "03.04.2027-->Meeting at 08:40 hours...",
      "18.08.2027-->Something at 12:30 hours..."
	],
    "info_red": [
      "11.03.2027-->Meeting at 08:40 hours...",
      "26.06.2027-->Something at 11:40 hours..."
    ]
  }
}
...
```


### managing user accounts
to add, remove or change user accounts in 'MyHttpsDateBook', edit file "users.json"
```
> cd /opt/node-www/MyHttpsDateBook
> vi users.json
{
  "admin": {
    "password": "admin",
    "role": "admin"
  },
  "user1": {
    "password": "user1",
    "role": "user"
  },
  "user2": {
    "password": "user2",
    "role": "user"
  },
  "user3": {
    "password": "user3",
    "role": "user"
  }
}
```



## Screenshots

### login page:

<img src="screenshots/page-login.png">

### main page:

<img src="screenshots/page-main.png">

### language selection:

<img src="screenshots/page-language.png">

### theme color selection:

<img src="screenshots/page-theme.png">



## Customizing 'MyHttpsDateBook'

### autostarting 'MyHttpsDateBook' using systemctl
```
# commands to setup 'MyHttpsDateBook' in systemctl to be used as a daemon
> su
> cp /opt/node-www/MyHttpsDateBook/MyHttpsDateBook.service /etc/systemd/system/MyHttpsDateBook.service
> chmod 644 /etc/systemd/system/MyHttpsDateBook.service

# setup, enable and start the service 'MyHttpsDateBook':
> systemctl enable MyHttpsDateBook
> systemctl daemon-reload
> systemctl start MyHttpsDateBook
> systemctl list-unit-files | grep MyHttpsDateBook
...

# commands to stop, restart and check 'MyHttpsDateBook' with systemctl:
> su
> systemctl stop MyHttpsDateBook
> systemctl restart MyHttpsDateBook
> systemctl status MyHttpsDateBook
> systemctl | grep MyHttpsDateBook
...
```


### autostarting 'MyHttpsDateBook' using crontab
```
> su
> crontab -e
...
* * * * *      /opt/node-www/MyHttpsDateBook/Main.js &
...
```


### changing the port number of 'MyHttpsDateBook'
to change the port number used by 'MyHttpsDateBook' edit file "MyGlobals.json"
```
> cd /opt/node-www/MyHttpsDateBook/js
> vi MyGlobals.json
...
G_PORT: 9031,
...
# restarting 'MyHttpsDateBook'...
> systemctl restart MyHttpsDateBook
```


### generating your own private TLS certificate for 'MyHttpsDateBook'
if required, generate your own TLS certificate and replace the following certificate files within 'MyHttpsDateBook':
* '/opt/node-www/MyHttpsDateBook/tls/cert.pem' 
* '/opt/node-www/MyHttpsDateBook/tls/key.pem'


### ensuring a secure login to 'MyHttpsDateBook'
to ensure a secure login procedure, deactivate 'auto-login' in the web-browser.
for example, to disable 'auto-login' in Firefox set 'signon.autofillForms==false' in 'about:config'.


## Removing 'MyHttpsDateBook'
```
# stopping and removing the service 'MyHttpsDateBook'
> su
> systemctl stop MyHttpsDateBook
> systemctl disable MyHttpsDateBook
> rm /etc/systemd/system/MyHttpsDateBook
# remove 'MyHttpsDateBook'
> cd /opt/node-www/
> rm -rf MyHttpsDateBook
# removal of 'MyHttpsDateBook' completed...
```


## Trouble Shooting

problem:
'MyHttpsDateBook' does not work properly after an update of some of its modules.

solution:
```
# check the current version of 'socket.io':
> more /opt/node-www/MyHttpsDateBook/package.json
...
"socket.io": "^4.8.4"
...

# if another version of 'socket.io' has been installed (e. g. after an update) do the following...
> su
# stop 'MyHttpsDateBook'...
> systemctl stop MyHttpsDateBook

# update the file 'socket.io.js' within MyHttpsDateBook'...
> cd /opt/node-www/MyHttpsDateBook
> cp ./node_modules/socket.io/client-dist/socket.io.js ./js_client/

# start 'MyHttpsDateBook'...
> systemctl start MyHttpsDateBook
```



## Acknowledgments

https://w3schools.dev/w3css/6/w3.css

my inspirations:
* the features of NodeJS powerful webserver module "express".

