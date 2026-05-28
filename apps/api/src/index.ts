import express from "express";
import  { createUserSchema } from "@peer-class/utils";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import cors from "cors";
import { appRouter } from "@peer-class/trpc";

const app = express();
app.use(express.json());
app.use(cors(
    {
        origin: "http://localhost:3000",
        credentials: true
    }
));

app.use("/trpc",createExpressMiddleware({
    router: appRouter,
}))


const PORT = process.env.PORT || 5000;

// app.get("/health", (req, res) => {
//     return res.json({
//         message: "Server is running"
//     })
// })

// app.post("/signup",     (req, res) => { 
//     const result = createUserSchema.safeParse(req.body); 

//     if(!result.success){
//         const message = result.error.issues.map((issue) => issue.message).join(", ");
//         return res.status(400).json({
//             message: message
//         })
//     } 

//     console.log(result.data); 

//     return res.status(200).json({
//         message: "User created successfully"
//     })
// })




app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});