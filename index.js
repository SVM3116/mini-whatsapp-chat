const express = require('express');
const app = express();
const port = 5000;
const path = require('path');
const mongoose = require('mongoose');
const Chat = require('./models/chat.js');
const methodOverride = require('method-override');
const MyError = require("./MyError.js");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

main()
    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");

}

function asyncWrap(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch((err) => next(err));
    }
}

//INDEX ROUTE - GET ALL CHATS
app.get("/chats", asyncWrap(async (req, res, next) => {

    let chats = await Chat.find();
    // console.log(chats);
    res.render("index.ejs", { chats });


}));

//new route
app.get("/chats/new", (req, res) => {
    // throw new MyError(404, "Page not found");
    res.render("new.ejs");
});

//Create Route
app.post("/chats", asyncWrap(async (req, res, next) => {

    let { from, to, msg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });
    await newChat.save();
    res.redirect("/chats");

}));

app.get("/chats/:id/edit", asyncWrap(async (req, res, next) => {

    let { id } = req.params;
    let chat = await Chat.findById(id);
    if (!chat) {
        throw new MyError(404, "Chat not found");
    }
    res.render("edit.ejs", { chat });


}));

//update msg route
app.put("/chats/:id", asyncWrap(async (req, res, next) => {

    let { id } = req.params;
    let { msg: newMsg } = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(
        id,
        { msg: newMsg },
        { runValidators: true, new: true }
    );
    console.log(updatedChat);
    res.redirect("/chats");


}));

//DESTROY 
app.delete("/chats/:id", asyncWrap(async (req, res, next) => {

    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");


}));


app.get('/', (req, res) => {
    res.send('hello from simple server :)');
});


const handleValidationErr = (err)=>{
    console.log("This is Validation Error.......So please follow the rules");
    console.log(err.message);
    return err;
}

app.use((err,req,res,next)=>{
    console.log(err.name);
    if(err.name==="ValidationError"){
        err=handleValidationErr(err);
    }
    next(err);
})

app.use((err, req, res, next) => {
    let { status = 500, message = "SOME ERROR" } = err;
    res.status(status).send(message);
});

app.listen(port, () => {
    console.log('> Server is up and running on port : ' + port);
});

