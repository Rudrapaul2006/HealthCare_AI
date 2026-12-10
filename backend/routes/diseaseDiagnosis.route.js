import express from 'express'
import {protectedApi} from "../Authentication/auth.js"
import { createDiagnosis, getUserDiagnoses } from '../controllers/disease.controller.js'
import {upload} from '../Utils/Multer.js'

let diseaseRouter = express.Router()

diseaseRouter.post("/diagonosis" , protectedApi , upload.single("image") , createDiagnosis )
diseaseRouter.get("/history", protectedApi, getUserDiagnoses)

export default diseaseRouter