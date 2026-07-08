import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from google import genai
from google.genai import types
from gtts import gTTS
import base64
import io

app = FastAPI(title="Voice AI Assistant Backend")

# Enable CORS so your HTML frontend can communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Gemini Client
# Ensure you set your environment variable: export GEMINI_API_KEY="your-key-here"
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is not set!")

client = genai.Client(api_key=GEMINI_API_KEY)

# Request schema from frontend
class VoiceCommandRequest(BaseModel):
    text_input: str  # The transcribed text from the user's mic

# Structured Output schema for Gemini to force clean, predictable parsing
class AIActionResponse(BaseModel):
    spoken_response: str  # What the app will read out loud to the blind user
    action_to_execute: str  # e.g., "Open Phone", "Turn on Flashlight", "None"
    status: str  # "Success" or "Error" or "Clarification Needed"

SYSTEM_INSTRUCTION = """
You are an advanced real-time voice assistant built into a phone specifically designed to help blind and visually impaired individuals navigate their phone and environment safely. 
Your primary task is to interpret user spoken commands and map them to phone actions, while providing clear, comforting, and highly descriptive spoken audio feedback.

Available System Actions you can trigger:
- "Open Phone" (For calling)
- "Open Messages" (For texting)
- "Open Camera" (For obstacle detection / scanning environment)
- "Turn on Flashlight" (For lighting up paths)
- "Open Settings"
- "Read Notifications"
- "None" (If it's just a general question or conversation)

Be concise but highly practical in your spoken_response. If a user asks to navigate somewhere or look around, tell them you are launching the camera feature to assist.
"""

@app.post("/api/command", response_class=JSONResponse)
async def process_voice_command(payload: VoiceCommandRequest):
    try:
        user_text = payload.text_input.strip()
        if not user_text:
            raise HTTPException(status_code=400, detail="Input text cannot be empty")

        # 1. Query Gemini using the correct Structured Outputs format
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=user_text,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
                response_mime_type="application/json",
                response_schema=AIActionResponse,
                temperature=0.3,
            ),
        )

        # 2. Parse the structured JSON results safely
        # response.text will reliably match the AIActionResponse Pydantic structure
        ai_data = AIActionResponse.model_validate_json(response.text)

        # 3. Generate Audio (Text-to-Speech) for accessibility
        # We wrap it in an in-memory bytes buffer and encode it in Base64 
        # so it can be streamed directly inside the JSON response to the browser.
        tts = gTTS(text=ai_data.spoken_response, lang='en', slow=False)
        fp = io.BytesIO()
        tts.write_to_fp(fp)
        fp.seek(0)
        
        audio_base64 = base64.b64encode(fp.read()).decode('utf-8')

        return {
            "spoken_response": ai_data.spoken_response,
            "action_to_execute": ai_data.action_to_execute,
            "status": ai_data.status,
            "audio_data": f"data:audio/mp3;base64,{audio_base64}"
        }

    except Exception as e:
        print(f"Error processing backend request: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)