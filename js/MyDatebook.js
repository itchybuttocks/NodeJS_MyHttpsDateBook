'use strict';


// importing modules using ES6 syntax...
import fs from "fs";
import path from "path";

// import global constants...
import
{
  globals
}
from "./MyGlobals.js";


/***************************************/


class MyDatebook
{
  TrashBlack = [];
  TrashBlue = [];
  TrashBrown = [];
  TrashYellow = [];
  TrashRed = [];
  AvantarRed = [];
  AvantarGreen = [];
  InfoRed = [];
  InfoYellow = [];
  InfoGreen = [];
  InfoBlue = [];
  
  // initialize current month, year and day...
  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();
  currentDay = this.currentDate.getDate();
  
  currentYear2 = this.currentYear;
  
  constructor()
  {}


  /**
   * goes to next month...
   */
  nextMonth(language)
  {
    myLog.debug("nextMonth()");

    if (this.currentMonth == 11)
      {
      this.currentMonth = 0;
      this.currentYear = this.currentYear + 1;
      }
    else
      {
      this.currentMonth = this.currentMonth + 1;
      }

    return this.showMonth(language, this.currentYear, this.currentMonth);
  }


  /**
   * goes to previous month...
   */
  previousMonth(language)
  {
    myLog.debug("previousMonth()");

    if (this.currentMonth == 0)
      {
      this.currentMonth = 11;
      this.currentYear = this.currentYear - 1;
      }
    else
      {
      this.currentMonth = this.currentMonth - 1;
      }

    return this.showMonth(language, this.currentYear, this.currentMonth);
  }


  /**
   * shows current month...
   */
  showcurrentMonth(language)
  {
    myLog.debug("showcurrentMonth()");

    // set the current date...
    this.currentDate = new Date();
    this.currentMonth = this.currentDate.getMonth();
    this.currentYear = this.currentDate.getFullYear();
    this.currentDay = this.currentDate.getDate();
    return this.showMonth(language);
  }



  /**
   * adds leading zeros if required...
   */
  pad(num, size)
  {
    let s = "000000000" + num;
    return s.substring(s.length - size);
  }



  /**
   * shows month (year, month)
   */
  showMonth(language)
  {
    myLog.debug("showMonth(" + language + ")");

    this.readAppointmentFile(this.currentYear);

    // first day of the week in the selected month
    let firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 0).getDay();

    // last day of the selected month
    let lastDateOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

    // last day of the previous month
    let lastDayOfLastMonth = this.currentMonth == 0 ? new Date(this.currentYear - 1, 11, 0).getDate() : new Date(this.currentYear, this.currentMonth, 0).getDate();

    let strHtml = "<div class='w3-container w3-theme'>";
    strHtml += "<table class='w3-auto w3-hoverable w3-hover-theme'>";

    // write selected month and year
    strHtml += "<thead><tr class='w3-theme-l1'>";
    strHtml += "<td class='w3-theme-l4'><button type='button' class='button previous gray' onclick='buttonPreviousMonth()' title='go to previous month...'></button></td>";
    strHtml += "<td class='w3-theme-l4' colspan='5'>" + this.getMonthName(language, this.currentMonth) + ' ' + this.currentYear + "</td>"; // headr with the name of the month...
    strHtml += "<td class='w3-theme-l4'><button type='button' class='button next gray' onclick='buttonNextMonth()' title='go to next month...'></button></td>";
    strHtml += "</tr></thead>";

    // write the header of the days of the week
    strHtml += "<tr class='days'>";

    for (let i = 0; i < 7; i++)
      {
      strHtml += "<td class='w3-theme-l4'>" + this.getDayName(language, i) + "</td>"; // header with the days of the week...
      }

    strHtml += "</tr>";

    // write the days...
    let i = 1;

    do
      {
      let dow = new Date(this.currentYear, this.currentMonth, i).getDay();

      // if Monday, start new row...
      if (dow == 1)
        {
        strHtml += "<tr>";
        }

      // if not Monday but first day of the month,
      // it will write the last days from the previous month
      else if (i == 1)
        {
        strHtml += "<tr>";
        let k = lastDayOfLastMonth - firstDayOfMonth + 1;

        for (let j = 0; j < firstDayOfMonth; j++)
          {
          //strHtml += "<td class='previousday'>" + k + "</td>";
          strHtml += "<td class='w3-theme'>" + k + "</td>"; // previous days of the last month...
          k++;
          }
        }

      // write the current day in the loop...
      let chk = new Date();
      let chkY = chk.getFullYear();
      let chkM = chk.getMonth();

      let iYear = this.currentYear;
      let iMonth = this.currentMonth + 1;
      let iDay = i;

      let strDate = this.pad(iYear, 4) + "-" + this.pad(iMonth, 2) + "-" + this.pad(iDay, 2);
      let varDate = new Date(strDate);

      let varTrashBrown = this.isAppointment(this.TrashBrown, varDate);
      let varTrashYellow = this.isAppointment(this.TrashYellow, varDate);
      let varTrashBlack = this.isAppointment(this.TrashBlack, varDate);
      let varTrashBlue = this.isAppointment(this.TrashBlue, varDate);
      let varTrashRed = this.isAppointment(this.TrashRed, varDate);
      let varAvantarRed = this.isAppointment(this.AvantarRed, varDate);
      let varAvantarGreen = this.isAppointment(this.AvantarGreen, varDate);
      let varInfoRed = this.isAppointment(this.InfoRed, varDate);
      let varInfoYellow = this.isAppointment(this.InfoYellow, varDate);
      let varInfoGreen = this.isAppointment(this.InfoGreen, varDate);
      let varInfoBlue = this.isAppointment(this.InfoBlue, varDate);

      strHtml += "<td class='";

      if (chkY == this.currentYear && chkM == this.currentMonth && i == this.currentDay)
        {
        //strHtml += "today";  // today...
        strHtml += "w3-pale-yellow"; // today...
        }
      else if (dow == 0 || dow == 6)
        {
        strHtml += "w3-theme-d2"; // weekend...
        }
      else
        {
        //strHtml += "otherday";  // otherday...
        strHtml += "w3-theme-l2"; // otherday...
        }

      // second class identifier used for setting bold number...
      if (varTrashBrown != null)
        {
        strHtml += " trashDay";
        }

      if (varTrashYellow != null)
        {
        strHtml += " trashDay";
        }

      if (varTrashBlack != null)
        {
        strHtml += " trashDay";
        }

      if (varTrashBlack != null)
        {
        strHtml += " trashDay";
        }

      if (varTrashRed != null)
        {
        strHtml += " trashDay";
        }

      if (varAvantarRed != null)
        {
        strHtml += " trashDay";
        }

      if (varAvantarGreen != null)
        {
        strHtml += " trashDay";
        }

      if (varInfoRed != null)
        {
        strHtml += " trashDay";
        }

      if (varInfoYellow != null)
        {
        strHtml += " trashDay";
        }

      if (varInfoGreen != null)
        {
        strHtml += " trashDay";
        }

      if (varInfoBlue != null)
        {
        strHtml += " trashDay";
        }

      strHtml += "'>";

      /****************/

      if (varTrashBrown != null)
        {
        let varText = strDate + ": " + varTrashBrown;
        strHtml += "<button type='button' class='button trash brown' \
			onclick='buttonAppointment(\"trash_brown\", \"" + varText + "\")' title='Biotonne...'></button>";
        }

      if (varTrashYellow != null)
        {
        let varText = strDate + ": " + varTrashYellow;
        strHtml += "<button type='button' class='button trash yellow' \
						onclick='buttonAppointment(\"trash_yellow\", \"" + varText + "\")' title='gelbe Mülltonne...'></button>";
        }

      if (varTrashBlack != null)
        {
        let varText = strDate + ": " + varTrashBlack;
        strHtml += "<button type='button' class='button trash black' \
						onclick='buttonAppointment(\"trash_black\", \"" + varText + "\")' title='Restmülltonne...'></button>";
        }

      if (varTrashBlue != null)
        {
        let varText = strDate + ": " + varTrashBlue;
        strHtml += "<button type='button' class='button trash blue' \
						onclick='buttonAppointment(\"trash_blue\", \"" + varText + "\")' title='Papiertonne...'></button>";
        }

      if (varTrashRed != null)
        {
        let varText = strDate + ": " + varTrashRed;
        strHtml += "<button type='button' class='button trash red' \
						onclick='buttonAppointment(\"trash_red\", \"" + varText + "\")' title='Sperrmüll...'></button>";
        }

      if (varAvantarRed != null)
        {
        let varText = strDate + ": " + varAvantarRed;
        strHtml += "<button type='button' class='button avantar red' \
						onclick='buttonAppointment(\"avantar_red\", \"" + varText + "\")' title='Avantar...'></button>";
        }

      if (varAvantarGreen != null)
        {
        let varText = strDate + ": " + varAvantarGreen;
        strHtml += "<button type='button' class='button avantar green' \
            onclick='buttonAppointment(\"avantar_green\", \"" + varText + "\")' title='Avantar...'></button>";
        }

      if (varInfoRed != null)
        {
        let varText = strDate + ": " + varInfoRed;
        strHtml += "<button type='button' class='button info red' \
						onclick='buttonAppointment(\"info_red\", \"" + varText + "\")' title='Info...'></button>";
        }

      if (varInfoYellow != null)
        {
        let varText = strDate + ": " + varInfoYellow;
        strHtml += "<button type='button' class='button info yellow' \
            onclick='buttonAppointment(\"info_yellow\", \"" + varText + "\")' title='Info...'></button>";
        }

      if (varInfoGreen != null)
        {
        let varText = strDate + ": " + varInfoGreen;
        strHtml += "<button type='button' class='button info green' \
            onclick='buttonAppointment(\"info_green\", \"" + varText + "\")' title='Info...'></button>";
        }

      if (varInfoBlue != null)
        {
        let varText = strDate + ": " + varInfoBlue;
        strHtml += "<button type='button' class='button info blue' \
            onclick='buttonAppointment(\"info_blue\", \"" + varText + "\")' title='Info...'></button>";
        }

      strHtml += i + "</td>";

      if (dow == 0)
        {
        strHtml += "</tr>"; // close the row on Sunday...
        }
      else if (i == lastDateOfMonth)
        {
        // if not Saturday, but last day of the selected month,
        // it will write the next few days from the next month
        let k = 1;

        for (dow; dow < 7; dow++)
          {
          //strHtml += "<td class='nextday'>" + k + "</td>";
          strHtml += "<td class='w3-theme'>" + k + "</td>"; // the next day of the next month...
          k++;
          }
        }

      i++;

      }
    while (i <= lastDateOfMonth);

    strHtml += "</tr></table></div>";

    return strHtml;
  }



  /**
   * starting months on january...
   */
  getMonthName(language, index)
  {
    let month = "xxx";

    switch (index)
      {
      case 0:
        month = language.january;
        break;

      case 1:
        month = language.february;
        break;

      case 2:
        month = language.march;
        break;

      case 3:
        month = language.april;
        break;

      case 4:
        month = language.may;
        break;

      case 5:
        month = language.june;
        break;

      case 6:
        month = language.july;
        break;

      case 7:
        month = language.august;
        break;

      case 8:
        month = language.september;
        break;

      case 9:
        month = language.october;
        break;

      case 10:
        month = language.november;
        break;

      case 11:
        month = language.december;
        break;
      }

    return month;
  }



  /**
   * starting days od the week on monday...
   */
  getDayName(language, index)
  {
    let day = "xxx";

    switch (index)
      {
      case 0:
        day = language.monday;
        break;

      case 1:
        day = language.tuesday;
        break;

      case 2:
        day = language.wednesday;
        break;

      case 3:
        day = language.thursday;
        break;

      case 4:
        day = language.friday;
        break;

      case 5:
        day = language.saturday;
        break;

      case 6:
        day = language.sunday;
        break;
      }

    return day;
  }



  isAppointment(array, varDate)
  {
    for (let i = 0; i < array.length; i++)
      {
      let strDate1 = array[i];
      let arr1 = strDate1.split("-->");
      let strDate2 = arr1[0];
      let arr2 = strDate2.split(".");
      let strDate3 = arr2[2] + "-" + arr2[1] + "-" + arr2[0];
      let varDate2 = new Date(strDate3);

      if (varDate.getFullYear() == varDate2.getFullYear() && varDate.getMonth() == varDate2.getMonth() && varDate.getDate() == varDate2.getDate())
        {
        return arr1[1];
        }
      }

    return null;
  }



  readAppointmentFile(year)
  {
    myLog.debug("readAppointmentFile()");

    this.TrashBlack = [];
    this.TrashBlue = [];
    this.TrashBrown = [];
    this.TrashYellow = [];
    this.TrashRed = [];
    this.AvantarRed = [];
    this.InfoRed = [];
    this.InfoYellow = [];
    this.InfoGreen = [];
    this.InfoBlue = [];

    let strFilename = "datebook_" + year + ".json"; // appointments of this year...

    try
      {
      let filePath = path.join(globals.G_INVENTORY, strFilename);
      
      if (fs.existsSync(filePath) == false)
        {
        myLog.debug("file " + filePath + " does not exist...");
        return;
        }

      let strData = fs.readFileSync(filePath, "utf8");
      let jsonData = JSON.parse(strData);

      if (typeof jsonData.appointment === 'undefined')
        {
        myLog.error("error, alias '" + jsonData.appointment + "' not defined...");
        }
      else
        {
        for (let i in jsonData.appointment.trash_black)
          {
          this.TrashBlack.push(jsonData.appointment.trash_black[i]);
          }

        for (let i in jsonData.appointment.trash_blue)
          {
          this.TrashBlue.push(jsonData.appointment.trash_blue[i]);
          }

        for (let i in jsonData.appointment.trash_yellow)
          {
          this.TrashYellow.push(jsonData.appointment.trash_yellow[i]);
          }

        for (let i in jsonData.appointment.trash_brown)
          {
          this.TrashBrown.push(jsonData.appointment.trash_brown[i]);
          }

        for (let i in jsonData.appointment.trash_red)
          {
          this.TrashRed.push(jsonData.appointment.trash_red[i]);
          }

        for (let i in jsonData.appointment.avantar_red)
          {
          this.AvantarRed.push(jsonData.appointment.avantar_red[i]);
          }

        for (let i in jsonData.appointment.avantar_green)
          {
          this.AvantarGreen.push(jsonData.appointment.avantar_green[i]);
          }

        for (let i in jsonData.appointment.info_red)
          {
          this.InfoRed.push(jsonData.appointment.info_red[i]);
          }

        for (let i in jsonData.appointment.info_yellow)
          {
          this.InfoYellow.push(jsonData.appointment.info_yellow[i]);
          }

        for (let i in jsonData.appointment.info_green)
          {
          this.InfoGreen.push(jsonData.appointment.info_green[i]);
          }

        for (let i in jsonData.appointment.info_blue)
          {
          this.InfoBlue.push(jsonData.appointment.info_blue[i]);
          }
        }
      }
    catch (err)
      {
      myLog.error("error, " + err);
      }

    myLog.debug("reading file '" + strFilename + "' finished...");
  }


  /*** class ***/
}


/**********************************************/


// exporting using ES6 syntax...
export
{
  MyDatebook
};

