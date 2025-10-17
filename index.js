import app from "./server/server.js"
// import { getAllCategories } from "./utils.js" 
import dotenv from 'dotenv'
dotenv.config()

const port = process.env.PORT || 3000

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  // console.log(`FAQ Categories loaded: ${getAllCategories().length}`);
  console.log(`Ready to chat!`);
})