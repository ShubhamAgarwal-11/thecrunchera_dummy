const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/data.json");

function readData() {
  const raw = fs.readFileSync(dataPath);
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

module.exports = {
  // Products
  getAllProducts() {
    const data = readData();
    return data.products;
  },

  getProductById(id) {
    const data = readData();
    return data.products.find(p => p.id === id);
  },

  getProductsByCategory(category) {
    const data = readData();
    return data.products.filter(p => p.category === category);
  },

  // Newsletter
  createNewsletter(newsletter) {
    const data = readData();
    const newItem = { id: Date.now().toString(), ...newsletter };
    data.newsletters.push(newItem);
    writeData(data);
    return newItem;
  },

  // Contact
  createContact(contact) {
    const data = readData();
    const newItem = { id: Date.now().toString(), ...contact };
    data.contacts.push(newItem);
    writeData(data);
    return newItem;
  }
};
