import mongoose from "mongoose";

let medicineSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        purpose: {
            type: String,
            trim: true,
        },

        usage: {
            type: String,
            trim: true,
        },

        precautions: [
            {
                type: String,
                trim: true,
            },
        ],

        links: [{ title: String, url: String }]
    },
    { _id: false }
)

let conditionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            // required: true,
            trim: true,
        },

        probability: {
            type: String,
            enum: ["High", "Medium", "Low"]
        },

        description: {
            type: String,
            trim: true
        },

        symptomsMatched: [ { type: String, trim: true} ],
    },
    { _id: false }
)

let storeSchema = new mongoose.Schema(
    {
        storename: {
            type: String,
            trim: true,
        },

        email: {
            type: String,
            trim: true
        },
        
        phone: {
            type: String,
            trim: true,
        },

        address: {
            type: String,
            trim: true,
        },

        distance: {
            type: String,
            trim: true,
        },

        shopPicUrl: {
            type: String,
            trim: true,
        }
    },
    { _id: false }
)

let diagnosisSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        // USER INPUT (from frontend [health diagonosis page])
        symptoms: { type: String, trim: true },
        uploadedFile: { name: { type: String }, url: { type: String },  type: { type: String } },


        // AI DIAGNOSIS :
        possibleConditions: [conditionSchema],

        conditionDetails: {
            overview: { type: String, trim: true },
            commonCauses: [ { type: String,  trim: true } ],
            symptoms: [ { type: String, trim: true } ],
            severity: { 
                type: String,
                enum: ["Mild", "Moderate", "Severe", "Unknown"],
                default: "Unknown"
            }
        },


        // TREATMENT
        treatment: {
            generalCare: [
                {
                    type: String,
                    trim: true,
                }
            ],

            medicalTreatment: [
                {
                    type: String,
                    trim: true,
                }
            ],

            medicineInformation: [medicineSchema],
        },


        //PREVENTATION 
        prevention: [
            {
                type: String,
                trim: true,
            }
        ],


        // ACTUAL MEDICINE LINKS
        medicineLinks: [
            {
                name: { type: String, trim: true },
                url: {  type: String, trim: true },
            }
        ],


        // PHARMACY / STORE details :
        storeSuggestions: [storeSchema],


        // DOCTOR WARNING
        whenToSeeDoctor: [
            {
                type: String,
                trim: true,
            }
        ],

        disclaimer: {
            type: String,
            default: "This information is for educational purposes and does not replace professional medical advice ",
        },


        // AI STATUS
        status: {
            type: String,
            enum: ["pending", "completed", "failed"],
            default: "pending",
        }
    }, { timestamps: true }
)

let Diagnosis = mongoose.model("Diagnosis", diagnosisSchema)
export default Diagnosis