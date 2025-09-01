import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";
import { createFakeContact } from "../utils/createFakeContact.js"; 
const generateContacts = async (number) => {
    const contactNow = await readContacts();
    const newContacts = [];

    for (let i = 0; i < number; i += 1) {
        newContacts.push(createFakeContact());
    } 
     
    const updatedContacts = [...contactNow, ...newContacts];
    await writeContacts(updatedContacts);
 };




generateContacts(5);
