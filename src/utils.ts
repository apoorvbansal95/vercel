import { nanoid } from 'nanoid';
import fs from 'fs';
import path from 'path';
import AWS from 'aws-sdk';
const { S3 } = AWS;

const s3 = new S3({
    accessKeyId: "626163fd29e53681952aea9cafb007b3",
    secretAccessKey: "11cc67ad488e8855b0485f17c944a11481cef3bbdfc3e1e71ba91c901c7e1372",
    endpoint: "https://b38b588577e718ca577b72882ac1f6a0.r2.cloudflarestorage.com"
})


export const generateId = () => {
    return nanoid(4);
};


export const generate_all_paths = (folderPath: string) => {
    let response: String[] = []
    const allFile_Folders = fs.readdirSync(folderPath)
    allFile_Folders.forEach((file) => {
        const fullfilePath = path.join(folderPath, file)

        if (fs.statSync(fullfilePath).isDirectory()) {
            response = response.concat(generate_all_paths(fullfilePath))

        }
        else {
            response.push(fullfilePath)
        }
    })
    return response;
}



export const uploadFile = async (fileName: string, localfilePath: string) => {

    const fileContent = fs.readFileSync(localfilePath);
    const response = await s3.upload({
        Body: fileContent,
        Bucket: "vercel",
        Key: fileName
    }).promise();
    console.log(response)

}