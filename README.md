# LLM-OUTPUT-VALIDATOR

It is a middleware system that validates the LLM outputs until it matches the JSON schema.

Install Ollama 
-> https://ollama.com

Pull a model
*Recommended lightweight model : qwen2.5:3b*
Pull the model : ollama pull qwen2.5:3b
Run Ollama : ollama run qwen2.5

Installing Modules 
-> npm run dev

Start the Server 
-> node server.js 
or
-> npm start
It will run on : http://localhost:3000

API testing : Thunder Client (lightweight API testing Extention for VS Code)
APi Usage : POST

#Example
*JSON Parameter (Request)*
{
  "prompt": "My Name is ABCD and my age is ten years old"
}

*Response*
{
  "success": true,
  "attempts": 1,
  "data": {
    "name": "ABCD",
    "age": 10
  }
}

*Work Flow*
User prompt -> LLM response -> Validate using ZOD -> Invalid JSON? -> Retry with correct prompt -> Returns valid JSON.

#For following the Instruction of the .env examples, make sure to create a .env file.
