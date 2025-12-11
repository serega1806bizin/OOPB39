import fs from "fs/promises"

fs.readFile("task2/input.txt", "utf8")
  .then(text => text.toUpperCase())
  .then(upper => fs.writeFile("task2/output.txt", upper))
  .then(() => console.log("Готово!"))
  .catch(e => console.error("Помилка:", e))
  .finally(() => {})
