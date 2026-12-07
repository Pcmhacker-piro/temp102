import express from "express";
import { prismaClient } from "../../packages/db";

const app = express();
app.use(express.json());

app.post('/user', async (req, res) => {
    console.log("hi there")
    const { username, password } = req.body ?? {};
    if (!username || !password) {
        res.status(400).json({ error: "username and password are required" });
        return;
    }

    try {
        const data = await prismaClient.user.create({
            data: {
                username,
                password
            }
        });

        res.json({
            id: data.id
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            error: "user creation failed"
        });
    }
})

app.get('/',(req,res) =>{
    res.json({
        message:"Server is running"
    })
})
app.listen(3001, () => {
    console.log("Server started on port 3001")
})