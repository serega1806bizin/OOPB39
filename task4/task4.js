function calculate(a, b, callback) {
  const sum = a + b
  const product = a * b
  const quotient = b !== 0 ? a / b : null
  if (quotient === null) callback("Error", null, null, null)
  else callback(null, sum, product, quotient)
}

function promisifyMulti(fn) {
  return (...args) =>
    new Promise((resolve, reject) => {
      fn(...args, (err, sum, product, quotient) => {
        if (err) reject(err)
        else resolve([sum, product, quotient])
      })
    })
}

const run = async () => {
  try {
    const result = await promisifyMulti(calculate)(10, 5)
    console.log(result)
  } catch (e) {
    console.error(e)
  }
}

run()
