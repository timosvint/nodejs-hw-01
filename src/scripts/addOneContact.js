import { createFakeContact } from "../utils/createFakeContact.js";
import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";

export const addOneContact = async () => { 
    const contactNow = await readContacts();
    const createFakeOne = createFakeContact();
    const updatedContacts = [...contactNow,  createFakeOne];
    await writeContacts(updatedContacts);   
};


addOneContact();
