import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync"

const ai = new GoogleGenAI({apiKey:"AIzaSyA0Kfn3JyBOtisFp5RLDMwMmcfHDolLviM"});


async function main() {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history:[],
    config:{
        systemInstruction:`you are a coding tutor
        strict rule to follow
        --you will only answer the question related to coding
        --do not reply to anything if not related to coding
        `
    },
    
  });

  while(true){
    const question=readlineSync.question("Ask me a question")
    if(question==="exit"){
        break;
    }
    const response=await chat.sendMessage({
        message:question
    })
    console.log(response.text)

  }

}
 

await main();
