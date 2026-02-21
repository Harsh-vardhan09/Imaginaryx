import express, { response } from "express";
import * as dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const Router = express.Router();

const OpenAIApi = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Router.route('/').get((req,res)=>{
//     res.send("hello from imaginaryx")
// })

Router.route("/").post(async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log(req.body);

    const aiResponse = await OpenAIApi.images.generate({
      prompt,
      n: 1,
      size: "1024x1024",
      response_format: "b64_json",
    });

        if (!aiResponse || !aiResponse.data) {
        return res.status(500).json({ error: "No image returned" });
        }

        const image = aiResponse.data[0].b64_json;
        res.status(200).json({ photo: image });
  } catch (error) {
    console.log(error);
    res.status(500).send(error?.response.data.error.message);
  }
});

export default Router;
