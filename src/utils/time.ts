/**
 * Make a pause of delay-ms
 * @param delay in ms
 */
export const sleep = async (delay = 3000): Promise<void> => {
  return new Promise((done) => {
    setTimeout(() => {
      done()
    }, delay)
  })
}
