import express, { Request, Response } from 'express';
import session from 'express-session';
const app = express();
import passport from "./config/passport"
import router from './routes/auth';
import mongoose, { mongo } from 'mongoose';
const PORT = 3000;

app.use(session(
    {
        secret: "asdfasdfasdf",
        resave: false,
        saveUninitialized:true,
        cookie: { maxAge: 60 * 60 * 1000 } ,
    }
))

app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req: Request, res: Response) => {
    res.send(`
        <h1> Login wiht google </h1>
        <a href="/auth/google" > Login </a>
        
        `)
})

app.use("/auth", router);

mongoose.connect(process.env.MONGO_URI!).then(() => {
    console.log("db connected");
    app.listen(PORT, () => {
        console.log("Server is listening " + PORT);
    })
})