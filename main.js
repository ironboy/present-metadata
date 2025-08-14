// Read data from the json file metadata
let metadataRaw = await fetch('metadata.json');
// Convert from json to a js data structure
let metadata = await metadataRaw.json();

// loop through every photo in metadata
for (let photo of metadata) {
  // create an article element (tag)
  let article = document.createElement('article');
  // add content tto the article
  article.innerHTML = `
    <img src="images/${photo.file}">
    <table>
      <tr>
        <td>File:</td>
        <td>${photo.file}</td>
      </tr>
      <tr>
        <td>Camera:</td>
        <td>${photo.metadata.Make} ${photo.metadata.Model}</td>
      </tr>
      <tr>
        <td>Time taken:</td>
        <td>${new Date(photo.metadata.DateTimeOriginal).toLocaleString('sv-SE')}</td>
      </tr>
      <tr>
        <td>Exposure time:</td>
        <td>${photo.metadata.ExposureTime} seconds</td>
      </tr>
      <tr>
        <td>Aperture:</td>
        <td>${photo.metadata.FNumber} f</td>
      </tr>
    </table>
  `;
  // add the article to the main element
  document.querySelector('main').append(article);
}