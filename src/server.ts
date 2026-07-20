import { app } from "./app";

// PORT is a string
// in .env file or any other env variables are all strings
const { PORT } = process.env;

app.listen(PORT, (): void => {
  console.log(`Server listening on port ${PORT}`);
});
