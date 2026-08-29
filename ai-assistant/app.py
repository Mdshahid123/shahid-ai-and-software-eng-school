from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(title="Course AI Assistant")

class AskRequest(BaseModel):
    query: str
    courseName: str
    syllabus: List[dict]

class AskResponse(BaseModel):
    answer: str
    references: Optional[List[str]] = None

@app.post("/ask", response_model=AskResponse)
async def ask_question(request: AskRequest):
    query = request.query.lower()
    syllabus = request.syllabus
    course_name = request.courseName

    matches = []
    for module in syllabus:
        module_title = module.get("moduleTitle", "").lower()
        if query in module_title:
            matches.append(f"Module: {module['moduleTitle']}")
        for lecture in module.get("lectures", []):
            title = lecture.get("lectureTitle", "").lower()
            if query in title:
                matches.append(f"Lecture: {lecture['lectureTitle']} (in {module['moduleTitle']})")
            desc = lecture.get("lectureDescription", "").lower()
            if query in desc:
                matches.append(f"Lecture description: {lecture['lectureTitle']}")

    if matches:
        answer = f"I found the following about '{request.query}':\n" + "\n".join(matches[:5])
        references = matches[:3]
    else:
        answer = f"I couldn't find specific content about '{request.query}' in {course_name}. Try asking about a module or lecture name."

    return AskResponse(answer=answer, references=references)

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)