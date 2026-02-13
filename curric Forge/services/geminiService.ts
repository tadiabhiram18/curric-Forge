
import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, Curriculum, Task } from "../types";

export const verifyTaskSubmission = async (task: Task, submission: string): Promise<{ score: number; feedback: string; passed: boolean }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  const prompt = `
    Evaluation Protocol: AI-PROCTOR-V1
    Task Requirement: ${task.description}
    Knowledge Question: ${task.question}
    Expected Logic: ${task.expected_outcome}
    User Submission: "${submission}"

    Critique the submission for technical accuracy, depth, and adherence to the expected logic.
    - If code: check syntax and algorithmic correctness.
    - If text: check conceptual clarity.
    - Scoring: 0-100. Be strict.
    - Threshold: 80% is the minimum for a 'Pass'.
    - Feedback: Provide 2 sentences of constructive critique.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            passed: { type: Type.BOOLEAN }
          },
          required: ["score", "feedback", "passed"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return {
      score: result.score ?? 0,
      feedback: result.feedback ?? "Evaluation failed. Please try again.",
      passed: (result.score ?? 0) >= 80
    };
  } catch (error) {
    console.error("Proctoring Error:", error);
    return { score: 0, feedback: "Neural proctoring offline. Please re-submit.", passed: false };
  }
};

export const generateCurriculum = async (prefs: UserPreferences): Promise<Curriculum> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const durationInstruction = prefs.durationMode === 'ai' 
    ? `Calculate a REALISTIC duration (total_days) based on topic complexity.`
    : `Fit this mastery chain into exactly ${prefs.manualDays} days.`;

  /**
   * DYNAMIC SCALING LOGIC
   * To prevent JSON truncation (max 64KB typically), we scale the level of detail 
   * inversely to the number of semesters requested.
   */
  const semesterLimit = Math.min(prefs.semesters, 8); 
  const coursesPerSemester = semesterLimit > 4 ? 1 : 2;
  const topicsPerCourse = semesterLimit > 4 ? 2 : 3;

  const prompt = `
    Role: Senior Curriculum Architect.
    Skill to Map: "${prefs.skill}".
    Academic Level: ${prefs.educationLevel}.
    Industry Sector: ${prefs.industryFocus}.

    MASTER PLAN ARCHITECTURE:
    1. Generate EXACTLY ${semesterLimit} semesters (modules).
    2. Each semester must have EXACTLY ${coursesPerSemester} core courses.
    3. Each course must have EXACTLY ${topicsPerCourse} logical sub-topics.
    4. Resources: 1 YouTube link and 1 official documentation link per topic.
    5. Evaluation: 1 specific mastery task per course.
    6. Duration: ${durationInstruction}

    LOGICAL FLOW:
    Ensure strict linear progression. Semester 1 must be foundational. Semester ${semesterLimit} must be advanced industry application. 
    Use the "semesters" array. Do not truncate.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 4000 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            program_title: { type: Type.STRING },
            duration: { type: Type.STRING },
            total_days: { type: Type.INTEGER },
            total_credits: { type: Type.INTEGER },
            semesters: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  semester: { type: Type.INTEGER },
                  courses: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        course_name: { type: Type.STRING },
                        credits: { type: Type.INTEGER },
                        topics: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              title: { type: Type.STRING },
                              description: { type: Type.STRING },
                              order: { type: Type.INTEGER },
                              resources: {
                                type: Type.ARRAY,
                                items: {
                                  type: Type.OBJECT,
                                  properties: {
                                    type: { type: Type.STRING, enum: ['youtube', 'article', 'documentation'] },
                                    title: { type: Type.STRING },
                                    url: { type: Type.STRING }
                                  },
                                  required: ["type", "title", "url"]
                                }
                              }
                            },
                            required: ["title", "description", "order", "resources"]
                          }
                        },
                        learning_outcomes: { type: Type.ARRAY, items: { type: Type.STRING } },
                        tasks: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              id: { type: Type.STRING },
                              description: { type: Type.STRING },
                              question: { type: Type.STRING },
                              expected_outcome: { type: Type.STRING },
                              type: { type: Type.STRING, enum: ['code', 'text'] },
                              points: { type: Type.INTEGER },
                              deadline_day: { type: Type.INTEGER }
                            },
                            required: ["id", "description", "question"]
                          }
                        }
                      },
                      required: ["id", "course_name", "topics", "tasks"]
                    }
                  }
                },
                required: ["semester", "courses"]
              }
            },
            capstone_project: { type: Type.STRING },
            career_paths: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["program_title", "semesters", "total_days"]
        }
      }
    });

    const text = response.text || "";
    if (!text) throw new Error("The Forge failed to emit a curriculum signal.");
    
    // Clean potential markdown junk
    const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJson);
    
    if (!result.semesters || result.semesters.length === 0) {
      throw new Error("Academic validation failed: The architecture is empty.");
    }

    return {
      ...result,
      generated_at: new Date().toISOString()
    } as Curriculum;
  } catch (error: any) {
    console.error("Forge Error:", error);
    if (error instanceof SyntaxError) {
      throw new Error("The curriculum architecture was too massive for the neural buffer. Try a shorter duration or fewer modules.");
    }
    throw new Error(error.message || "Neural timeout during academic forging.");
  }
};
