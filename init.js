const mongoose = require('mongoose');
const Chat = require('./models/chat.js');

main()
    .then(()=>{
        console.log("Database connected successfully");
    })
    .catch((err)=>{
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

let allChats=[
    {
        from: "Manoj",
        to: "Praveen",
        msg: "Where are you going?",
        created_at: new Date()
    },
    {
        from: "Praveen",
        to: "Manoj",
        msg: "I'm going to college.",
        created_at: new Date()
    },
    {
        from: "Ravi",
        to: "Manoj",
        msg: "Did you complete the assignment?",
        created_at: new Date()
    },
    {
        from: "Manoj",
        to: "Ravi",
        msg: "Yes, I submitted it yesterday.",
        created_at: new Date()
    },
    {
        from: "Suma",
        to: "Praveen",
        msg: "Are you attending the workshop tomorrow?",
        created_at: new Date()
    },
    {
        from: "Praveen",
        to: "Suma",
        msg: "Yes, I'll be there at 10 AM.",
        created_at: new Date()
    },
    {
        from: "Kiran",
        to: "Manoj",
        msg: "Let's play cricket this evening.",
        created_at: new Date()
    },
    {
        from: "Manoj",
        to: "Kiran",
        msg: "Sure, see you at the ground.",
        created_at: new Date()
    },
    {
        from: "Anitha",
        to: "Ravi",
        msg: "Can you send me the notes?",
        created_at: new Date()
    },
    {
        from: "Ravi",
        to: "Anitha",
        msg: "I'll send them in a few minutes.",
        created_at: new Date()
    },
    {
        from: "Praveen",
        to: "Kiran",
        msg: "Have you booked the movie tickets?",
        created_at: new Date()
    },
    {
        from: "Kiran",
        to: "Praveen",
        msg: "Yes, I booked four tickets.",
        created_at: new Date()
    },
    {
        from: "Suma",
        to: "Manoj",
        msg: "Happy Birthday, Manoj!",
        created_at: new Date()
    },
    {
        from: "Manoj",
        to: "Suma",
        msg: "Thank you so much!",
        created_at: new Date()
    },
    {
        from: "Anitha",
        to: "Praveen",
        msg: "Let's meet in the library after class.",
        created_at: new Date()
    }
];

// Chat.insertMany(allChats); 

// Chat.find()
//     .then((res)=>{
//         console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });