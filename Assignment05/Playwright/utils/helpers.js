async function saveShot(page, name) {
  await page.screenshot({ path: `screenshots/${name}.png` });
}
module.exports = { saveShot };