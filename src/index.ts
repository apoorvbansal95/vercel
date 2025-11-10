import express from 'express';
import cors from 'cors';
import { simpleGit } from 'simple-git';
import { generateId } from './utils.js';
import { generate_all_paths } from './utils.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { uploadFile } from './utils.js';

// __dirname is not defined in ES modules. Derive it from import.meta.url
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());


app.post('/git-url', async (req: any, res: any) => {
    const repoUrl = req.body.repoUrl;
    console.log('Received repo URL:', repoUrl);
    const id = generateId();
    await simpleGit().clone(repoUrl, path.join(__dirname, `repos/${id}`));

    //Find all files path in of repo folder 
    const files = generate_all_paths(path.join(__dirname, `repos/${id}`));
    const filtered = files.filter((file) => !file.includes(".git"))
    const final = filtered.filter((file) => !file.includes("README.md"))
    console.log('All files in repo:', final);


    //put all files on S3/cloudflare
    final.forEach(async (file) => {
        const filePath = String(file);
        await uploadFile(filePath.slice(__dirname.length + 1), filePath)

    }
    )


    res.json({ message: 'Repo URL received', repoUrl, id });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});