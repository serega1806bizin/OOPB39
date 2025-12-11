import util from "util"

function delay(ms, callback) {
  setTimeout(callback, ms)
}

const delayPromise = ms =>
  new Promise(resolve => setTimeout(resolve, ms))

function printWithDelay(text, ms) {
  return delayPromise(ms).then(() => console.log(text))
}

const delayPromisified = util.promisify(delay)

async function main() {
  await printWithDelay("Промісова затримка працює", 1000)
  await delayPromisified(1000)
  console.log("util.promisify версія працює")
}

main()
