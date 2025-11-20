import express from "express"; // This line imports express and file-system so as to use Express to build my server, and FS to save data to a file
import fs from "fs";
import axios from "axios"; // added for sending data to other servers
import syncData from "./syncData.js";

const app = express();
const PORT = 3000; //Build me a new server by calling express(), store it in app and make it listen through door number 3000.

app.use(express.json()); //This line allows your server to understand the data that comes in as JSON (like { "name": "Amanda" }).
//Without this, your app wouldn’t understand the data people send to it.

let database = {}; //Make me an empty box where I can keep my data temporary

app.post("/set", async (req, res) => {
  //it tells your server what to do when someone sends data to /set
  let data = req.body; //req → means “the request someone sent”.
  // res → means “the response the server will send back”.
  //req.body is the actual data that the person sent.
  //You save it in a variable called data. When someone sends data to /set, take that data and call it or save it in data

  try {
    // if file already exists, read it first so we don't lose old data
    if (fs.existsSync("./databases/db.json")) {
      //checks if database.json already exist,
      database = JSON.parse(fs.readFileSync("./databases/db.json")); //read its content and loads it back in the database.json
    } //then loops and adds new data to it and save the old and new

    for (let set in data) {
      //This is a loop that goes through every item inside the data-variable that was sent.
      let key = data[set].key; //this is for the key of the data that was sent to /set
      let value = data[set].value; //this is for the value of the data that was sent to /set

      database[key] = value; // this means in my memory box called database, store the value under this key.
    }

    //save to file
    fs.writeFileSync("./databases/db.json", JSON.stringify(database, null, 2)); //This takes everything inside your memory box (database) and saves it to a file named database.json.
    //JSON.stringify(database, null, 2) means:Turn my data into nice-looking JSON text with spaces.

    // 🟢 Call syncData after saving data successfully
    syncData(http://localhost:${PORT}, data);
    
  } catch (error) {
    // if an error occures in the try block,
    console.log("An error occurred while storing the data", error); //prints an error message in the terminal.
    return res
      .status(201)
      .json({ message: "An error occurred while storing data" }); // and send back a message to the person who sent the request, telling them an error happened.
  }

  res.status(201).json({ message: "data stored" }); //if everything is done successfully, your app replies with this message
});

app.get("/get", (req, res) => {
  //when a user sends a request to the /get,
  try {
    // Read the file to make sure we return the latest data
    if (fs.existsSync("./databases/db.json")) {
      // if the databae.json file exist,
      let fileData = fs.readFileSync("./databases/db.json"); //read the data in the file and save in fileData
      let parsedData = JSON.parse(fileData); // convert the data in fileData into a JSON format and store in parseData
      res.status(200).json(parsedData); //then return the content of the file that was stored in parseData in a JSON fromat
    } else {
      res.status(200).json({ message: "No data found" }); // otherwise return this message
    }
  } catch (error) {
    //if an error occured while executing the try block,
    console.log("An error occurred while reading data:", error); //return thi message to the terminal
    res.status(500).json({ message: "Error reading data" }); //and return this error to the requester of the data.
  }
});

app.listen(PORT, () => {
  //This is the line that actually starts your server.
  console.log("app running on port", PORT); //When you run the server, this will show this message
});


