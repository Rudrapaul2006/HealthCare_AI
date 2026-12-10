import { v2 as cloudinary } from 'cloudinary';

let uploadOnCloudinary = async (file) => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    })

    try {
        let res = await cloudinary.uploader.upload(file);
        return res.secure_url
    } catch (error) {
        console.log(error)
    }
}

export default uploadOnCloudinary;