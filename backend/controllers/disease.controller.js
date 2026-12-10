import Diagnosis from '../models/diseaseDiagnosis.model.js';
import fs from "fs";
import {
    invokeGeminiWithFallback,
    extractTextContent,
    getGoogleApiKey,
} from "../Utils/geminiClient.js";

export let createDiagnosis = async (req, res) => {
    let diagnosis = null;

    try {
        if (!getGoogleApiKey()) {
            return res.status(500).json({
                success: false,
                message: "Google API key is not configured. Please set GOOGLE_API_KEY in backend/.env."
            });
        }

        let userId = req.user?._id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        let { symptoms } = req.body;
        if ((!symptoms || typeof symptoms !== "string" || symptoms.trim() === "") && !req.file) {
            return res.status(400).json({
                success: false,
                message: "Please provide symptoms or upload an image/report"
            });
        }

        symptoms = (symptoms && typeof symptoms === "string") ? symptoms.trim() : "";

        let uploadedFile = null;
        let base64Image = null;

        if (req.file) {
            uploadedFile = {
                name: req.file.originalname,
                url: `/public/${req.file.filename}`,
                type: req.file.mimetype,
            }

            if (fs.existsSync(req.file.path)) {
                let fileBuffer = fs.readFileSync(req.file.path)
                base64Image = fileBuffer.toString("base64")
            }
        }

        let prompt = `
You are an expert medical information and dermatology assistant.

${base64Image ? `CRITICAL IMAGE VALIDATION RULES:
An image has been uploaded by the user. You MUST first inspect and validate the uploaded image:
- ACCEPTABLE IMAGES:
  1. Any skin condition or dermatological issue (e.g., rash, eczema, psoriasis, acne, hives, infection, lesion, wound, burn, bite, fungal infection, discolored patch, mole, allergy, etc.).
  2. A medical prescription, doctor's prescription xerox/photo, pharmacy slip, medical diagnostic report, or lab report.

- UNACCEPTABLE IMAGES:
  Any image that is NOT a skin issue and NOT a medical prescription or medical report.
  For example: photos of animals/pets, cars/vehicles, everyday objects, food, landscape/nature, regular portraits/selfies with healthy skin, memes, cartoons, unrelated documents, etc.

If the uploaded image is UNACCEPTABLE (i.e. neither a skin issue nor a medical prescription/report):
You MUST immediately reject it and return ONLY this JSON:
{
  "isValidImage": false,
  "errorMessage": "Please provide a valid picture of a skin disease or medical prescription."
}
Do NOT attempt to diagnose or hallucinate medical conditions for unacceptable images.
` : `No image was provided. Analyze the described symptoms.`}

IF VALID (OR IF NO IMAGE WAS PROVIDED AND SYMPTOMS WERE GIVEN):
Analyze the input and return "isValidImage": true with this EXACT JSON structure:
{
  "isValidImage": true,
  "possibleConditions": [
    {
      "name": "string",
      "probability": "High",
      "description": "string",
      "symptomsMatched": ["string"]
    }
  ],
  "conditionDetails": {
    "overview": "string",
    "commonCauses": ["string"],
    "symptoms": ["string"],
    "severity": "Unknown"
  },
  "treatment": {
    "generalCare": ["string"],
    "medicalTreatment": ["string"],
    "medicineInformation": [
      {
        "name": "string",
        "purpose": "string",
        "usage": "string",
        "precautions": ["string"],
        "links": [
          {
            "title": "string",
            "url": "string"
          }
        ]
      }
    ]
  },
  "prevention": ["string"],
  "medicineLinks": [
    {
      "name": "string",
      "url": "string"
    }
  ],
  "storeSuggestions": [],
  "whenToSeeDoctor": ["string"],
  "disclaimer": "This information is for educational purposes only and does not replace professional medical advice."
}

IMPORTANT RULES:
1. Do not provide a definitive diagnosis or claim certainty.
2. Do not invent pharmacy or store information (storeSuggestions must ALWAYS be []).
3. Allowed probability values: "High", "Medium", "Low".
4. Allowed severity values: "Mild", "Moderate", "Severe", "Unknown".
5. Return ONLY valid JSON. Do not wrap inside markdown code fences or backticks.

${symptoms ? `User symptoms description: ${symptoms}` : `User uploaded an image for analysis.`}
`;

        const userContent = [{ type: "text", text: prompt }];

        if (base64Image && req.file) {
            userContent.push({
                type: "image_url",
                image_url: {
                    url: `data:${req.file.mimetype};base64,${base64Image}`
                }
            });
        }

        let llmRes = await invokeGeminiWithFallback(
            [
                {
                    role: "system",
                    content:
                        "You are a safe medical and dermatology information assistant. " +
                        "You provide educational information only and are not a doctor. " +
                        "Return only valid JSON without markdown code fences.",
                },
                {
                    role: "user",
                    content: userContent,
                }
            ],
            { temperature: 0.2 }
        );

        let cleanText = extractTextContent(llmRes.content);
        if (!cleanText) {
            throw new Error("AI returned an empty response");
        }
        if (cleanText.startsWith("```json")) {
            cleanText = cleanText.replace(/^```json\s*/, "").replace(/\s*```$/, "");
        } else if (cleanText.startsWith("```")) {
            cleanText = cleanText.replace(/^```\s*/, "").replace(/\s*```$/, "");
        }

        let aiData;
        try {
            aiData = JSON.parse(cleanText);
        } catch (error) {
            console.error("AI JSON Parse Error:", error);
            console.error("AI Response:", llmRes.content);
            throw new Error("AI returned invalid JSON");
        }

        // Image Validation check
        if (aiData.isValidImage === false) {
            if (req.file && fs.existsSync(req.file.path)) {
                try {
                    fs.unlinkSync(req.file.path);
                } catch (delErr) {
                    console.error("Failed to delete invalid image file:", delErr);
                }
            }

            return res.status(400).json({
                success: false,
                message: aiData.errorMessage || "Please provide a valid picture of a skin disease or medical prescription."
            });
        }

        // Save diagnosis to Database
        diagnosis = await Diagnosis.create({
            user: userId,
            symptoms: symptoms || "Analyzed from uploaded image",
            uploadedFile,
            possibleConditions: Array.isArray(aiData.possibleConditions) ? aiData.possibleConditions : [],
            conditionDetails: {
                overview: aiData.conditionDetails?.overview || "",
                commonCauses: Array.isArray(aiData.conditionDetails?.commonCauses) ? aiData.conditionDetails.commonCauses : [],
                symptoms: Array.isArray(aiData.conditionDetails?.symptoms) ? aiData.conditionDetails.symptoms : [],
                severity: [
                    "Mild",
                    "Moderate",
                    "Severe",
                    "Unknown",
                ].includes(aiData.conditionDetails?.severity) ? aiData.conditionDetails.severity : "Unknown",
            },
            treatment: {
                generalCare: Array.isArray(aiData.treatment?.generalCare) ? aiData.treatment.generalCare : [],
                medicalTreatment: Array.isArray(aiData.treatment?.medicalTreatment) ? aiData.treatment.medicalTreatment : [],
                medicineInformation: Array.isArray(aiData.treatment?.medicineInformation) ? aiData.treatment.medicineInformation : [],
            },
            prevention: Array.isArray(aiData.prevention) ? aiData.prevention : [],
            medicineLinks: Array.isArray(aiData.medicineLinks) ? aiData.medicineLinks : [],
            storeSuggestions: [],
            whenToSeeDoctor: Array.isArray(aiData.whenToSeeDoctor) ? aiData.whenToSeeDoctor : [],
            disclaimer: aiData.disclaimer ||
                "This information is for educational purposes only and does not replace professional medical advice.",
            status: "completed",
        });

        return res.status(201).json({
            success: true,
            message: "Diagnosis generated successfully",
            data: diagnosis,
        });

    } catch (error) {
        console.error("Diagnosis Error:", error);

        if (req.file && fs.existsSync(req.file.path)) {
            try {
                fs.unlinkSync(req.file.path);
            } catch (delErr) {}
        }

        if (diagnosis && diagnosis._id) {
            try {
                diagnosis.status = "failed";
                await diagnosis.save();
            } catch (saveError) {
                console.error("Failed to update diagnosis status:", saveError);
            }
        }

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Failed to generate diagnosis"
        });
    }
};

export let getUserDiagnoses = async (req, res) => {
    try {
        let userId = req.user?._id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        let diagnoses = await Diagnosis.find({ user: userId, status: "completed" })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: diagnoses.length,
            data: diagnoses,
        });
    } catch (error) {
        console.error("Get Diagnoses Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch diagnosis history",
        });
    }
};
